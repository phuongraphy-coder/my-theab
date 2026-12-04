/* Cloudflare Pages — _worker.js
   ធ្វើឱ្យ preview តំណ (Telegram/Facebook) បង្ហាញឈ្មោះភ្ញៀវ + ឈ្មោះកូនប្រុស-កូនស្រី + រូប ដោយស្វ័យប្រវត្តិ
   - ឈ្មោះភ្ញៀវ៖ ពី ?n=កូដ (ឬ ?to=ឈ្មោះ)
   - ឈ្មោះកូនប្រុស/ស្រី៖ ពី OVR ក្នុង index.html (ទិន្នន័យដែលបាន «ទាញយកឯកសារថ្មី») បើគ្មាន ប្រើ FALLBACK ខាងក្រោម
   - រូប៖ ឯកសារ og.jpg (1200x630) នៅថតគោល បើគ្មាន ប្រើ Logo */
const FALLBACK = { groom: '', bride: '' };   /* ឧ. { groom: 'សុភា', bride: 'សុភី' } */

function decode(n) {
  try {
    let s = n.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    const b = atob(s); let o = '', i = 0, c;
    while (i < b.length) {
      c = b.charCodeAt(i++);
      if (c < 128) o += String.fromCharCode(6016 + c);
      else if (c === 128) o += ' ';
      else { o += String.fromCharCode(b.charCodeAt(i) * 256 + b.charCodeAt(i + 1)); i += 2; }
    }
    return o;
  } catch (e) { return ''; }
}

/* រូបទីមួយក្នុងកម្រងរូបភាព៖ ១) OVR (រូបដែលបានកែក្នុង Editor) ២) កម្រងលំនាំដើមក្នុង index.html ៣) ឯកសារ templates/ឈ្មោះម៉ូត/ */
const TPL = { 1: 'premium', 2: 'standard', 3: 'royal' }, TID = { 1: 'inv', 2: 'inv2', 3: 'inv3' };
const GRX = /var G\s*=\s*\[\s*\\?["']([^"'\\]+)/;
const PHX = /class="ph"[^>]*background-image:url\(\s*['"]?([^)'" ]+)/;   /* រូបទីមួយក្នុងកម្រង ម៉ូត Royal (div.ph) */
async function findImg(html, env, origin, forceTpl) {
  let tpl = 3, o = null;
  try { const m = html.match(/OVR_START\*\/([\s\S]*?)\/\*OVR_END/); if (m) { o = JSON.parse(m[1]); tpl = +o.tpl || 3; } } catch (e) {}
  try { const mt = await getMeta(env); if (mt && mt.tpl) tpl = +mt.tpl || tpl; } catch (e) {}
  if (forceTpl >= 1 && forceTpl <= 3) tpl = forceTpl;   /* ម៉ូតរបស់តំណភ្ញៀវនេះ */
  if (env.GUESTS) { try { const k = await env.GUESTS.get('og' + tpl); if (k) return { s: k, from: 'KV (រូបទីមួយពី Editor)' }; } catch (e) {} }
  try {
    if (o) {
      const gl = (o['t' + tpl] || {}).gl;
      if (gl && gl.length && typeof gl[0] === 'string') return { s: gl[0], from: 'OVR' };
    }
  } catch (e) {}
  const st = html.indexOf('id="' + TID[tpl] + '">');
  if (st >= 0) { const q = html.slice(st).match(GRX); if (q) return { s: q[1], from: 'index.html' }; }
  for (const f of ['script.js', 'template.html']) {
    try {
      const r = await env.ASSETS.fetch(new Request(origin + '/templates/' + TPL[tpl] + '/' + f));
      if (r.status === 200) { const tx = await r.text(), q = tx.match(GRX) || tx.match(PHX); if (q) return { s: q[1], from: 'templates/' + TPL[tpl] + '/' + f }; }
    } catch (e) {}
  }
  return { s: '', from: 'none' };
}
async function getMeta(env) {
  if (!env.GUESTS) return null;
  try { const m = await env.GUESTS.get('cfgmeta', 'json'); return m && typeof m === 'object' ? m : null; } catch (e) { return null; }
}
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');


/* ផ្ទៀងផ្ទាត់ token គណនី តាម Apps Script (action "me") ហើយចងចាំ ៥ នាទីក្នុង KV។ ដាក់ env.AUTH_API បើប្តូរ URL */
const AUTH_API_DEFAULT = 'https://script.google.com/macros/s/AKfycbxbmFlDWqQNzJLoJUc6ASjLcWo3mWrr49tUA5aMugjE85LQ3oEZAA0qWppXY_EZ90-a/exec';
async function acctUid(request, env) {
  const tk = request.headers.get('x-mt-token') || '';
  if (!tk || tk.length > 400) return '';
  const hb = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tk)));
  const ck = 'tk_' + Array.from(hb.slice(0, 16)).map(b => b.toString(16).padStart(2, '0')).join('');
  try { const c = await env.GUESTS.get(ck); if (c) return c; } catch (e) {}
  try {
    const r = await fetch(env.AUTH_API || AUTH_API_DEFAULT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'me', token: tk }) });
    const j = await r.json();
    const id = j && j.ok && j.user ? String(j.user.id || '') : '';
    if (id && /^[\w.@-]{1,80}$/.test(id)) { try { await env.GUESTS.put(ck, id, { expirationTtl: 300 }); } catch (e) {} return id; }
  } catch (e) {}
  return '';
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    /* ═══ Config + Media ក្នុង KV (GUESTS) — លឿនជាង Apps Script ═══
       GET/POST /api/cfg            → config សំបុត្រ (អត្ថបទ + រូបបង្រួម)
       PUT/GET  /api/media/vd1.mp4  → វីដេអូ/សម្លេងដាច់ដោយឡែក (គាំទ្រ Range សម្រាប់ iPhone)
       ជម្រើស៖ ដាក់ Secret ឈ្មោះ ADMIN_KEY ក្នុង Pages → ការសរសេរត្រូវការលេខសម្ងាត់នេះ */
    const JJ = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    const denyWrite = () => {
      const org = request.headers.get('origin');
      if (org && org !== url.origin) return 403;
      if (env.ADMIN_KEY && request.headers.get('x-admin-key') !== env.ADMIN_KEY) return 401;
      return 0;
    };
    /* ═══ ទិន្នន័យធ្ងន់តាមគណនី (រូបកម្រង/រូបផ្ទាំង/វីដេអូ/សម្លេង) — /api/u/*
       ផ្ទៀងផ្ទាត់ token ជាមួយ Apps Script (action "me") រួចរក្សាក្នុង KV តាម user.id → អតិថិជននីមួយៗដាច់ពីគ្នា ═══ */
    const um = url.pathname.match(/^\/api\/u\/(index|blob\/((?:gl|vp|vd|au|ov)[123]))$/);
    if (um) {
      if (!env.GUESTS) return JJ({ ok: 0 }, 501);
      const org = request.headers.get('origin');
      if (org && org !== url.origin) return JJ({ ok: 0 }, 403);
      const uid = await acctUid(request, env);
      if (!uid) return JJ({ ok: 0, err: 'auth' }, 401);
      const pre = 'u_' + uid + '_b_';
      const NOCACHE = { 'cache-control': 'private, no-store' };
      if (um[1] === 'index') {
        const idx = {}; let total = 0;
        try {
          const l = await env.GUESTS.list({ prefix: pre });
          for (const k of l.keys) { const m = k.metadata || {}; idx[k.name.slice(pre.length)] = { f: m.f || '', s: m.s || 0, t: m.t || 0 }; total += +m.s || 0; }
        } catch (e) { return JJ({ ok: 0 }, 500); }
        return JJ({ ok: 1, uid, idx, total });
      }
      const name = um[2], key = pre + name, kind = name.slice(0, 2);
      if (request.method === 'PUT') {
        const ct = (request.headers.get('content-type') || '').split(';')[0];
        const okCt = kind === 'gl' ? ct === 'application/json' : kind === 'vp' ? ct === 'text/plain' : kind === 'au' ? /^audio\/[\w.+-]+$/.test(ct) : /^video\/[\w.+-]+$/.test(ct);
        if (!okCt) return JJ({ ok: 0 }, 415);
        const ab = await request.arrayBuffer();
        if (!ab.byteLength || ab.byteLength > 26000000) return JJ({ ok: 0 }, 413);
        try {
          let others = 0; const l = await env.GUESTS.list({ prefix: pre });
          for (const k of l.keys) if (k.name !== key) others += +(k.metadata || {}).s || 0;
          if (others + ab.byteLength > 120000000) return JJ({ ok: 0, err: 'quota' }, 413);
          await env.GUESTS.put(key, ab, { metadata: { ct, f: String(request.headers.get('x-mt-fp') || '').slice(0, 200), s: ab.byteLength, t: Date.now() } });
          return JJ({ ok: 1 });
        } catch (e) { return JJ({ ok: 0 }, 500); }
      }
      if (request.method === 'GET') {
        let r = null; try { r = await env.GUESTS.getWithMetadata(key, { type: 'arrayBuffer' }); } catch (e) {}
        if (!r || !r.value) return new Response('Not found', { status: 404, headers: NOCACHE });
        return new Response(r.value, { headers: Object.assign({ 'content-type': (r.metadata && r.metadata.ct) || 'application/octet-stream' }, NOCACHE) });
      }
      if (request.method === 'DELETE') { try { await env.GUESTS.delete(key); } catch (e) {} return JJ({ ok: 1 }); }
      return JJ({ ok: 0 }, 405);
    }
    /* ═══ រូបភាពជាឯកសារដាច់ដោយឡែក (content-addressed) — /api/img/<sha256-32>.<jpg|png|webp>
       ជំនួស base64 ក្នុង config ដើម្បីឲ្យ config តូច ហើយ browser cache រូបបាន ═══ */
    const im = url.pathname.match(/^\/api\/img\/([0-9a-f]{32})\.(jpg|png|webp)$/);
    if (im) {
      if (!env.GUESTS) return JJ({ ok: 0 }, 501);
      const key = 'img_' + im[1];
      if (request.method === 'PUT') {
        const dn = denyWrite(); if (dn) return JJ({ ok: 0 }, dn);
        const ct = (request.headers.get('content-type') || '').split(';')[0];
        if (!/^image\/(jpeg|png|webp)$/.test(ct)) return JJ({ ok: 0 }, 415);
        const ab = await request.arrayBuffer();
        if (!ab.byteLength || ab.byteLength > 8000000) return JJ({ ok: 0 }, 413);
        const hx = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', ab)).slice(0, 16)).map(b => b.toString(16).padStart(2, '0')).join('');
        if (hx !== im[1]) return JJ({ ok: 0, err: 'hash' }, 400);          /* ឈ្មោះ = hash នៃខ្លឹមសារ → មិនអាចសរសេរជាន់ដោយរូបផ្សេង */
        try { await env.GUESTS.put(key, ab, { metadata: { ct } }); return JJ({ ok: 1 }); } catch (e) { return JJ({ ok: 0 }, 500); }
      }
      if (request.method === 'GET' || request.method === 'HEAD') {
        const cache = (typeof caches !== 'undefined' && caches.default) || null;
        if (cache && request.method === 'GET') { try { const hit = await cache.match(request); if (hit) return hit; } catch (e) {} }
        let r = null; try { r = await env.GUESTS.getWithMetadata(key, { type: 'arrayBuffer', cacheTtl: 3600 }); } catch (e) {}
        if (!r || !r.value) return new Response('Not found', { status: 404 });
        const H = { 'content-type': (r.metadata && r.metadata.ct) || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable', 'content-length': String(r.value.byteLength) };
        const resp = new Response(request.method === 'HEAD' ? null : r.value, { headers: H });
        if (cache && request.method === 'GET' && ctx && ctx.waitUntil) { try { ctx.waitUntil(cache.put(request, resp.clone())); } catch (e) {} }
        return resp;
      }
      return JJ({ ok: 0 }, 405);
    }
    if (url.pathname === '/api/cfg') {
      if (!env.GUESTS) return JJ({ ok: 0 }, 501);
      if (request.method === 'GET') {
        let v = null; try { v = await env.GUESTS.get('cfg'); } catch (e) {}
        return JJ(v ? { ok: 1, data: v } : { ok: 0 });
      }
      if (request.method === 'POST') {
        const dn = denyWrite(); if (dn) return JJ({ ok: 0 }, dn);
        try {
          const txt = await request.text();
          if (!txt || txt.length > 20000000) return JJ({ ok: 0 }, 413);
          if (txt.charAt(0) !== '{' || txt.charAt(txt.length - 1) !== '}') return JJ({ ok: 0 }, 400);
          await env.GUESTS.put('cfg', txt);
          /* meta តូច (ម៉ូត + ឈ្មោះ) សម្រាប់ preview — មិន parse config ធំ ដើម្បីកុំស៊ី CPU */
          try { const mh = request.headers.get('x-cfg-meta'); if (mh) { const mo = JSON.parse(decodeURIComponent(mh)); if (mo && typeof mo === 'object') await env.GUESTS.put('cfgmeta', JSON.stringify(mo)); } } catch (e) {}
          return JJ({ ok: 1 });
        } catch (e) { return JJ({ ok: 0 }, 400); }
      }
      return JJ({ ok: 0 }, 405);
    }
    const mm = url.pathname.match(/^\/api\/media\/(vd|au|ov)([123])\.(mp4|webm|mov|m4a|mp3|aac|ogg|wav)$/);
    if (mm) {
      if (!env.GUESTS) return JJ({ ok: 0 }, 501);
      const key = 'm_' + mm[1] + mm[2];
      if (request.method === 'PUT') {
        const dn = denyWrite(); if (dn) return JJ({ ok: 0 }, dn);
        const ct = (request.headers.get('content-type') || '').split(';')[0];
        if (!/^(video|audio)\/[\w.+-]+$/.test(ct)) return JJ({ ok: 0 }, 415);
        const ab = await request.arrayBuffer();
        if (!ab.byteLength || ab.byteLength > 26000000) return JJ({ ok: 0 }, 413);
        try { await env.GUESTS.put(key, ab, { metadata: { ct } }); return JJ({ ok: 1 }); } catch (e) { return JJ({ ok: 0 }, 500); }
      }
      if (request.method === 'GET' || request.method === 'HEAD') {
        let r = null; try { r = await env.GUESTS.getWithMetadata(key, { type: 'arrayBuffer', cacheTtl: 60 }); } catch (e) {}
        const buf = r && r.value;
        if (!buf) return new Response('Not found', { status: 404 });
        const size = buf.byteLength, ct = (r.metadata && r.metadata.ct) || 'application/octet-stream';
        const H = { 'content-type': ct, 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=31536000, immutable' };
        const rg = request.headers.get('range'), rm = rg && rg.match(/^bytes=(\d*)-(\d*)$/);
        let st = 0, en = size - 1, code = 200;
        if (rm && (rm[1] || rm[2])) {
          if (rm[1]) { st = +rm[1]; if (rm[2]) en = Math.min(+rm[2], size - 1); }
          else st = Math.max(0, size - +rm[2]);
          if (st > en || st >= size) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size } });
          code = 206; H['content-range'] = 'bytes ' + st + '-' + en + '/' + size;
        }
        H['content-length'] = String(en - st + 1);
        return new Response(request.method === 'HEAD' ? null : (code === 206 ? buf.slice(st, en + 1) : buf), { status: code, headers: H });
      }
      return JJ({ ok: 0 }, 405);
    }
    /* រូបទីមួយនៃកម្រងរូបភាព សម្រាប់ preview (?debug=1 បង្ហាញប្រភព) */
    if (url.pathname === '/og-img') {
      const hr = await env.ASSETS.fetch(new Request(url.origin + '/'));
      const tq = +url.searchParams.get('t') || 0;
      const f = await findImg(await hr.text(), env, url.origin, tq), s = f.s;
      if (url.searchParams.has('debug')) return new Response(JSON.stringify({ t: tq || 'auto', from: f.from, image: s.slice(0, 120) }), { headers: { 'content-type': 'application/json' } });
      const dm = s.match(/^data:(image\/[\w.+-]+);base64,([\s\S]+)$/);
      if (dm) {
        const bin = atob(dm[2]), u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        return new Response(u8, { headers: { 'content-type': dm[1], 'cache-control': 'public, max-age=600' } });
      }
      if (s) {
        const ir = await env.ASSETS.fetch(new Request(new URL(s, url.origin + '/').href));
        if (ir.status === 200) return new Response(ir.body, { headers: { 'content-type': ir.headers.get('content-type') || 'image/jpeg', 'cache-control': 'public, max-age=600' } });
      }
      try { const r = await env.ASSETS.fetch(new Request(url.origin + '/og.jpg')); if (r.status === 200) return new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=600' } }); } catch (e) {}
      const lg = await env.ASSETS.fetch(new Request(url.origin + '/assets/img-812183ca16.png'));
      return new Response(lg.body, { status: lg.status, headers: { 'content-type': 'image/png' } });
    }
    /* Editor ផ្ញើរូបទីមួយនៃកម្រងរូបភាពមករក្សាទុក (ពី domain ខ្លួនឯងប៉ុណ្ណោះ) */
    if (url.pathname === '/api/og' && request.method === 'POST') {
      const J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'content-type': 'application/json' } });
      if (!env.GUESTS) return J({ ok: 0 }, 501);
      const org = request.headers.get('origin');
      if (org && org !== url.origin) return J({ ok: 0 }, 403);
      try {
        const d = await request.json(), t = +d.t, s = String(d.d || '');
        if (!(t >= 1 && t <= 3) || !/^data:image\/(jpeg|png|webp);base64,/.test(s) || s.length > 4000000) return J({ ok: 0 }, 400);
        await env.GUESTS.put('og' + t, s);
        await env.GUESTS.put('ogv' + t, String(Date.now()));   /* ប្តូរ URL រូប preview ដើម្បីឲ្យ Telegram/Facebook ទាញថ្មី */
        return J({ ok: 1 });
      } catch (e) { return J({ ok: 0 }, 400); }
    }
    /* API: ចុះឈ្មោះកូដភ្ញៀវ → ឈ្មោះ (រក្សាក្នុង KV ឈ្មោះ GUESTS) */
    if (url.pathname === '/api/g') {
      const J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
      if (request.method === 'GET') return J({ kv: !!env.GUESTS });
      if (!env.GUESTS) return J({ ok: 0 }, 501);
      try {
        const d = await request.json(), c = String(d.c || ''), n = String(d.n || '').trim().slice(0, 80), t = +d.t;
        if (!/^[a-z0-9]{4,12}$/.test(c) || !n || !(t >= 1 && t <= 3)) return J({ ok: 0 }, 400);
        await env.GUESTS.put(c, JSON.stringify({ n, t }));
        return J({ ok: 1 });
      } catch (e) { return J({ ok: 0 }, 400); }
    }
    /* តំណខ្លី /i/កូដ → សំបុត្ររបស់ភ្ញៀវនោះ */
    let short = null;
    const sm = url.pathname.match(/^\/i\/([a-z0-9]{4,12})\/?$/);
    if (sm && env.GUESTS && request.method === 'GET') {
      try { short = await env.GUESTS.get(sm[1], 'json'); } catch (e) {}
    }
    if (short) url.searchParams.set('to', short.n), url.searchParams.set('t', short.t);
    const res = await env.ASSETS.fetch(short ? new Request(url.origin + '/') : request);
    if (request.method !== 'GET' || (!short && url.pathname !== '/' && url.pathname !== '/index.html')) return res;
    if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
    let name = (url.searchParams.get('to') || '').trim();
    if (!name && url.searchParams.get('n')) name = decode(url.searchParams.get('n')).trim();
    if (!name) return res;
    name = name.slice(0, 80);

    let html = await res.text(), g = FALLBACK.groom, b = FALLBACK.bride, ptpl = +url.searchParams.get('t') || 3, ogv = '';
    try {
      const mt = await getMeta(env);
      const m = html.match(/OVR_START\*\/([\s\S]*?)\/\*OVR_END/);
      const o = mt || (m ? JSON.parse(m[1]) : null);
      const qt = +url.searchParams.get('t');
      ptpl = qt >= 1 && qt <= 3 ? qt : (o && +o.tpl) || 3;     /* ម៉ូតរបស់តំណភ្ញៀវនេះ */
      if (o) { const t = o['t' + ptpl] || {}; g = t.gn || g; b = t.bn || b; }
      if (env.GUESTS) { try { ogv = (await env.GUESTS.get('ogv' + ptpl)) || ''; } catch (e) {} }
    } catch (e) {}
    const couple = g && b ? g + ' និង ' + b : (g || b);
    const title = 'សូមគោរពអញ្ជើញ ' + name;
    const desc = 'សិរីមង្គលអាពាហ៍ពិពាហ៍' + (couple ? ' ' + couple : '');
    const img = url.origin + '/og-img?t=' + ptpl + (ogv ? '&v=' + encodeURIComponent(ogv) : '');

    const meta = '<meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(desc) +
      '"><meta property="og:image" content="' + esc(img) + '"><meta property="og:url" content="' + esc(request.url) +
      '"><meta name="twitter:title" content="' + esc(title) + '"><meta name="twitter:description" content="' + esc(desc) +
      '"><meta name="twitter:image" content="' + esc(img) + '">';
    html = html.replace(/<meta property="og:(?:title|description|image|url)" content="[^"]*">/g, '')
               .replace(/<meta name="twitter:(?:title|description|image)" content="[^"]*">/g, '')
               .replace(/<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>')
               .replace('<meta name="theme-color"', meta + '<meta name="theme-color"');
    if (short) html = html.replace('<head>', '<head><base href="/"><script>history.replaceState(null,"",' + JSON.stringify('/?to=' + encodeURIComponent(short.n) + '&t=' + short.t).replace(/</g, '\\u003c') + ')</script>');
    const h = new Headers(res.headers); h.delete('content-length'); h.delete('content-encoding'); h.set('cache-control', 'no-cache');
    return new Response(html, { status: 200, headers: h });
  }
};
