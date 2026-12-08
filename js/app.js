if(!window.__inv){
var $=function(i){return document.getElementById(i)},K='mt_guests',KC='mt_cfg',cur=null,ed=null;
function ld(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
var G=ld(K,[]),C=Object.assign({base:'',msg:'សូមគោរពអញ្ជើញ {name} ចូលរួមពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ {link}'},ld(KC,{}));
function sv(){try{localStorage.setItem(K,JSON.stringify(G));localStorage.setItem(KC,JSON.stringify(C))}catch(e){}}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bu(){return/^https?:$/.test(location.protocol)&&location.origin!=='null'?location.origin+location.pathname:''}
function enc(s){var b='',i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);if(c>=6016&&c<6144)b+=String.fromCharCode(c-6016);else if(c===32)b+='\x80';else b+='\xfe'+String.fromCharCode(c>>8,c&255)}return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function scode(g,t){var s=String(g.id||g.n)+(t&&+t!==1?'|'+t:''),a=2166136261,b=5381,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b,33)+c)>>>0}return(a.toString(36)+b.toString(36)).replace(/[^a-z0-9]/g,'').slice(0,7).padStart(7,'0')}
/* តំណខ្លី /i/កូដ ៖ ដំណើរការពេល Cloudflare មាន KV (GUESTS) — បើគ្មាន ប្រើតំណបង្រួម ?n= */
var KV=0,RG={};
try{if(/^https?:$/.test(location.protocol))fetch('/api/g?ping=1').then(function(r){return r.json()}).then(function(j){KV=!!(j&&j.kv);render()}).catch(function(){})}catch(e){}
function reg(g){var c=scode(g,selT()),k=c+'|'+g.n+'|'+selT();if(RG[k])return;RG[k]=1;try{fetch('/api/g',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:c,n:g.n,t:selT()}),keepalive:true}).then(function(r){if(!r.ok)delete RG[k]}).catch(function(){delete RG[k]})}catch(e){delete RG[k]}}
function link(g){var b=bu();if(KV&&b){reg(g);return location.origin+'/i/'+scode(g,selT())}return b+(b.indexOf('?')>-1?'&':'?')+'n='+enc(g.n)+'&t='+selT()}
function msg(g){return C.msg.replace('{name}',function(){return g.n}).replace('{link}',function(){return link(g)})}
function toast(m){var t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(function(){t.style.display='none'},2200)}
function nameIn(h,n){var j=JSON.stringify(n).replace(/</g,'\\u003c');if(window.__tpl==3){var e=String(n).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');return h.replace('data-k="ភ្ញៀវកិត្តិយស" data-e="Honoured Guest">ភ្ញៀវកិត្តិយស<',function(){return'data-k="'+e+'" data-e="'+e+'">'+e+'<'})}return window.__tpl==2?h.replace('gname:"",',function(){return'gname:'+j+','}):h.replace('guest:"ភ្ញៀវកិត្តិយស",date:',function(){return'guest:'+j+',date:'})}
function setTpl(n){try{localStorage.setItem('mt_tpl',String(n))}catch(e){}window.__tpl=n}
function invFor(g){return nameIn(invHTML(),g.n)}
var cfcb=null;function ask(t,cb){cfcb=cb;$('cq').textContent=t;$('cf').showModal()}
$('cy').onclick=function(){$('cf').close();if(cfcb)cfcb()};$('cno').onclick=function(){$('cf').close()};
function tab(i){['t0','t1','t2'].forEach(function(x,k){$(x).className=k===i?'':'hide'});$('b0').className=i?'':'on';$('b1').className=i?'on':'';if(i===1)try{syncW()}catch(e){}}
function chk(){if(!bu()){toast('សូមបើកគេហទំព័រតាមតំណ https:// (បន្ទាប់ពី upload) ទើបបង្កើតតំណអញ្ជើញបាន');return false}return true}
function copy(t,m){function ok(){toast(m)}function fb(){var a=document.createElement('textarea');a.value=t;(document.querySelector('dialog[open]')||document.body).appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('សូមចម្លងដោយដៃ៖ '+t)}a.remove()}
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
function mark(g){if(!g.s){g.s=1;sv();render()}}
var IP='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M21 3 3 10.5l7 3 3 7z"/><path d="m10 13.5 11-10.5"/></svg>',
IE='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
IQ='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21h3M21 17v4"/></svg>';
function wt(g){return g.aw&&g.aw.length?g.aw.join(' • '):(g.w||'')}
function render(){
 var gs=[],f=$('gf').value,q=$('q').value.trim().toLowerCase();G.forEach(function(g){if(g.g&&gs.indexOf(g.g)<0)gs.push(g.g)});
 $('gf').innerHTML='<option value="">ក្រុមទាំងអស់</option>'+gs.map(function(x){return'<option'+(x===f?' selected':'')+'>'+esc(x)+'</option>'}).join('');
 $('gl').innerHTML=gs.map(function(x){return'<option value="'+esc(x)+'">'}).join('');
 var r=G.filter(function(g){return(!q||g.n.toLowerCase().indexOf(q)>-1||wt(g).toLowerCase().indexOf(q)>-1)&&(!f||g.g===f)});$('cnt').textContent=G.length+(gMax()<Infinity?' / '+gMax():'');
 $('ls').innerHTML=r.length?r.map(function(g,k){var i=esc(g.id);return'<div class="gr'+(wt(g)?' hw':'')+'"><div class="gc1"><div class="gn"><span class="no">'+String(k+1).replace(/[0-9]/g,function(d){return"០១២៣៤៥៦៧៨៩".charAt(d)})+'.</span> '+esc(g.n)+'</div><div class="gs"><span class="st'+(g.s?' ok':'')+'">'+(g.s?'បានផ្ញើអញ្ជើញ':'មិនទាន់ផ្ញើ')+'</span>'+(wt(g)?'<span class="st wk">💌 បានជូនពរ</span>':'')+'</div></div><div class="gc2">'+(g.g?esc(g.g):'<span class="mt">—</span>')+'</div><div class="gc3">'+(wt(g)?'<span class="wi">💌</span>'+esc(wt(g)):'<span class="mt">—</span>')+'</div><div class="ga"><button class="ic" title="មើលសំបុត្រ" aria-label="មើលសំបុត្រ" data-a="view" data-i="'+i+'">'+IE+'</button><button class="ic" title="ចែករំលែកតំណ" aria-label="ចែករំលែកតំណ" data-a="send" data-i="'+i+'">'+IP+'</button><button class="ic" title="QR Code" aria-label="QR Code" data-a="qr" data-i="'+i+'">'+IQ+'</button><button class="ic" title="ជម្រើសផ្សេងទៀត" aria-label="ជម្រើសផ្សេងទៀត" data-a="more" data-i="'+i+'">⋮</button></div></div>'}).join(''):'<div class="em">មិនទាន់មានភ្ញៀវ សូមចុច «+ បន្ថែមថ្មី»</div>';
}
$('ls').onclick=function(e){var b=e.target.closest('button');if(!b)return;var g=G.find(function(x){return x.id===b.dataset.i});if(!g)return;cur=g;var a=b.dataset.a;
 if(a==='view'){var f=document.createElement('iframe');f.style.cssText='width:100%;height:100%;border:0';f.srcdoc=invFor(g);$('vb').replaceChildren(f);$('vd').showModal()}
 else if(a==='send'){if(!chk())return;$('sn').textContent=g.n;$('sl').value=link(g);$('sd').showModal()}
 else if(a==='qr'){if(!chk())return;$('qn').textContent=g.n;var l=link(g),bx=$('qb');bx.innerHTML='';try{new QRCode(bx,{text:l,width:220,height:220})}catch(x){bx.textContent='QR ត្រូវការអ៊ីនធឺណិត'}$('ql').textContent=l;$('qd').showModal()}
 else{$('mn').textContent=g.n;$('md').showModal()}};
$('qdw').onclick=function(){var c=$('qb').querySelector('canvas');if(!c){toast('QR មិនទាន់រួចរាល់');return}var o=document.createElement('canvas');o.width=o.height=c.width+48;var x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.drawImage(c,24,24);var a=document.createElement('a');a.href=o.toDataURL('image/png');a.download='qr-'+cur.n.replace(/[^\w\u1780-\u17FF-]+/g,'_')+'.png';a.click()};
$('qsh').onclick=function(){if(navigator.share)navigator.share({text:msg(cur)}).catch(function(){});else copy(msg(cur),'បានចម្លងទាំងសារ');mark(cur)};
$('cl').onclick=function(){var b=this,o=b._o||(b._o=b.textContent);copy(link(cur),'បានចម្លងតំណ');b.textContent='✓ ចម្លងរួច!';clearTimeout(b._t);b._t=setTimeout(function(){b.textContent=o},1800);mark(cur)};
$('cm').onclick=function(){copy(msg(cur),'បានចម្លងទាំងសារ');mark(cur)};
$('rs').onclick=function(){cur.s=0;sv();render();toast('បានកំណត់ឡើងវិញ')};
$('dw').onclick=function(){var g=cur,h=nameIn(invHTML(),g.n);
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download='invitation-'+g.n.replace(/[^\w\u1780-\u17FF-]+/g,'_')+'.html';a.click();mark(g)};
$('me').onclick=function(){$('md').close();ed=cur;$('dt').textContent='កែភ្ញៀវ';$('fn').value=cur.n;$('fg').value=cur.g||'';$('dlg').showModal()};
$('mdl').onclick=function(){var g=cur;$('md').close();ask('លុប '+g.n+' ?',function(){G=G.filter(function(x){return x!==g});sv();render()})};
$('add').onclick=function(){if(gFull())return;ed=null;$('fn').value='';$('fg').value='';$('dt').textContent='បន្ថែមភ្ញៀវ';$('dlg').showModal()};$('cn').onclick=function(){$('dlg').close()};
function gMax(){var tp=selT(),H=window.MTLIC||window.MTACCT;return(tp==2||(H&&!H.has(tp)))?10+(+window.MT_EXTRA||0):Infinity}
function gFull(){if(G.length>=gMax()){toast('ម៉ូត Standard អាចដាក់ភ្ញៀវបានតែ '+gMax()+' នាក់ប៉ុណ្ណោះ។ សូមទិញកន្លែងបន្ថែម ឬប្តូរទៅម៉ូត Premium');window.mtBuy&&window.mtBuy('guests');return true}return false}
function saveG(){var n=$('fn').value.trim();if(!n)return;
 if(!ed&&gFull()){$('dlg').close();return}
 if(ed){ed.n=n;ed.g=$('fg').value.trim()}else G.unshift({id:'g'+Date.now()+Math.random().toString(36).slice(2,6),n:n,g:$('fg').value.trim(),s:0});sv();$('dlg').close();render()}
$('sv').onclick=saveG;$('fn').onkeydown=function(e){if(e.key==='Enter')saveG()};
$('q').oninput=$('gf').onchange=render;$('fb').onclick=function(){$('fpn').classList.toggle('hide')};
document.querySelectorAll('.x').forEach(function(b){b.onclick=function(){b.closest('dialog').close()}});
$('b0').onclick=function(){tab(0)};$('b1').onclick=function(){tab(1)};

$('exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({G:G,C:C})],{type:'application/json'}));a.download='my-theab-guests.json';a.click()};
$('imp').onclick=function(){$('fi').click()};
$('fi').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(Array.isArray(d.G)){ask('ជំនួសទិន្នន័យបច្ចុប្បន្ន?',function(){G=d.G.slice(0,gMax());if(d.G.length>G.length)toast('ម៉ូត Standard ទទួលបានតែ '+gMax()+' នាក់ដំបូង');C=Object.assign(C,d.C||{});sv();render()})}}catch(e){toast('ឯកសារមិនត្រឹមត្រូវ')}};r.readAsText(f)};
$('vw').onclick=function(){var f=document.createElement('iframe');f.style.cssText='width:100%;height:100%;border:0';f.srcdoc=invHTML(1);$('vb').replaceChildren(f);$('vd').showModal()};$('vw2').onclick=function(){var f=document.createElement('iframe');f.style.cssText='width:100%;height:100%;border:0';f.srcdoc=invHTML(2);$('vb').replaceChildren(f);$('vd').showModal()};$('use2').onclick=function(){setTpl(2);loadEd();tab(2);$('pvf').srcdoc=invHTML()};
$('vx').onclick=function(){$('vd').close()};$('vd').onclose=function(){$('vb').replaceChildren()};
var OV={},pt=null,EF={d1:'e_d1',d2:'e_d2',gn:'e_gn',bn:'e_bn',f1:'e_f1',m1:'e_m1',f2:'e_f2',m2:'e_m2',dt:'e_dt',lu:'e_lu',tm:'e_tm',vn:'e_vn',mp:'e_mp'},ODEF={dt:'2027-01-02T17:00',lu:'ថ្ងៃសៅរ៍ ៩រោច ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០',tm:'វេលាម៉ោង ៥:០០ ល្ងាច',vn:'ភូមិពោធិ៍អណ្ដោត ឃុំជើងភ្នំ ស្រុកបាភ្នំ ខេត្តព្រៃវែង',mp:'11.239676,105.395231'};
var HVK={vd:1,vp:1,gl:1,au:1,ov:1},HV={1:{},2:{},3:{}};
var HDB=null,HT={};
function idb(){return HDB||(HDB=new Promise(function(r,j){var q=indexedDB.open('mt',1);q.onupgradeneeded=function(){q.result.createObjectStore('h')};q.onsuccess=function(){r(q.result)};q.onerror=function(){HDB=null;j(q.error)}}))}
function hPut(k,v){return idb().then(function(d){return new Promise(function(r){var x=d.transaction('h','readwrite');x.objectStore('h').put(v,k);x.oncomplete=r;x.onerror=r})}).catch(function(){})}
function hGet(k){return idb().then(function(d){return new Promise(function(r){var q=d.transaction('h').objectStore('h').get(k);q.onsuccess=function(){r(q.result)};q.onerror=function(){r(null)}})}).catch(function(){return null})}
function hSave(t,h){if(AUTH_ON&&lsg('mt_owner')&&!lsg('mt_hv_owner')){try{localStorage.setItem('mt_hv_owner',lsg('mt_owner'))}catch(e){}}clearTimeout(HT[t]);HT[t]=setTimeout(function(){hPut('hv'+t,h)},800)}
function svOv(){var t=window.__edt||selT(),s={},h={};for(var k in OV){if(HVK[k])h[k]=OV[k];else s[k]=OV[k]}HV[t]=h;hSave(t,h);clearTimeout(accT);accT=setTimeout(function(){acctPush()},4000);try{localStorage.setItem('mt_ovr_'+t,JSON.stringify(s))}catch(e){}}
var AUTH_ON=!!((window.AUTHCFG||{}).api);
function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
/* ពេលមានប្រព័ន្ធគណនី៖ ស្តារទិន្នន័យធ្ងន់ពីឧបករណ៍ តែបើជារបស់គណនីដែលកំពុងចូលប៉ុណ្ណោះ (កុំលេចធ្លាយរវាងអតិថិជន) */
var HV_OK=!AUTH_ON||(!!lsg('mt_owner')&&lsg('mt_owner')===lsg('mt_hv_owner'));
if(HV_OK)[1,2,3].forEach(function(t){hGet('hv'+t).then(function(v){if(v&&typeof v==='object'&&!Object.keys(HV[t]||{}).length)HV[t]=v})});
else if(AUTH_ON)[1,2,3].forEach(function(t){hPut('hv'+t,{})});
function pvUpdate(){clearTimeout(pt);pt=setTimeout(pvReload,500)}
function curLogo(){var h=invRaw();if(window.__tpl==3){var lm=h.match(/--tt:url\(([^)]*)\)/);return lm?lm[1]:''}var q=h.indexOf('<img class="logo" src="');if(q<0)return'';var a=q+23;return h.slice(a,h.indexOf('"',a))}
function showPh(p){if(p){$('phi').src=p;$('phi').classList.remove('hide')}}
function edVis(t){function cd(id){var e=document.getElementById(id);while(e&&!(e.classList&&e.classList.contains('cd')))e=e.parentNode;return e}var hide={ppg:t!=1,phr:t==2,vpv:t==2};for(var k in hide){var c=cd(k);if(c)c.style.display=hide[k]?'none':''}['e_lu','e_tm'].forEach(function(id){var e=document.getElementById(id);if(!e)return;var d=t==3?'none':'';e.style.display=d;var s=e.previousElementSibling;if(s&&s.tagName==='SMALL')s.style.display=d})}
function loadEd(){if(window.__edt){var hh={};for(var kk in OV)if(HVK[kk])hh[kk]=OV[kk];HV[window.__edt]=hh}var t=selT();window.__tpl=t;window.__edt=t;OV=lsOv(t);var hv=HV[t]||{};for(var k2 in hv)OV[k2]=hv[k2];document.body.classList.toggle('t2',t==2);(function(c){if(c)c.style.display=t==3?'':'none'})(document.getElementById('ovc'));(function(c){if(c)c.style.display=t==3?'flex':'none'})(document.getElementById('agm'));agSync();gmSync();edVis(t);(function(c){if(c)c.textContent=t==3?'ផែនទី (បិទភ្ជាប់តំណ Google Maps ឬកូអរដោណេ ឬទុកទទេដើម្បីប្រើអាសយដ្ឋាន)':'ផែនទី (កូអរដោណេ ឧ. 11.23,105.39 ឬទុកទទេដើម្បីប្រើអាសយដ្ឋាន)'})(document.getElementById('mpl'));var b=BT(t),og=ogAg();ODEF.d1=og.d[0];ODEF.d2=og.d[1];for(var k in EF)$(EF[k]).value=OV[k]!==undefined?OV[k]:(b[k]!==undefined?b[k]:(OK[k]?OK[k][0]:ODEF[k]));delete OV.ph;showPh(OV.lg||b.lg||curLogo());loadMore(b);loadAu()}
Object.keys(EF).forEach(function(k){$(EF[k]).oninput=function(){var v=this.value.trim();if(v||k==='mp')OV[k]=v;else delete OV[k];svOv();pvUpdate()}});
$('phf').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);OV.lg=c.toDataURL('image/png');svOv();showPh(OV.lg);pvUpdate()};im.src=r.result};r.readAsDataURL(f)};
function bake(src){var s0='/*OVR_'+'START*/',a=src.indexOf(s0),b=src.indexOf('/*OVR_'+'END*/');if(a<0||b<a)throw 0;var cur=window.__edt||selT(),o={tpl:cur};[1,2,3].forEach(function(t){var x=Object.assign({},BT(t));if(t===cur)Object.assign(x,OV);else Object.assign(x,lsOv(t),HV[t]||{});if(t===2&&x.gl&&x.gl.length>6)x.gl=x.gl.slice(0,6);o['t'+t]=x});return src.slice(0,a+s0.length)+JSON.stringify(o).replace(/</g,'\\u003c')+src.slice(b)}
function dlFile(src){var h;try{h=bake(src)}catch(e){toast('ឯកសារមិនត្រឹមត្រូវ');return}var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download='index.html';a.click();toast('បានទាញយក។ សូម upload ជំនួសឯកសារចាស់')}
$('dl').onclick=function(){fetch(location.href.split('#')[0].split('?')[0]).then(function(r){if(!r.ok)throw 0;return r.text()}).then(dlFile).catch(function(){toast('សូមជ្រើសឯកសារដើម index.html');$('sf').click()})};
$('sf').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){dlFile(r.result)};r.readAsText(f)};
$('nx').onclick=function(){tab(1)};$('bk').onclick=function(){loadEd();tab(2);$('pvf').srcdoc=invHTML()};
$('vw3').onclick=function(){var f=document.createElement('iframe');f.style.cssText='width:100%;height:100%;border:0';f.srcdoc=invHTML(3);$('vb').replaceChildren(f);$('vd').showModal()};$('use3').onclick=function(){setTpl(3);loadEd();tab(2);$('pvf').srcdoc=invHTML()};$('use').onclick=function(){setTpl(1);loadEd();tab(2);$('pvf').srcdoc=invHTML()};
var GL=[];
function ogAg(){var h=invRaw(),pp=h.split(window.__tpl==3?'<ul class="tlist">':'<ul class="ag">'),r=[],dd=[],x,re=/<div class="dd">([^<]*)<\/div>/g;while(x=re.exec(h))dd.push(x[1]);[1,2].forEach(function(k){var u=pp[k]?pp[k].slice(0,pp[k].indexOf('</ul>')):'',t=[],y,r2=window.__tpl==3?/<b[^>]*>([^<]*)<\/b><span[^>]*>([^<]*)<\/span>/g:/<b>([^<]*)<\/b><span>([^<]*)<\/span>/g;while(y=r2.exec(u))t.push(y[1]+' | '+y[2]);r.push(t.join('\n'))});return{a:r,d:dd}}
function ogGal(){var h=invRaw(),i=h.indexOf('var G=['),e=h.indexOf('];',i);try{return JSON.parse(h.slice(i+6,e+1))}catch(x){return[]}}
function srcOf(id){var h=invRaw(),q=h.indexOf('id="'+id+'"'),a=h.indexOf('src="',q)+5;return h.slice(a,h.indexOf('"',a))}
function maxG(){return window.__edt==2?6:Infinity}
function khn(n){return String(n).replace(/[0-9]/g,function(d){return"០១២៣៤៥៦៧៨៩".charAt(d)})}
var OGL={};function pushOg(s,t0){if(!canPublish())return;var t=t0||window.__edt||selT();if(!s||!/^data:image\//.test(s)||!/^https?:$/.test(location.protocol))return;var k=s.length+s.slice(-40);if(OGL[t]===k)return;OGL[t]=k;try{fetch('/api/og',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({t:t,d:s})}).then(function(r){if(!r.ok)delete OGL[t]}).catch(function(){delete OGL[t]})}catch(e){delete OGL[t]}}
function rGl(){$('gl2').innerHTML=GL.map(function(s,i){return'<div class="th2"><img src="'+s+'"><button data-i="'+i+'">✕</button></div>'}).join('');
 var m=maxG(),full=GL.length>=m;$('gcn').textContent=m===Infinity?'':khn(GL.length)+' / '+khn(m)+' សន្លឹក (អតិបរមា)';
 $('gpl').style.opacity=full?'.45':'';$('gpl').style.pointerEvents=full?'none':'';$('gpf').disabled=full;pushOg(GL[0])}
function loadMore(b){var og=ogAg();['a1','a2'].forEach(function(k,i){$('e_'+k).value=OV[k]!==undefined?OV[k]:(b[k]!==undefined?b[k]:og.a[i])});
 GL=(OV.gl||b.gl||ogGal()).slice(0,maxG());rGl();$('qkp').src=OV.qk||b.qk||srcOf('qrk');$('qup').src=OV.qu||b.qu||srcOf('qru')}
function agSync(){var n=OV.ai==='n',a=$('ag1'),b=$('ag0');if(!a||!b)return;[[a,!n],[b,n]].forEach(function(x){x[0].style.background=x[1]?'#a0643c':'#fff';x[0].style.color=x[1]?'#fff':'inherit';x[0].style.borderColor=x[1]?'#a0643c':'#cdbfae'})}$('ag1').onclick=function(){delete OV.ai;svOv();pvUpdate();agSync()};$('ag0').onclick=function(){OV.ai='n';svOv();pvUpdate();agSync()};function gmSync(){var w=$('gmw');if(!w)return;w.style.display=window.__tpl==3?'':'none';var c=OV.gm==='c';$('gm0').classList.toggle('on',!c);$('gm1').classList.toggle('on',c)}$('gm0').onclick=function(){delete OV.gm;svOv();pvUpdate();gmSync()};$('gm1').onclick=function(){OV.gm='c';svOv();pvUpdate();gmSync()};['a1','a2'].forEach(function(k){$('e_'+k).oninput=function(){OV.a1=$('e_a1').value;OV.a2=$('e_a2').value;svOv();pvUpdate()}});
function pic(f,max,type,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(type,.8))};im.src=r.result};r.readAsDataURL(f)}
$('gl2').onclick=function(e){var b=e.target.closest('button');if(!b)return;GL.splice(+b.dataset.i,1);OV.gl=GL.slice();svOv();rGl();pvUpdate()};
$('gpf').onchange=function(){var fs=Array.prototype.slice.call(this.files),room=maxG()-GL.length;this.value='';
 if(room<=0){toast('កម្រងរូបភាពអាចដាក់បានអតិបរមា '+khn(maxG())+' សន្លឹកប៉ុណ្ណោះ');return}
 if(fs.length>room){toast('ដាក់បានអតិបរមា '+khn(maxG())+' សន្លឹក — បានយកតែ '+khn(room)+' សន្លឹកដំបូង');fs=fs.slice(0,room)}
 var n=fs.length;if(!n)return;fs.forEach(function(f){pic(f,900,'image/jpeg',function(d){if(GL.length<maxG())GL.push(d);if(--n===0){OV.gl=GL.slice();svOv();rGl();pvUpdate()}})})};
[['qkf','qk','qkp'],['quf','qu','qup']].forEach(function(x){$(x[0]).onchange=function(){var f=this.files[0];if(f)pic(f,700,'image/png',function(d){OV[x[1]]=d;svOv();$(x[2]).src=d;pvUpdate()})}});
$('ovf').onchange=function(){var f=this.files[0];if(!f)return;if(f.size>25e6){toast('វីដេអូធំពេក (មិនលើស 25MB)');return}var r=new FileReader();r.onload=function(){OV.ov=r.result;$('ovn').textContent=f.name;svOv();pvUpdate();toast('បានផ្ទុកវីដេអូ')};r.readAsDataURL(f)};$('vf').onchange=function(){var f=this.files[0];if(!f)return;if(f.size>25e6){toast('វីដេអូធំពេក (មិនលើស 25MB)');return}var r=new FileReader();r.onload=function(){OV.vd=r.result.split(',')[1];delete OV.vp;svOv();$('vn').textContent=f.name;pvUpdate();var v=document.createElement('video');v.muted=true;v.onloadeddata=function(){v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=function(){var c=document.createElement('canvas'),w=Math.min(480,v.videoWidth);c.width=w;c.height=Math.round(v.videoHeight*w/v.videoWidth);c.getContext('2d').drawImage(v,0,0,c.width,c.height);OV.vp=c.toDataURL('image/jpeg',.7);svOv();pvUpdate();loadVp();toast('បានផ្ទុកវីដេអូ')};v.src=URL.createObjectURL(f)};r.readAsDataURL(f)};
function phOrig(k){var h=invRaw(),m=k==='pg'?'.ph.a{left:0;top:0;height:310px;background-image:url(':'.ph.b{right:0;top:105px;height:310px;background-image:url(',q=h.indexOf(m);if(q<0)return'';var a=q+m.length;return h.slice(a,h.indexOf(')',a))}
function rawAfter(m,att){var h=invRaw(),q=h.indexOf(m);if(q<0)return'';var a=h.indexOf(att,q)+att.length;return h.slice(a,h.indexOf(att==='poster="'?'"':')',a))}
function auOrig(){var h=invRaw(),q=h.indexOf('<audio id="bgm" src="');if(q<0)return'';var a=q+21;return h.slice(a,h.indexOf('"',a))}
function loadAu(){var b=BT(),p=$('aup');if(!p)return;p.pause();p.src=OV.au||b.au||auOrig();$('an').textContent=(OV.au||b.au)?($('an').dataset.n||'បទដែលបានជ្រើស'):'បទបច្ចុប្បន្ន (បទដើម)'}
$('af').onchange=function(){var f=this.files[0];if(!f)return;if(f.size>15e6){toast('បទចម្រៀងធំពេក (មិនលើស 15MB)');return}var r=new FileReader();r.onload=function(){var d=r.result;if(!/^data:audio\//.test(d))d='data:audio/mpeg;base64,'+d.split(',')[1];OV.au=d;svOv();$('an').dataset.n=f.name;loadAu();pvUpdate();toast('បានផ្ទុកបទចម្រៀង។ សូមចុចទាញយក ដើម្បីរក្សាទុកក្នុងឯកសារ')};r.onerror=function(){toast('អានឯកសារមិនបាន')};r.readAsDataURL(f);this.value=''};
$('ar').onclick=function(){delete OV.au;var b=BT();delete b.au;svOv();$('an').dataset.n='';loadAu();pvUpdate();toast('ប្រើបទដើមវិញ')};
function loadVp(){var b=BT();$('vpv').src=OV.vp||b.vp||rawAfter('<video id="vid"','poster="')}
function loadBg(){var b=BT();$('bgp').src=OV.bg||b.bg||rawAfter('--bgimg:url(','--bgimg:url(')}
$('bgf').onchange=function(){var f=this.files[0];if(f)pic(f,900,'image/jpeg',function(d){OV.bg=d;svOv();loadBg();pvUpdate()});this.value=''};
$('bgr').onclick=function(){delete OV.bg;delete BT().bg;svOv();loadBg();pvUpdate()};
function loadPh(){loadVp();loadBg();var b=BT();$('e_ci').value=OV.ci||b.ci||'#7a5a45';$('e_cg').value=OV.cg||b.cg||'#c8946a';$('e_cb').value=OV.cb||b.cb||'#c8946a';$('ppg').src=OV.pg||b.pg||phOrig('pg');$('ppb').src=OV.pb||b.pb||phOrig('pb')}
[['pgf','pg','ppg'],['pbf','pb','ppb']].forEach(function(x){$(x[0]).onchange=function(){var f=this.files[0];if(f)pic(f,800,'image/jpeg',function(d){OV[x[1]]=d;svOv();$(x[2]).src=d;pvUpdate()});this.value=''}});
[['pgr','pg'],['pbr','pb']].forEach(function(x){$(x[0]).onclick=function(){delete OV[x[1]];delete BT()[x[1]];svOv();loadPh();pvUpdate()}});
function hrOrig(){var h=invRaw(),m=window.__tpl==3?'<div class="rhero"><img src="':'<div class="hero"><img src="',q=h.indexOf(m);if(q<0)return'';var a=q+m.length;return h.slice(a,h.indexOf('"',a))}
function loadHr(){var b=BT();$('phr').src=OV.hr||b.hr||hrOrig()}
$('hrf').onchange=function(){var f=this.files[0];if(f)pic(f,1000,'image/jpeg',function(d){OV.hr=d;svOv();$('phr').src=d;pvUpdate()});this.value=''};
$('hrr').onclick=function(){delete OV.hr;delete BT().hr;svOv();loadHr();pvUpdate()};
[['e_ci','ci'],['e_cg','cg'],['e_cb','cb']].forEach(function(x){$(x[0]).oninput=function(){OV[x[1]]=this.value;svOv();pvUpdate()};$(x[0]+'r').onclick=function(){delete OV[x[1]];delete BT()[x[1]];svOv();loadPh();pvUpdate()}});
var pvT='home',SM={bgp:'home',phf:'cover',e_f1:'home',e_gn:'home',pgf:'home',e_ci:'home',e_dt:'date',e_vn:'place',e_d1:'agenda',gl2:'photos',vf:'videos',qkp:'thanks'};
function secOf(c){for(var k in SM)if(c.querySelector('#'+k))return SM[k]}
function pvApply(sm,fr){var d;try{d=(fr||$('pvf')).contentDocument}catch(e){return}if(!d||!d.body||!pvT)return;var c=d.getElementById('cover');
 d.documentElement.style.scrollBehavior=sm?'smooth':'auto';
 if(pvT==='cover'){if(c){c.classList.remove('gone');c.style.display=''}d.defaultView.scrollTo(0,0);return}
 if(c){c.classList.add('gone');c.style.display='none'}d.body.style.overflow='';
 var T3=window.__tpl==3;if(T3){var s2=d.getElementById('s2');if(s2){s2.classList.remove('on','out');s2.style.display='none'}d.body.classList.remove('intro')}
 var el=d.getElementById(T3?({home:'s4',date:'s5',place:'s6',agenda:'s7',photos:'s8',videos:'vgh',thanks:'s8'})[pvT]||pvT:pvT);if(!el)return;el.classList.add('in');var w=d.defaultView;w.scrollTo(0,w.pageYOffset+el.getBoundingClientRect().top)}
function pvL1(){pvApply(false)}
function pvL2(){try{var d=this.contentDocument;try{var W=d.defaultView;W.Element.prototype.scrollIntoView=function(o){var r=this.getBoundingClientRect(),y=W.pageYOffset+r.top,k=o&&o.block;if(k==='center')y-=(W.innerHeight-r.height)/2;else if(k==='end')y-=W.innerHeight-r.height;W.scrollTo({top:y,behavior:(o&&o.behavior)||'auto'})}}catch(e){}if(!d||!d.head||d.getElementById('sbx'))return;var s=d.createElement('style');s.id='sbx';s.textContent='html{scrollbar-width:none;-ms-overflow-style:none}::-webkit-scrollbar{display:none;width:0;height:0}';d.head.appendChild(s)}catch(e){}}
/* ===== Preview ដោយមិនព្រិចភ្នែក៖ ផ្ទុកក្នុង iframe បម្រុង រួចទើបជំនួសភ្លាមៗ (គ្មានផ្ទាំងស/លោតទៅមក) ===== */
var pvLast='',pvBuf=null;
function pvBind(f){f.addEventListener('load',pvL1);f.addEventListener('load',pvL2)}
pvBind($('pvf'));
function pvReload(){
  var old=$('pvf');if(!old||!old.parentNode)return;
  var html;try{html=invHTML()}catch(e){return}
  if(html===pvLast)return;pvLast=html;
  if(pvBuf){try{pvBuf.remove()}catch(e){}pvBuf=null}
  var p=old.parentNode,r=old.getBoundingClientRect();
  if(!r.width||!r.height){old.srcdoc=html;return}   /* មិនបង្ហាញ (tab ផ្សេង) → ផ្ទុកធម្មតា */
  var pr=p.getBoundingClientRect();
  try{if(getComputedStyle(p).position==='static')p.style.position='relative'}catch(e){}
  var nf=document.createElement('iframe');nf.title='preview';nf.className=old.className;
  /* iframe ថ្មីស្ថិតនៅក្រោម iframe ចាស់ (ឃើញពេញលេញ ដើម្បីឱ្យ browser គូររួចជាមុន) */
  nf.style.cssText='position:absolute;left:'+(r.left-pr.left-p.clientLeft)+'px;top:'+(r.top-pr.top-p.clientTop)+'px;width:'+r.width+'px;height:'+r.height+'px;border:0;pointer-events:none;z-index:1';
  old.style.position='relative';old.style.zIndex='2';
  pvBuf=nf;
  function wait(ms){return new Promise(function(x){setTimeout(x,ms)})}
  function raf(){return new Promise(function(x){requestAnimationFrame(function(){requestAnimationFrame(x)})})}
  nf.addEventListener('load',function(){
    if(pvBuf!==nf)return;
    var d;try{d=nf.contentDocument}catch(e){d=null}
    var ps=[];
    try{if(d.fonts&&d.fonts.ready)ps.push(d.fonts.ready);[].slice.call(d.images||[]).forEach(function(i){if(i.decode)ps.push(i.decode().catch(function(){}))})}catch(e){}
    /* ១) រង់ចាំ font និងរូបរួចរាល់ (កុំឱ្យអក្សរប្តូរ font ពេលបង្ហាញ) */
    Promise.race([Promise.all(ps),wait(1500)]).then(function(){
      if(pvBuf!==nf)return;
      pvL2.call(nf);pvApply(false,nf);return raf()
    /* ២) ចលនាចូល (fade/slide) ដែលមានកំណត់ ឱ្យបញ្ចប់ភ្លាម កុំឱ្យលេងម្តងទៀតក្នុងមុខអ្នកប្រើ */
    }).then(function(){
      if(pvBuf!==nf)return;
      try{d.getAnimations().forEach(function(a){var t=a.effect&&a.effect.getComputedTiming&&a.effect.getComputedTiming();if(t&&t.iterations!==Infinity){try{a.finish()}catch(e){}}})}catch(e){}
      return raf()
    /* ៣) ជំនួស iframe ចាស់ភ្លាមៗ */
    }).then(function(){
      if(pvBuf!==nf)return;pvBuf=null;
      old.id='pvold';nf.id='pvf';nf.style.cssText='';
      if(old.parentNode)old.parentNode.removeChild(old);
      pvBind(nf)})});
  p.appendChild(nf);nf.srcdoc=html}
function pvGo(e){var c=e.target.closest&&e.target.closest('.cd');if(!c)return;var t=e.target.id==='e_cb'?'date':secOf(c);if(t&&t!==pvT){pvT=t;pvApply(true)}else if(t){pvApply(true)}}
document.querySelector('.eb').addEventListener('focusin',pvGo);document.querySelector('.eb').addEventListener('click',pvGo);
var _sv=svOv;svOv=function(){_sv();var t=new Date(),z=function(n){return('0'+n).slice(-2)};$('svt').textContent='បានរក្សាទុកក្នុង browser ម៉ោង '+z(t.getHours())+':'+z(t.getMinutes())};
var CLOUD_KEY='main';
function cfgObj(){var cur=window.__edt||selT(),o={tpl:cur};[1,2,3].forEach(function(t){var x=Object.assign({},BT(t));if(t===cur)Object.assign(x,OV);else Object.assign(x,lsOv(t),HV[t]||{});if(t===2&&x.gl&&x.gl.length>6)x.gl=x.gl.slice(0,6);o['t'+t]=x});return o}
var saving=0,dirty=0,retryT=null,lastSent='',MU=ld('mt_media',{});
function setSt(m){var e=$('svt');if(e)e.textContent=m}
function hhmm(){var n=new Date();return('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)}
/* ── ផ្លូវចាស់ (Apps Script) ទុកជាផ្លូវបម្រុង ── */
function cloudPost(rl,data){
  var ac=new AbortController(),tm=setTimeout(function(){ac.abort()},45000);
  return fetch(rl,{method:'POST',signal:ac.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify({action:'cfg_save',key:CLOUD_KEY,data:data})}).then(function(r){clearTimeout(tm);return r.json()},function(e){clearTimeout(tm);throw e});
}
function legacySave(){
  var rl=(window.TGCFG||{}).relay;if(!rl)return Promise.reject(new Error('norelay'));
  var data=JSON.stringify(cfgObj());if(data===lastSent)return Promise.resolve({same:1,data:data});
  return cloudPost(rl,data).then(function(j){if(!j||!j.ok)throw new Error((j&&j.error)||'fail');return{data:data,via:'Apps Script'}});
}
/* ── ផ្លូវថ្មី៖ Cloudflare KV + Media ដាច់ដោយឡែក ── */
function api(path,opt){
  opt=opt||{};opt.headers=Object.assign({},opt.headers);
  var k='';try{k=localStorage.getItem('mt_admin_key')||''}catch(e){}
  if(k)opt.headers['x-admin-key']=k;
  return fetch(path,opt).then(function(r){
    if(r.status===401&&!opt._r){var p=prompt('បញ្ចូលលេខសម្ងាត់ Admin (ADMIN_KEY)');
      if(p){try{localStorage.setItem('mt_admin_key',p)}catch(e){}opt._r=1;return api(path,opt)}}
    return r});
}
function fp(s){return s.length+':'+s.slice(0,40)+':'+s.slice(-40)}
var MX={'audio/mpeg':'mp3','audio/mp3':'mp3','audio/mp4':'m4a','audio/x-m4a':'m4a','audio/aac':'aac','audio/ogg':'ogg','audio/wav':'wav','audio/x-wav':'wav','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'};
function upMedia(t,k,val){
  var s=String(val),id=k+t,f=fp(s),c=MU[id];
  if(c&&c.f===f)return Promise.resolve(c.u);                 /* មិនប្តូរ → មិនបង្ហោះឡើងវិញ */
  setSt('⬆ កំពុងបង្ហោះ '+(k==='au'?'សម្លេង':'វីដេអូ')+'…');
  return fetch(k==='vd'?'data:video/mp4;base64,'+s:s).then(function(r){return r.blob()}).then(function(b){
    var ct=(b.type||'').split(';')[0]||(k==='au'?'audio/mpeg':'video/mp4'),ext=MX[ct]||(k==='au'?'mp3':'mp4');
    return api('/api/media/'+id+'.'+ext,{method:'PUT',headers:{'Content-Type':ct},body:b}).then(function(r){
      if(!r.ok){var e=new Error('media '+r.status);e.status=r.status;throw e}
      var u='/api/media/'+id+'.'+ext+'?v='+Date.now();
      MU[id]={f:f,u:u};try{localStorage.setItem('mt_media',JSON.stringify(MU))}catch(e){}
      return u})});
}
function mediaPass(o){
  var jobs=[];
  [1,2,3].forEach(function(t){var x=o['t'+t];if(!x)return;
    if(typeof x.vd==='string'&&x.vd.length>200&&x.vd.charAt(0)!=='/'&&x.vd.indexOf('assets/')!==0)jobs.push(upMedia(t,'vd',x.vd).then(function(u){x.vd=u}));
    if(typeof x.au==='string'&&/^data:audio\//.test(x.au))jobs.push(upMedia(t,'au',x.au).then(function(u){x.au=u}));
    if(typeof x.ov==='string'&&/^data:video\//.test(x.ov))jobs.push(upMedia(t,'ov',x.ov).then(function(u){x.ov=u}));
  });
  return Promise.all(jobs).then(function(){return o});
}
function cfgMeta(o){var m={tpl:o.tpl};[1,2,3].forEach(function(t){var x=o['t'+t]||{};m['t'+t]={gn:x.gn,bn:x.bn}});return m}
function kvSave(){
  return mediaPass(cfgObj()).then(function(o){
    [1,2,3].forEach(function(t){var gl=(o['t'+t]||{}).gl;if(gl&&typeof gl[0]==='string')pushOg(gl[0],t)});   /* រូប preview តំណ = រូបទីមួយនៃកម្រងរូបភាព គ្រប់ម៉ូត */
    var data=JSON.stringify(o);if(data===lastSent)return{same:1,data:data};
    /* meta តូច (ឈ្មោះកូនប្រុស-ស្រី + ម៉ូត) សម្រាប់ preview តំណ Telegram/Facebook */
    return api('/api/cfg',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8','x-cfg-meta':encodeURIComponent(JSON.stringify(cfgMeta(o)))},body:data}).then(function(r){
      if(!r.ok){var e=new Error('cfg '+r.status);e.status=r.status;throw e}
      return{data:data,via:'Cloudflare'}});
  });
}
function verifyKv(data){
  return fetch('/api/cfg?_='+Date.now(),{cache:'no-store'}).then(function(x){return x.json()}).then(function(j){return !!(j&&j.ok&&j.data===data)}).catch(function(){return false});
}
function bgCloud(){
  clearTimeout(retryT);
  if(!canPublish()){setSt('👤 រក្សាទុកក្នុងគណនីរួចរាល់');return}
  if(saving){dirty=1;return}
  var web=/^https?:$/.test(location.protocol),rl=(window.TGCFG||{}).relay;
  if(!web&&!rl)return;
  saving=1;dirty=0;setSt('☁ កំពុងរក្សាទុក…');
  var p=web?kvSave().catch(function(e){
        if(rl&&(e.status===404||e.status===405||e.status===501))return legacySave();  /* គ្មាន KV ទាល់តែសោះ → ប្រើ Apps Script (កុំប្រើពេល KV មានទិន្នន័យចាស់ ព្រោះភ្ញៀវនឹងឃើញទិន្នន័យចាស់) */
        throw e}):legacySave();
  p.then(function(r){
    if(!r.same)lastSent=r.data;
    var base='បានរក្សាទុកលើ Cloud ('+(r.via||'Cloudflare')+') ម៉ោង '+hhmm()+' · '+Math.round(r.data.length/1024)+' KB';
    if(r.via==='Apps Script'){setSt('☁ '+base);return}
    return verifyKv(r.data).then(function(ok){            /* សួរ server ថាភ្ញៀវនឹងទាញបានទិន្នន័យថ្មីនេះពិតមែនឬទេ */
      setSt(ok?'☁ ✓ '+base+' · ភ្ញៀវទាញបានទិន្នន័យថ្មីហើយ'
              :'⚠ '+base+' · ប៉ុន្តែ server មិនទាន់ឲ្យទិន្នន័យថ្មី (រង់ចាំ ≤១នាទី រួចចុច 💾 ម្តងទៀត)');
      if(!ok)lastSent='';                                 /* ឲ្យការចុច 💾 លើកក្រោយផ្ញើពិតប្រាកដ */
    });
  }).catch(function(e){
    var m=e&&e.status===401?'លេខសម្ងាត់ Admin មិនត្រឹមត្រូវ':'Cloud មិនទាន់បាន';
    setSt('⚠ '+m+' · នឹងព្យាយាមម្តងទៀតក្នុង ១៥ វិនាទី');
    if(!(e&&e.status===401))retryT=setTimeout(bgCloud,15000);
    else{try{localStorage.removeItem('mt_admin_key')}catch(x){}}
  }).then(function(){saving=0;if(dirty)bgCloud()});
}
$('svbtn').onclick=function(){
  var t=window.__edt||selT();
  svOv();clearTimeout(HT[t]);hPut('hv'+t,HV[t]||{});   /* រក្សាទុកក្នុងឧបករណ៍ភ្លាម */
  toast('✓ រក្សាទុករួចរាល់');
  bgCloud();                                            /* Cloud នៅផ្ទៃខាងក្រោយ */
};
/* ═══ ភ្ជាប់ទិន្នន័យធ្ងន់ (រូប/សម្លេង/វីដេអូ) ទៅគណនី — ដាច់ពីអតិថិជនម្នាក់ៗ ═══ */
function canPublish(){      /* config.js → AUTHCFG.admins:["អ៊ីមែលអ្នក"] ; ទុកទទេ = ដូចមុន (គ្រប់គ្នាអាចបង្ហាញ) */
  var ad=(window.AUTHCFG||{}).admins;if(!ad||!ad.length)return true;
  var u=window.MT_USER;return !!(u&&ad.map(function(x){return String(x).toLowerCase()}).indexOf(String(u.email||'').toLowerCase())>-1);
}
var ACC=ld('mt_acc',{}),accBusy=0,accDirty=0,accReady=0,accT=null,accPulling=0;
function tok(){return lsg('mt_tok')||''}
function acctOn(){return AUTH_ON&&!!tok()&&/^https?:$/.test(location.protocol)}
function aapi(path,opt){opt=opt||{};opt.cache='no-store';opt.headers=Object.assign({},opt.headers,{'x-mt-token':tok()});return fetch(path,opt)}
function hser(k,v){return k==='gl'?JSON.stringify(v):String(v)}
function hhas(k,v){return k==='gl'?(Array.isArray(v)&&v.length>0):(typeof v==='string'&&v.length>0)}
function accSave(){try{localStorage.setItem('mt_acc',JSON.stringify(ACC))}catch(e){}}
function setAcc(m){var e=$('svacc');if(!e){var p=$('svt');if(!p||!p.parentNode)return;e=document.createElement('div');e.id='svacc';e.style.cssText='font-size:12px;opacity:.85';p.parentNode.appendChild(e)}var w=String(m).charAt(0)==='⚠';e.textContent=w?m:'';e.style.display=w?'':'none'}
function toBlob(k,s){
  if(k==='gl')return Promise.resolve(new Blob([s],{type:'application/json'}));
  if(k==='vp')return Promise.resolve(new Blob([s],{type:'text/plain'}));
  return fetch(k==='vd'?'data:video/mp4;base64,'+s:s).then(function(r){return r.blob()});
}
function fromBlob(k,b){
  if(k==='gl')return b.text().then(function(x){return JSON.parse(x)});
  if(k==='vp')return b.text();
  return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){var u=String(r.result);res(k==='vd'?u.split(',')[1]:u)};r.onerror=rej;r.readAsDataURL(b)});
}
function acctPush(){
  if(!acctOn()){setAcc('⚠ មិនទាន់ login ឬគ្មាន token');return}
  if(!accReady){setAcc('⏳ រង់ចាំភ្ជាប់គណនី (ទាញពី server មិនទាន់រួច)');return}
  if(accBusy){accDirty=1;return}
  accBusy=1;accDirty=0;
  var jobs=[];
  [1,2,3].forEach(function(t){Object.keys(HVK).forEach(function(k){
    var id=k+t,v=(HV[t]||{})[k];
    if(hhas(k,v)){
      var s=hser(k,v),f=fp(s);if(ACC[id]&&ACC[id].f===f)return;
      jobs.push(function(){return toBlob(k,s).then(function(b){
        var ct=(b.type||'').split(';')[0]||(k==='gl'?'application/json':k==='vp'?'text/plain':k==='au'?'audio/mpeg':'video/mp4');
        return aapi('/api/u/blob/'+id,{method:'PUT',headers:{'Content-Type':ct,'x-mt-fp':f},body:b}).then(function(r){
          if(!r.ok)throw new Error('u '+r.status);ACC[id]={f:f};accSave()})})});
    }else if(ACC[id]){
      jobs.push(function(){return aapi('/api/u/blob/'+id,{method:'DELETE'}).then(function(r){
        if(r.ok||r.status===404){delete ACC[id];accSave()}else throw new Error('u '+r.status)})});
    }
  })});
  if(!jobs.length){accBusy=0;setAcc('👤 គ្មានអ្វីថ្មីត្រូវផ្ញើ · ក្នុងឧបករណ៍៖ '+[1,2,3].map(function(t){return Object.keys(HV[t]||{}).join('+')||'-'}).join(' | ')+' · server៖ '+(window.__idxn||'គ្មាន'));return}
  setAcc('👤 កំពុងភ្ជាប់រូប/វីដេអូ/សម្លេងទៅគណនី…');
  var p=Promise.resolve();jobs.forEach(function(j){p=p.then(j)});
  p.then(function(){setAcc('👤 រូប/វីដេអូ/សម្លេង បានភ្ជាប់ទៅគណនីរួចរាល់')},
         function(e){setAcc('⚠ ភ្ជាប់រូប/វីដេអូទៅគណនីមិនបាន ('+((e&&e.message)||'')+') នឹងព្យាយាមម្តងទៀត');clearTimeout(accT);accT=setTimeout(function(){acctPush()},20000)})
   .then(function(){accBusy=0;if(accDirty)acctPush()});
}
function acctPull(){
  if(!acctOn()||accPulling)return Promise.resolve();
  accPulling=1;
  return aapi('/api/u/index').then(function(r){return r.text().then(function(x){var j=null;try{j=JSON.parse(x)}catch(e){}if(!r.ok||!j){var w=(j&&j.why)||'';throw new Error('u '+r.status+' @'+location.host+' cf='+(r.headers.get('cf-cache-status')||'-')+' age='+(r.headers.get('age')||'-')+' sw='+((navigator.serviceWorker&&navigator.serviceWorker.controller)?'yes':'no')+(j?(w?' '+w:''):' ឆ្លើយជា HTML មិនមែន JSON'))}return j})}).then(function(j){
    if(!j||!j.ok)throw new Error('u');
    var uid=String(j.uid||''),own=lsg('mt_hv_owner');
    if(own&&own!==uid){[1,2,3].forEach(function(t){HV[t]={};hPut('hv'+t,{})});ACC={};accSave()}   /* គណនីផ្សេង → សម្អាត */
    try{localStorage.setItem('mt_hv_owner',uid)}catch(e){}
    var idx=j.idx||{};window.__idxn=Object.keys(idx).join(',');var jobs=[],touched={},RX=/^(gl|vp|vd|au|ov)([123])$/;
    Object.keys(idx).forEach(function(name){
      var m=RX.exec(name);if(!m)return;
      var k=m[1],t=+m[2],v=(HV[t]||{})[k],rf=(idx[name]||{}).f,lf=hhas(k,v)?fp(hser(k,v)):null;
      if(lf===rf){ACC[name]={f:rf};return}
      if(lf===null||(ACC[name]&&ACC[name].f===lf)){     /* មិនមានក្នុងឧបករណ៍ ឬមិនទាន់កែ → យកពីគណនី */
        jobs.push(function(){return aapi('/api/u/blob/'+name).then(function(r){if(!r.ok)throw new Error('u '+r.status);return r.blob()})
          .then(function(b){return fromBlob(k,b)}).then(function(val){HV[t]=HV[t]||{};HV[t][k]=val;touched[t]=1;ACC[name]={f:rf}})});
      }
    });
    Object.keys(ACC).forEach(function(name){
      if(idx[name])return;var m=RX.exec(name);if(m){var k=m[1],t=+m[2],v=(HV[t]||{})[k];
        if(hhas(k,v)&&fp(hser(k,v))===ACC[name].f){delete HV[t][k];touched[t]=1}}   /* ត្រូវបានលុបនៅឧបករណ៍ផ្សេង */
      delete ACC[name]});
    var p=Promise.resolve();jobs.forEach(function(x){p=p.then(x)});
    return p.then(function(){
      Object.keys(touched).forEach(function(t){hPut('hv'+t,HV[t])});accSave();
      var e=window.__edt;if(e&&touched[e]){Object.keys(HVK).forEach(function(k){if(HV[e]&&(k in HV[e]))OV[k]=HV[e][k];else delete OV[k]});try{pvUpdate()}catch(x){}}
      return Object.keys(touched).length});
  }).then(function(n){accPulling=0;accReady=1;if(n)toast('👤 បានទាញរូប/វីដេអូ/សម្លេងពីគណនី');setAcc('👤 ភ្ជាប់គណនីបាន · server មាន៖ '+(window.__idxn||'គ្មានអ្វីសោះ'));acctPush()},
          function(e){accPulling=0;accReady=0;if(!window.__apt){window.__apt=1;toast('⚠ ទាញរូប/វីដេអូពីគណនីមិនបាន ('+((e&&e.message)||'')+')')}setAcc('⚠ មិនអាចទាញទិន្នន័យធ្ងន់ពីគណនី ('+((e&&e.message)||'')+') នឹងព្យាយាមម្តងទៀត');setTimeout(acctPull,30000)});
}
window.addEventListener('mt-login',function(){acctPull()});
if(acctOn())acctPull();
$('bkt').onclick=function(){tab(0);$('thf').srcdoc=invHTML(1);$('thf2').srcdoc=invHTML(2);$('thf3').srcdoc=invHTML(3)};
var _le=loadEd;loadEd=function(){_le.apply(this,arguments);loadPh();loadHr();render();document.querySelectorAll('.t1o').forEach(function(n){n.inert=window.__tpl==2})};
$('thf').srcdoc=invHTML(1);$('thf2').srcdoc=invHTML(2);$('thf3').srcdoc=invHTML(3);
render();

var UW=[],wBusy=0;
function nk(x){return String(x||'').trim().toLowerCase().replace(/\s+/g,' ')}
function syncW(manual){var c=window.TGCFG||{};if(!c.relay){if(manual)toast('មិនទាន់កំណត់ relay');return}if(wBusy)return;wBusy=1;$('wr').style.opacity='.5';
 fetch(c.relay,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'wishes'})}).then(function(r){return r.text()}).then(function(x){var d;try{d=JSON.parse(x)}catch(e){d=null}
  wBusy=0;$('wr').style.opacity='';
  if(!d||!d.ok||!Array.isArray(d.wishes)){$('wss').textContent='⚠ មិនអាចទាញសារជូនពរបាន។ សូមដាក់ Code.gs ថ្មី (មើលការណែនាំ)។';return}
  var by={},seen={};d.wishes.forEach(function(w){var k=nk(w.guest)||nk(w.name);if(!k||!w.text)return;(by[k]=by[k]||[]).push(w)});
  var used={},ch=0;G.forEach(function(g){var k=nk(g.n),l=by[k]||[];if(l.length)used[k]=1;var a=l.map(function(w){return String(w.text)});if(JSON.stringify(a)!==JSON.stringify(g.aw||[])){g.aw=a;ch=1}});
  UW=[];Object.keys(by).forEach(function(k){if(!used[k])by[k].forEach(function(w){UW.push(w)})});
  if(ch)sv();render();
  $('uw').innerHTML=UW.length?'<div class="uwb"><b>💌 សារជូនពរពីអ្នកដែលមិនទាន់ត្រូវនឹងឈ្មោះក្នុងបញ្ជី ('+UW.length+')</b>'+UW.map(function(w){return'<div><b style="display:inline">'+esc(w.name||w.guest)+'</b>៖ '+esc(w.text)+'</div>'}).join('')+'</div>':'';
  var n=new Date();$('wss').textContent='✓ សារជូនពរ៖ '+d.wishes.length+' · ធ្វើបច្ចុប្បន្នភាព '+('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)}).catch(function(){wBusy=0;$('wr').style.opacity='';$('wss').textContent='⚠ មិនអាចភ្ជាប់ទៅ relay បានទេ'})}
$('wr').onclick=function(){syncW(1)};
setInterval(function(){if(!document.hidden&&$('t1')&&$('t1').className!=='hide')syncW()},30000);
setTimeout(function(){syncW()},800);
}

/* ===== ✕ លុប / ↺ យកមកវិញ សម្រាប់រូប វីដេអូ សម្លេង (លុបបានសូម្បីរបស់ដើម) ===== */
(function(){try{
  var BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  var st=document.createElement('style');
  st.textContent='.mtxw{position:relative;display:block}.mtxw.il{display:inline-block;line-height:0}'
   +'.mtxw img.blank{min-width:90px;min-height:90px;background:repeating-conic-gradient(#e6e1da 0 25%,#fff 0 50%) 0 0/16px 16px;border:1px dashed #b7aeb0;object-fit:contain}'
   +'.mtx{position:absolute;top:6px;right:6px;width:26px;height:26px;padding:0;margin:0;border:0;border-radius:50%;background:#d93636;color:#fff;font:700 14px/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;z-index:3;box-shadow:0 1px 4px #0005;-webkit-tap-highlight-color:transparent}'
   +'.mtx:hover{background:#b92a2a}.mtx.rs,.mtx.rs:hover{background:#2e8b57}'
   +'.mtx.in{position:static;display:inline-grid;width:22px;height:22px;margin-left:8px;font-size:12px;vertical-align:middle}';
  document.head.appendChild(st);

  var SL=[
   {img:'phi',k:'lg',t:'img',orig:function(){return curLogo()}},
   {img:'ppg',k:'pg',t:'img',orig:function(){return phOrig('pg')}},
   {img:'ppb',k:'pb',t:'img',orig:function(){return phOrig('pb')}},
   {img:'phr',k:'hr',t:'img',orig:function(){return hrOrig()}},
   {img:'bgp',k:'bg',t:'img',orig:function(){return rawAfter('--bgimg:url(','--bgimg:url(')}},
   {img:'qkp',k:'qk',t:'img',orig:function(){return srcOf('qrk')}},
   {img:'qup',k:'qu',t:'img',orig:function(){return srcOf('qru')}},
   {img:'vpv',k:'vx',t:'vid',orig:function(){return rawAfter('<video id="vid"','poster="')}},
   {txt:'ovn',k:'ox',t:'vid'},
   {txt:'an',k:'au',t:'aud'}
  ];
  function rem(s){return s.t==='img'?OV[s.k]===BLANK:s.t==='aud'?OV.au===SIL:OV[s.k]===1}
  function el(s){return $(s.img||s.txt)}
  function paint(s){
    var e=el(s);if(!e)return;var r=rem(s);
    if(s.img){
      var src=r?BLANK:(s.t==='vid'?(OV.vp||(BT()||{}).vp||s.orig()):(OV[s.k]||(BT()||{})[s.k]||s.orig()));
      if(src&&e.getAttribute('src')!==src)e.src=src;
      if(r||src)e.classList.remove('hide');
      e.classList.toggle('blank',r);
    }else if(s.k==='ox'){e.textContent=r?'បានលុបវីដេអូ':(OV.ov?e.textContent:'វីដេអូបច្ចុប្បន្ន')}
  }
  function xSync(){SL.forEach(function(s){
    if(!s.b)return;var r=rem(s),e=el(s),hid=!!(e&&e.classList.contains('hide')&&!r&&s.img);
    paint(s);
    s.b.style.display=hid?'none':'';
    s.b.classList.toggle('rs',r);
    s.b.textContent=r?'↺':'✕';
    s.b.title=r?'យករបស់ដើមមកវិញ':'លុប';
    s.b.setAttribute('aria-label',s.b.title);
  })}
  SL.forEach(function(s){
    var e=el(s);if(!e)return;
    var b=document.createElement('button');b.type='button';b.className='mtx';b.textContent='✕';
    if(s.img){var w=document.createElement('span');w.className='mtxw'+(e.classList.contains('qp')?'':' il');e.parentNode.insertBefore(w,e);w.appendChild(e);w.appendChild(b)}
    else{b.className+=' in';e.parentNode.insertBefore(b,e.nextSibling)}
    b.onclick=function(ev){if(ev){ev.preventDefault();ev.stopPropagation()}
      var bt=BT()||{};
      if(rem(s)){                                   /* ↺ យករបស់ដើមមកវិញ */
        delete OV[s.k];delete bt[s.k];
        if(s.t==='aud'){$('an').dataset.n='';svOv();loadAu()}
        else{svOv();if(s.k==='vx'){loadVp()}if(s.k==='ox'){$('ovn').textContent='វីដេអូបច្ចុប្បន្ន'}}
        toast('យករបស់ដើមមកវិញ');
      }else{                                        /* ✕ លុប (សូម្បីរបស់ដើម) */
        OV[s.k]=s.t==='img'?BLANK:s.t==='aud'?SIL:1;
        if(s.t==='aud'){$('an').dataset.n='គ្មានបទចម្រៀង (បានលុប)';svOv();loadAu()}
        else svOv();
        toast('លុបរួចរាល់');
      }
      xSync();pvUpdate()};
    s.b=b});

  /* បង្ហោះថ្មី → ចេញពីស្ថានភាពលុប */
  [['vf','vx'],['ovf','ox']].forEach(function(x){var f=$(x[0]);if(f)f.addEventListener('change',function(){delete OV[x[1]];xSync()})});
  var af=$('af');if(af)af.addEventListener('change',function(){setTimeout(xSync,0)});

  /* ចុច ✕/↺ មិនឱ្យ preview រំកិលលោត */
  var eb=document.querySelector('.eb');
  if(eb)['focusin','click'].forEach(function(ev){
    eb.removeEventListener(ev,pvGo);
    eb.addEventListener(ev,function(e){if(e.target.closest&&e.target.closest('.mtx'))return;pvGo(e)})});

  var _s=svOv;svOv=function(){var r=_s.apply(this,arguments);xSync();return r};
  var _l=loadEd;loadEd=function(){var r=_l.apply(this,arguments);xSync();return r};
  xSync();
}catch(e){}})();
