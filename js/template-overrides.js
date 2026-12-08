(function(){var B=window.OVR||{};if(!B.t1&&!B.t2){var t=B.tpl==2?2:B.tpl==3?3:1,o={};for(var k in B)if(k!=='tpl')o[k]=B[k];B={tpl:t};B['t'+t]=o}B.t1=B.t1||{};B.t2=B.t2||{};B.t3=B.t3||{};window.OVR=B})();
/* ធៀបនីមួយៗមានទិន្នន័យកែប្រែផ្ទាល់ខ្លួន (mt_ovr_1 / mt_ovr_2) មិនឱ្យលាយគ្នា */
function BT(t){return window.OVR['t'+(function(x){return x==2?2:x==3?3:1})(t||window.__tpl)]}
function lsOv(t){try{return JSON.parse(localStorage.getItem('mt_ovr_'+t)||'{}')||{}}catch(e){return{}}}
function selT(){var t=(window.OVR&&window.OVR.tpl)||1;if(!window.__inv){try{var s=+localStorage.getItem('mt_tpl');if(s==1||s==2||s==3)t=s}catch(e){}}else{try{var q=+new URLSearchParams(location.search).get('t');if(q==1||q==2||q==3)t=q}catch(e){}}return t==2?2:t==3?3:1}
(function(){try{if(new URLSearchParams(location.search).has('to'))return;var old=localStorage.getItem('mt_ovr');if(old&&!localStorage.getItem('mt_mig2')){var o=JSON.parse(old)||{},t=o.tpl==2?2:1;delete o.tpl;if(!localStorage.getItem('mt_ovr_'+t))localStorage.setItem('mt_ovr_'+t,JSON.stringify(o));localStorage.setItem('mt_tpl',String(t))}localStorage.setItem('mt_mig2','1')}catch(e){}})();
function invRaw(){var r=document.getElementById(window.__tpl==2?'inv2':window.__tpl==3?'inv3':'inv').textContent.replace(/<\\\/script/g,'</script').replace(/<\\!--/g,'<!--');return r}
var OK={gn:['ភួងស៊ីថា រ៉ាភី','Phuong Sitha Raphy'],bn:['ផុន ច័ន្ទសុវណ្ណរី','Phon Chan Sovannry'],f1:['ភួង ផាត','Phuong Phat'],m1:['ឡេង សុជាតិ','Leng Sochet'],f2:['អ៊ីវ គង់','Iv Kong'],m2:['គិត ម៉ារ៉ា','Kit Mara']};
function jq(v){return JSON.stringify(String(v)).replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,' ')}
function applyOVR(h,o){if(window.__tpl==3){o=o||{};var rp=function(a,b){if(a&&b)h=h.split(a).join(b)};var he3=function(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};var NM3={gn:['សុខ សុភា','Sok Sopha'],bn:['សុខ សុភី','Sok Sophy'],f1:['គួច ឆាត','Kuoch Chhat'],m1:['ឡេង សុជាតិ','Leng Sochet'],f2:['អ៊ឹម គង់','Im Kong'],m2:['គិត ម៉ារ៉ា','Kit Mara']};for(var k3 in NM3){var v3=o[k3];if(v3&&String(v3).trim()){v3=he3(String(v3).trim().slice(0,80));rp(NM3[k3][0],v3);if(/^[\x00-\x7f]+$/.test(v3))rp(NM3[k3][1],v3)}}if(o.vn&&String(o.vn).trim()){var vn3=String(o.vn).trim().slice(0,200);rp('ភូមិពោធិ៍អណ្ដោត ឃុំជើងភ្នំ ស្រុកបាភ្នំ ខេត្តព្រៃវែង',he3(vn3))}var dm=o.dt&&String(o.dt).match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);if(dm)h=h.replace(/EV=\{[^}]*\}/,'EV={y:'+(+dm[1])+',m:'+(+dm[2])+',d:'+(+dm[3])+',hh:'+(+dm[4])+',mm:'+(+dm[5])+'}');if(o.au&&/^(data:audio\/|\/api\/media\/)/.test(o.au)){var aq=h.indexOf('<audio id="bgm"');if(aq>=0){var as=h.indexOf('src="',aq)+5,ae=h.indexOf('"',as);if(as>4&&ae>as)h=h.slice(0,as)+o.au+h.slice(ae)}}[['qrk',o.qk],['qru',o.qu]].forEach(function(x){if(x[1]&&/^data:image\//.test(x[1])){var q=h.indexOf('id="'+x[0]+'"');if(q>=0){var a=h.indexOf('src="',q)+5,b=h.indexOf('"',a);h=h.slice(0,a)+x[1]+h.slice(b)}}});if(o.gl&&o.gl.length){var ph='';o.gl.forEach(function(u,i){if(/^data:image\//.test(u))ph+='<div class="ph" role="button" tabindex="0" aria-label="Photo '+(i+1)+'" style="background-image:url('+u+')"></div>'});if(ph)h=h.replace(/<div class="gal" id="gal">(?:<div class="ph"[^>]*><\/div>)*/,function(){return'<div class="gal" id="gal">'+ph})}if(o.lg&&/^data:image\//.test(o.lg))h=h.replace(/--tt:url\([^)]*\)/,function(){return'--tt:url('+o.lg+')'});if(o.vd){var vq=h.indexOf('<video controls');if(vq>=0){var ve=h.indexOf('>',vq),tag=h.slice(vq,ve);tag=tag.replace(/src="[^"]*"/,function(){return'src="'+(/^\/api\/media\//.test(o.vd)?o.vd:'data:video/mp4;base64,'+o.vd)+'"'});if(o.vp&&/^data:image\//.test(o.vp))tag=tag.replace(/poster="[^"]*"/,function(){return'poster="'+o.vp+'"'});h=h.slice(0,vq)+tag+h.slice(ve)}}if(o.ov&&/^(data:video\/|\/api\/media\/)/.test(o.ov)){var oq=h.indexOf('<video id="vid"');if(oq>=0){var oe=h.indexOf('>',oq),tg=h.slice(oq,oe).replace(/src="[^"]*"/,function(){return'src="'+o.ov+'"'});h=h.slice(0,oq)+tg+h.slice(oe)}}var hx3=/^#[0-9a-f]{6}$/i,mx3=function(c,t,w){var n=parseInt(c.slice(1),16),k=w?255:0;return'#'+[n>>16,n>>8&255,n&255].map(function(v){return('0'+Math.round(v+(k-v)*t).toString(16)).slice(-2)}).join('')},st3='';if(o.cg&&hx3.test(o.cg))st3+=':root{--ruby:'+o.cg+';--gold:'+o.cg+'}html body #cover{--cr:'+o.cg+'}html body #s4 b.moul,html body #s4 .kids b,html body #s4 .dtx,html body #s4 .dtx *,html #s7 .tday .tdh,html body #s7 .tdd,html body #s7 .tl b,html body h2.rh{color:'+o.cg+'!important}';if(o.cg&&hx3.test(o.cg))st3+='html body #s7 .tl img.ti{filter:url(#tic) drop-shadow(0 2px 6px #ffffffcc)}';if(o.cg&&hx3.test(o.cg)){var cx3=o.cg.replace('#','%23'),ln3=function(d){return 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 100\' preserveAspectRatio=\'none\'%3E%3Cpath d=\''+d+'\' fill=\'none\' stroke=\''+cx3+'\' stroke-width=\'1.4\' stroke-linecap=\'round\' vector-effect=\'non-scaling-stroke\'/%3E%3C/svg%3E")'};st3+='html body #s7 .tl::before{background:'+o.cg+'}html body #s7 .tl.r:not(:last-child)::after{background-image:'+ln3('M21 0C21 55 3 45 3 100')+'}html body #s7 .tl.l:not(:last-child)::after{background-image:'+ln3('M3 0C3 55 21 45 21 100')+'}'}if(o.ci&&hx3.test(o.ci))st3+=':root{--ink:'+o.ci+';--soft:'+o.ci+'}html #s7 .tl,html #s7 .tl span,html body section.rf p,html body #s4 p{color:'+o.ci+'!important}';if(o.cb&&hx3.test(o.cb)){var c1=mx3(o.cb,.25,1),c2=mx3(o.cb,.2,0);st3+='html body .btn,html body #openBtn,html body #gmap,html body #addcal,html body #ws,html body .rqt button.on,html body .nav .a,html body #cover>.btn,html body #s7 .agtabs button.on{background:linear-gradient(135deg,'+c1+','+o.cb+' 55%,'+c2+')!important;color:#fff!important}'}if(o.gm==='c')st3+=GMCSS;if(o.ai==='n')st3+="html body #s7 .agtabs{display:flex;gap:10px;margin:4px auto 14px;width:min(74vw,270px);box-sizing:border-box}html body #s7 .agtabs .btn{flex:1;margin:0!important;padding:8px 6px;font-size:.85rem;line-height:1.5}html body #s7 .agtabs .btn.off{opacity:.5;box-shadow:none!important}html body #s7 .tdh{display:none!important}html body #s7 .tdd{text-align:left!important;font-size:1.1rem;font-weight:700;margin:4px 0 16px!important;}html body #s7 .tl,html body #s7 .tl.l,html body #s7 .tl.r{width:auto!important;margin:0 0 16px 0!important;padding:0 0 0 100px!important;min-height:84px;text-align:left!important;display:flex;flex-direction:column;justify-content:center}html body #s7 .tl::after,html body #s7 .tl.l:not(:last-child)::after,html body #s7 .tl.r:not(:last-child)::after{display:none!important;content:none!important}html body #s7 .tl::before,html body #s7 .tl.l::before,html body #s7 .tl.r::before{display:none!important;content:none!important}html body #s7 .tl .ti,html body #s7 .tl.l .ti{position:absolute;left:0;top:0;width:84px!important;height:84px!important;padding:6px;box-sizing:border-box;margin:0!important;z-index:1;background:none!important;filter:none!important;opacity:1}html body #s7 .tl b{font-size:1.02rem}"; var AGJS3="(function(){var s=document.getElementById(\"s7\");if(!s)return;var days=s.querySelectorAll(\".tday\");if(days.length<2)return;var bar=document.createElement(\"div\");bar.className=\"agtabs\";function show(n){for(var i=0;i<days.length;i++){days[i].style.display=i==n?\"\":\"none\";bar.children[i].className=i==n?\"btn on\":\"btn off\"}}for(var i=0;i<days.length;i++){(function(i){var b=document.createElement(\"button\");b.type=\"button\";var d=[\"\u17e1\",\"\u17e2\"][i]||String(i+1);b.setAttribute(\"data-k\",\"\u1790\u17d2\u1784\u17c3\u1791\u17b8\"+d);b.setAttribute(\"data-e\",\"Day \"+(i+1));b.textContent=\"\u1790\u17d2\u1784\u17c3\u1791\u17b8\"+d;b.onclick=function(){show(i)};bar.appendChild(b)})(i)}days[0].parentNode.insertBefore(bar,days[0]);show(0)})();";if(st3){var hd3=h.indexOf('</head>');if(hd3>=0)h=h.slice(0,hd3)+'<style id="ov3">'+st3+'</style>'+h.slice(hd3)};if(o.cg&&hx3.test(o.cg)){var bf3=h.lastIndexOf('</body>');if(bf3>=0)h=h.slice(0,bf3)+'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="tic" color-interpolation-filters="sRGB"><feFlood flood-color="'+o.cg+'"/><feComposite in2="SourceAlpha" operator="in"/></filter></svg>'+h.slice(bf3)}if(o.gm==='c'){var bg3=h.lastIndexOf('</body>');if(bg3>=0)h=h.slice(0,bg3)+'<scr'+'ipt>('+gmInit.toString()+')()<\/scr'+'ipt>'+h.slice(bg3)}if(o.ai==='n'){var be3=h.lastIndexOf('</body>');if(be3>=0)h=h.slice(0,be3)+'<scr'+'ipt>'+AGJS3+'<\/scr'+'ipt>'+h.slice(be3)}if(o.bg&&/^data:image\//.test(o.bg))h=h.replace(/--pgbg:url\([^)]*\)/,function(){return'--pgbg:url('+o.bg+')'});if(o.hr&&/^data:image\//.test(o.hr)){var hq3=h.indexOf('<div class="rhero"><img src="');if(hq3>=0){var ha3=hq3+29,hb3=h.indexOf('"',ha3);if(hb3>ha3)h=h.slice(0,ha3)+o.hr+h.slice(hb3)}}var mpv=o.mp&&String(o.mp).trim();if(mpv){var lk='',qq='',cm=mpv.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);if(/^https?:\/\//i.test(mpv)){lk=mpv;var mm=mpv.match(/[?&](?:q|query|ll)=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)||mpv.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||mpv.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);if(mm)qq=mm[1]+','+mm[2]}else if(cm){qq=cm[1]+','+cm[2];lk='https://www.google.com/maps/search/?api=1&query='+qq}var jl=function(v){return JSON.stringify(v).replace(/</g,'\\u003c')};if(lk)h=h.replace('$("gmap").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(VN);',function(){return'$("gmap").href='+jl(lk)+';'});if(qq)h=h.replace('"https://www.google.com/maps?q="+encodeURIComponent(VN)',function(){return'"https://www.google.com/maps?q="+encodeURIComponent('+jl(qq)+')'})}['d1','d2'].forEach(function(dk,i){if(o[dk]&&String(o[dk]).trim()){var id=i?'dd2':'dd1',pat='put("'+id+'",';var pi=h.indexOf(pat);if(pi>=0)h=h.slice(0,pi)+pat+JSON.stringify(String(o[dk]).trim().slice(0,80)).replace(/</g,'\\u003c')+'||'+h.slice(pi+pat.length)}});if(o.a1!==undefined&&o.a2!==undefined){[o.a1,o.a2].forEach(function(tx,k){var p=-1,i;for(i=0;i<=k;i++)p=h.indexOf('<ul class="tlist">',p+1);if(p<0)return;var s0=p+18,e0=h.indexOf('</ul>',s0);if(e0<0)return;var old=h.slice(s0,e0),lis=old.match(/<li[\s\S]*?<\/li>/g)||[],og=lis.map(function(l){var m=l.match(/<svg class="ti"[\s\S]*?<\/svg>|<img class="ti"[^>]*>/),b=l.match(/<b[^>]*>([^<]*)<\/b>/),sp=l.match(/<span[^>]*>([^<]*)<\/span>/);return{ic:m?m[0]:'',t:b?b[1].trim():'',n:sp?sp[1].trim():''}}),its=String(tx||'').split('\n').map(function(l){var q=l.indexOf('|');return q<0?[l.trim(),'']:[l.slice(0,q).trim(),l.slice(q+1).trim()]}).filter(function(x){return x[0]||x[1]}),used={},pick=[],j;its.forEach(function(x,i){pick[i]=-1;for(j=0;j<og.length;j++){if(!used[j]&&og[j].ic&&((x[1]&&og[j].n===x[1])||(x[0]&&og[j].t===x[0]))){pick[i]=j;used[j]=1;break}}});its.forEach(function(x,i){if(pick[i]>=0)return;for(j=0;j<og.length;j++){if(!used[j]&&og[j].ic){pick[i]=j;used[j]=1;return}}var all=og.filter(function(g){return g.ic});pick[i]=all.length?-2-(i%all.length):-1});var allI=og.filter(function(g){return g.ic}),out=its.map(function(x,i){var ic=pick[i]>=0?og[pick[i]].ic:(pick[i]<=-2?allI[-2-pick[i]].ic:'');return'<li class="tl '+(i%2?'l':'r')+'"><b data-k="'+he3(x[0])+'" data-e="'+he3(x[0])+'">'+he3(x[0])+'</b><span data-k="'+he3(x[1])+'" data-e="'+he3(x[1])+'">'+he3(x[1])+'</span>'+ic+'</li>'}).join('');h=h.slice(0,s0)+out+h.slice(e0)})}return h}if(window.__tpl==2&&(o.dt||o.lu))h=h.split('ខែមិគសិរ').join('ខែបុស្ស').split('Migasir').join('Pous');for(var k in OK){var v=o[k];if(v&&String(v).trim()){v=String(v).trim().slice(0,80);OK[k].forEach(function(x){h=h.replace('"'+x+'"',function(){return jq(v)})})}}
 if(o.lg&&/^data:image\//.test(o.lg)){var q=h.indexOf('<img class="logo" src="');if(q>=0){var a=q+23,b=h.indexOf('"',a),od=h.slice(a,b);h=h.split(od).join(o.lg)}}
 var enD='Saturday, January 2, 2027',enT='5:00 PM',enL='Saturday, 9th waning day of Pous, Year of the Horse (Atthasak), B.E. 2570',ch=0;
 if(o.dt&&/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(o.dt)){var d=new Date(o.dt);if(!isNaN(d)){enD=d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});var H=d.getHours();enT=(H%12||12)+':'+('0'+d.getMinutes()).slice(-2)+(H<12?' AM':' PM');ch=1;h=h.replace('"2027-01-02T17:00:00"',function(){return jq(o.dt.slice(0,16)+':00')})}}
 if(o.lu){enL=o.lu;ch=1;h=h.replace('"ថ្ងៃសៅរ៍ ៩រោច ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០"',function(){return jq(o.lu)})}
 if(ch)h=h.replace('"Saturday, January 2, 2027<br>5:00 PM<br>Khmer lunar calendar: Saturday, 9th waning day of Pous, Year of the Horse (Atthasak), B.E. 2570"',function(){return jq(enD+'<br>'+enT+'<br>Khmer lunar calendar: '+enL)});
 if(o.tm)h=h.replace('"វេលាម៉ោង ៥:០០ ល្ងាច"',function(){return jq(o.tm)});
 if(o.vn){h=h.replace('"ភូមិពោធិ៍អណ្ដោត ឃុំជើងភ្នំ ស្រុកបាភ្នំ ខេត្តព្រៃវែង"',function(){return jq(o.vn)}).replace('"Phum Pho Anhdaot, Commune Cheung Phnum, Ba Phnum District, Prey Veng Province"',function(){return jq(o.vn)})}
 var mp=o.mp!==undefined?o.mp:(o.vn?'':null);if(mp!==null)h=h.replace('"11.239676,105.395231"',function(){return jq(mp)});
 function he(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 function ln(t){return String(t||'').split('\n').map(function(l){var i=l.indexOf('|');return i<0?[l.trim(),'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(x){return x[0]||x[1]})}
 function js(v){return JSON.stringify(v).replace(/</g,'\\u003c')}
 if(o.a1!==undefined&&o.a2!==undefined){var L=[ln(o.a1),ln(o.a2)];L.forEach(function(it,k){var p=-1,i;for(i=0;i<=k;i++)p=h.indexOf('<ul class="ag">',p+1);if(p>=0){var s=p+15;h=h.slice(0,s)+it.map(function(x){return'<li><b>'+he(x[0])+'</b><span>'+he(x[1])+'</span></li>'}).join('')+h.slice(h.indexOf('</ul>',s))}});
  var q=h.indexOf('reg(".ag li",perLi('),e=h.indexOf(']));',q);if(q>=0&&e>q)h=h.slice(0,q+19)+js(L[0].concat(L[1]))+h.slice(e+1)}
 if(o.d1||o.d2){var od=['ថ្ងៃសុក្រ ទី០១ ខែមករា ឆ្នាំ២០២៧','ថ្ងៃសៅរ៍ ទី០២ ខែមករា ឆ្នាំ២០២៧'],ds=[o.d1,o.d2];ds.forEach(function(v,k){if(v)h=h.replace('<div class="dd">'+od[k]+'</div>',function(){return'<div class="dd">'+he(v)+'</div>'})});
  h=h.replace('["Friday, January 1, 2027","Saturday, January 2, 2027"]',function(){return js([ds[0]||'Friday, January 1, 2027',ds[1]||'Saturday, January 2, 2027'])})}
 if(o.gl&&o.gl.length){var GLx=window.__tpl==2?o.gl.slice(0,6):o.gl,gi=h.indexOf('var G=['),ge=h.indexOf('];',gi);if(gi>=0){h=h.slice(0,gi)+'var G='+JSON.stringify(GLx)+h.slice(ge+1);h=h.replace(/photos:\d+/,function(){return'photos:'+GLx.length})}}
 [['qrk',o.qk],['qru',o.qu]].forEach(function(x){if(x[1]&&/^data:image\//.test(x[1])){var q=h.indexOf('id="'+x[0]+'"');if(q>=0){var a=h.indexOf('src="',q)+5,b=h.indexOf('"',a);h=h.slice(0,a)+x[1]+h.slice(b)}}});
 if(o.au&&/^(data:audio\/|\/api\/media\/)/.test(o.au)){var aq=h.indexOf('<audio id="bgm" src="');if(aq>=0){var aa=aq+21,ab=h.indexOf('"',aa);if(ab>aa)h=h.slice(0,aa)+o.au+h.slice(ab)}}
 if(o.vd){var a=h.indexOf('id="vdata">')+11,b=h.indexOf('</scr'+'ipt>',a);if(a>10&&b>a)h=h.slice(0,a)+o.vd+h.slice(b)}
 if(o.vp&&/^data:image\//.test(o.vp)){var q=h.indexOf('<video id="vid"');if(q>=0){var a=h.indexOf('poster="',q)+8,b=h.indexOf('"',a);h=h.slice(0,a)+o.vp+h.slice(b)}}
 [['pg','.ph.a{left:0;top:0;height:310px;background-image:url('],['pb','.ph.b{right:0;top:105px;height:310px;background-image:url(']].forEach(function(x){var v=o[x[0]];if(v&&/^data:image\//.test(v)){var q=h.indexOf(x[1]);if(q>=0){var a=q+x[1].length,b=h.indexOf(')',a);if(b>a)h=h.slice(0,a)+v+h.slice(b)}}});
 if(o.hr&&/^data:image\//.test(o.hr)){var hq=h.indexOf('<div class="hero"><img src="');if(hq>=0){var ha=hq+28,hb=h.indexOf('"',ha);if(hb>ha)h=h.slice(0,ha)+o.hr+h.slice(hb)}}
  if(o.bg&&/^data:image\//.test(o.bg)){var bq=h.indexOf('--bgimg:url(');if(bq>=0){var ba=bq+12,bb=h.indexOf(')',ba);if(bb>ba)h=h.slice(0,ba)+o.bg+h.slice(bb)}}
 var cc='';if(o.ci&&/^#[0-9a-f]{6}$/i.test(o.ci))cc+='--ink:'+o.ci+';';if(o.cg&&/^#[0-9a-f]{6}$/i.test(o.cg))cc+='--gold:'+o.cg+';';
 if(o.cb&&/^#[0-9a-f]{6}$/i.test(o.cb)){var cbM=function(c,t,w){var n=parseInt(c.slice(1),16),k=w?255:0;return'#'+[n>>16,n>>8&255,n&255].map(function(v){return('0'+Math.round(v+(k-v)*t).toString(16)).slice(-2)}).join('')},cbX=o.cb,cbL=cbM(cbX,.35,1),cbL2=cbM(cbX,.15,1),cbD=cbM(cbX,.15,0),cbh=h.indexOf('</head>');
  if(cbh>=0)h=h.slice(0,cbh)+'<style id="ovb">.btn,.qtabs.pill button.on{background:linear-gradient(180deg,'+cbL+','+cbX+')}nav a.on{background:'+cbX+'}#open{background:linear-gradient(180deg,'+cbL+' 0%,'+cbX+' 50%,'+cbD+' 100%)}#gmap{background:linear-gradient(180deg,'+cbL+','+cbD+')}#gmap::before{background:linear-gradient(180deg,'+cbL2+','+cbX+')}.vplay{background:linear-gradient(180deg,'+cbL+'cc,'+cbX+'cc)}</style>'+h.slice(cbh)}
 if(cc){var he=h.indexOf('</head>');if(he>=0)h=h.slice(0,he)+'<style id="ovc">@media (prefers-color-scheme:light){:root{'+cc+'}}:root[data-theme="light"]{'+cc+'}</style>'+h.slice(he)}
 if(window.__tpl!=2){var hx6=/^#[0-9a-f]{6}$/i,mx=function(c,t,w){var n=parseInt(c.slice(1),16),k=w?255:0;return'#'+[n>>16,n>>8&255,n&255].map(function(v){return('0'+Math.round(v+(k-v)*t).toString(16)).slice(-2)}).join('')},x1='',x2='';
  if(o.cg&&hx6.test(o.cg)){var G=o.cg,GL=mx(G,.35,1),GD=mx(G,.15,0),R=[['section>h2.moul,.par b,.nm span','color:'+G],['.cv .guest','background-image:linear-gradient(100deg,'+G+' 38%,#fff0d8 50%,'+G+' 62%)'],['.ornw','background-image:linear-gradient(180deg,'+GL+','+G+' 55%,'+GD+')'],['.div','color:'+G],['section+section::before','background:linear-gradient(90deg,transparent,'+G+',transparent)'],['#venue','color:'+G],['.hdt','--hg:'+G]],a1='',a2='';
   R.forEach(function(r){var p=r[0].split(',');a1+=p.map(function(z){return':root:not([data-theme="dark"]) '+z}).join(',')+'{'+r[1]+'}';a2+=p.map(function(z){return':root[data-theme="light"] '+z}).join(',')+'{'+r[1]+'}'});
   x1='@media (prefers-color-scheme:light){'+a1+'}'+a2}
  if(o.cb&&hx6.test(o.cb)){var BL=mx(o.cb,.35,1),BL2=mx(o.cb,.15,1),BD=mx(o.cb,.15,0);x2='.btn{background:linear-gradient(180deg,'+BL+','+BD+')}.btn::before,#open::before{background:linear-gradient(180deg,'+BL2+','+o.cb+')}#agenda .agtabs button.on{background:linear-gradient(180deg,'+BL+','+BD+')}'}
  if(x1||x2){var h2=h.indexOf('</head>');if(h2>=0)h=h.slice(0,h2)+'<style id="ovt1">'+x1+x2+'</style>'+h.slice(h2)}}
 return h}
/* ═══ បិទ/បើក «កម្រងវីដេអូ» (OV.vh='1' = បិទ) — ម៉ូត Premium (1) និង Royal (3) ដែលមានផ្នែកវីដេអូ ═══ */
/* តំណ YouTube → 'ID' ឬ 'ID~វិនាទីចាប់ផ្តើម' (ទទួល youtu.be, watch?v=, embed, shorts, live, ឬ ID ១១តួ) */
function ytParse(v){
  v=String(v||'').trim();if(!v)return '';
  if(/^[\w-]{11}(~\d+)?$/.test(v))return v;
  var m=v.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|shorts\/|live\/|v\/)|[?&]v=)([\w-]{11})/),id=m?m[1]:(/^[\w-]{11}$/.test(v)?v:'');
  if(!id)return '';
  var tt=v.match(/[?&#](?:t|start)=([\dhms]+)/),st=0;
  if(tt){var s=tt[1];if(/^\d+$/.test(s))st=+s;else{var h=s.match(/(\d+)h/),mi=s.match(/(\d+)m/),se=s.match(/(\d+)s/);st=(h?+h[1]*3600:0)+(mi?+mi[1]*60:0)+(se?+se[1]:0)}}
  return st>0?id+'~'+st:id;
}
var YTJS="(function(){var f=document.querySelector('iframe.ytf');if(!f)return;var bg=false,RES=__RES__;"
+"function A(){return document.getElementById('bgm')}function M(){return document.getElementById('mus')}"
+"function pz(){var a=A(),m=M();if(a&&!a.paused){bg=true;a.pause();if(m){m.classList.remove('on');m.classList.add('off')}}}"
+"function rs(){var a=A(),m=M();if(RES&&bg&&a&&a.paused){a.play().then(function(){if(m){m.classList.add('on');m.classList.remove('off')}}).catch(function(){})}bg=false}"
+"function st(s){if(s===1)pz();else if(s===0||s===2)rs()}"
+"addEventListener('message',function(e){if(e.source!==f.contentWindow)return;var d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}if(!d)return;"
+"if(d.event==='onStateChange')st(d.info);else if(d.event==='infoDelivery'&&d.info&&typeof d.info.playerState==='number')st(d.info.playerState)});"
+"function L(){try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*');f.contentWindow.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange'],id:1,channel:'widget'}),'*')}catch(x){}}"
+"f.addEventListener('load',function(){L();setTimeout(L,800)})})();";
var _applyVH=applyOVR;
applyOVR=function(h,o){
  var r=_applyVH(h,o);
  if(o&&o.vh==='1'&&window.__tpl!=2){
    /* Premium៖ រក្សាផ្នែកជាកម្ពស់ ០ (កុំឲ្យ script ឬ nav ដំណើរការខុស) · Royal៖ លាក់ក្បាល+វីដេអូ+ប៊ូតុង nav */
    var css=window.__tpl==3
      ?'#vgh,#vgh+.orn,#vgh+.orn+.vgal,#vgh+.orn+.vgal+.rgd,button[data-go="vgh"]{display:none!important}'
      :'#videos{height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;visibility:hidden!important}nav a[href="#videos"]{display:none!important}';
    var i=r.indexOf('</head>');if(i>=0)r=r.slice(0,i)+'<style id="ovvh">'+css+'</style>'+r.slice(i);
  }
  /* តំណ YouTube ជំនួសវីដេអូដែលបង្ហោះ (Premium និង Royal) */
  var y=(o&&o.yt&&window.__tpl!=2)?ytParse(o.yt):'';
  if(y){
    var yp=y.split('~'),ys='https://www.youtube-nocookie.com/embed/'+yp[0]+'?rel=0&playsinline=1&modestbranding=1&enablejsapi=1'+(yp[1]?'&start='+yp[1]:'')+(/^https?:$/.test(location.protocol)?'&origin='+encodeURIComponent(location.origin):'');
    var fr='<iframe class="ytf" src="'+ys.replace(/&/g,'&amp;')+'" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    var ycss,ok=false;
    if(window.__tpl==3){
      var k3='<div class="vgal">';if(r.indexOf(k3)>-1){r=r.replace(k3,function(m){return m+'<div class="vc ytc">'+fr+'</div>'});ok=true}
      ycss='.vgal>.vc:not(.ytc){display:none!important}.vgal .ytc{position:relative!important;aspect-ratio:16/9!important;height:auto!important;max-height:none!important;overflow:hidden}.ytc>.ytf{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}';
    }else{
      var k1='<div class="vbox" id="vbox">';if(r.indexOf(k1)>-1){r=r.replace(k1,function(m){return m+fr});ok=true}
      ycss='#vbox{position:relative!important;aspect-ratio:16/9!important;height:auto!important;max-height:none!important;overflow:hidden!important}#vbox>#vid,#vbox>#vplay,#vbox>#vbad{display:none!important}#vbox>.ytf{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}';
    }
    if(ok){
      var i2=r.indexOf('</head>');if(i2>=0)r=r.slice(0,i2)+'<style id="ovyt">'+ycss+'</style>'+r.slice(i2);
      var bi=r.lastIndexOf('</body>');var sc='<script>'+YTJS.replace('__RES__',window.__tpl==3?'false':'true')+'<\/script>';
      if(bi>=0)r=r.slice(0,bi)+sc+r.slice(bi);
    }
  }
  return r;
};
var GMCSS='html body .gcw{align-self:stretch;width:auto;margin:12px -26px 0;position:relative;overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none}html body .gal{position:relative;display:block;width:100%;aspect-ratio:600/585;margin:0;padding:0;gap:0;perspective:1100px;overflow:visible}html body .gal>.ph,html body .gal>.ph:nth-child(3n+1),html body .gal>.ph:last-child:nth-child(3n+2){position:absolute;left:18%;top:2%;width:64%;height:94%;aspect-ratio:auto;grid-column:auto;border-radius:22px;box-shadow:0 14px 34px #5a2a3a47;background-size:cover;background-position:center;cursor:pointer;transition:transform .55s cubic-bezier(.22,.8,.3,1),opacity .4s,filter .4s;will-change:transform,opacity;-webkit-tap-highlight-color:transparent}html body .gcw .gcb{position:absolute;top:50%;width:48px;height:48px;margin:-24px 0 0;padding:0 0 3px;border:0;border-radius:50%;background:rgba(30,30,30,.45);color:#fff;font:400 30px/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;z-index:9;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-tap-highlight-color:transparent}html body .gcw .gcb.p{left:calc(18% + 13px)}html body .gcw .gcb.n{right:calc(18% + 13px)}html body .gcw .gcb.x{top:auto;margin:0;bottom:calc(4% + 12px);right:calc(18% + 12px);width:36px;height:36px;padding:0;font-size:18px}html body .gcc{text-align:center;margin:4px 0 2px;font:600 .95rem "Battambang",serif;letter-spacing:.08em;color:var(--ruby,#8c1d3a)}';
function gmInit(){var g=document.getElementById('gal');if(!g)return;var ph=[].slice.call(g.children),n=ph.length;if(n<2)return;
var w=document.createElement('div');w.className='gcw';g.parentNode.insertBefore(w,g);w.appendChild(g);
function mk(c,tx,lb){var b=document.createElement('button');b.type='button';b.className='gcb '+c;b.textContent=tx;b.setAttribute('aria-label',lb);w.appendChild(b);return b}
var bp=mk('p','\u2039','Previous'),bn=mk('n','\u203A','Next'),bx=mk('x','\u2922','Open');
var cc=document.createElement('div');cc.className='gcc';w.parentNode.insertBefore(cc,w.nextSibling);
var cur=0,x0=null,sup=false,KH='\u17E0\u17E1\u17E2\u17E3\u17E4\u17E5\u17E6\u17E7\u17E8\u17E9';
function num(x){x=String(x);return document.documentElement.lang==='en'?x:x.replace(/\d/g,function(d){return KH.charAt(d)})}
function render(){ph.forEach(function(p,i){var d=((i-cur)%n+n)%n;if(d>n/2)d-=n;var s,o=1,z=1,f='none',pe='auto';
if(d===0){s='translateX(0) scale(1)';z=5}else if(d===-1){s='translateX(-68%) scale(.84) rotateY(14deg)';z=4;f='brightness(.92)'}else if(d===1){s='translateX(68%) scale(.84) rotateY(-14deg)';z=4;f='brightness(.92)'}else{s='translateX('+(d<0?-80:80)+'%) scale(.7)';o=0;pe='none'}
p.style.transform=s;p.style.opacity=o;p.style.zIndex=z;p.style.filter=f;p.style.pointerEvents=pe});cc.textContent=num(cur+1)+' / '+num(n)}
function go(i){cur=((i%n)+n)%n;render()}
function idx(t){while(t&&t.parentNode!==g)t=t.parentNode;return t?ph.indexOf(t):-1}
bp.onclick=function(){go(cur-1)};bn.onclick=function(){go(cur+1)};bx.onclick=function(){ph[cur].click()};
g.addEventListener('click',function(ev){if(sup){sup=false;ev.stopPropagation();ev.preventDefault();return}var i=idx(ev.target);if(i>=0&&i!==cur){ev.stopPropagation();go(i)}},true);
g.addEventListener('keydown',function(ev){var i=idx(ev.target);if((ev.key==='Enter'||ev.key===' ')&&i>=0&&i!==cur){ev.stopPropagation();ev.preventDefault();go(i)}else if(ev.key==='ArrowLeft')go(cur-1);else if(ev.key==='ArrowRight')go(cur+1)},true);
g.addEventListener('pointerdown',function(ev){x0=ev.clientX});
addEventListener('pointerup',function(ev){if(x0===null)return;var dx=ev.clientX-x0;x0=null;if(Math.abs(dx)>45){go(cur+(dx<0?1:-1));sup=true;setTimeout(function(){sup=false},400)}});
addEventListener('pointercancel',function(){x0=null});
try{new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}catch(e){}
render()}
function invHTML(n){var t=n||selT(),o=Object.assign({},BT(t));if(!window.__inv){Object.assign(o,lsOv(t),(window.HV&&window.HV[t])||{});if(window.OV&&window.__edt==t)Object.assign(o,window.OV)}var pv=window.__tpl;window.__tpl=t;var r=applyOVR(invRaw(),o);if(n)window.__tpl=pv;return r}
(function(){var u=new URLSearchParams(location.search);
if(!u.has('to'))return;
window.__inv=1;
function nameInG(h,n){var j=JSON.stringify(n).replace(/</g,'\\u003c');if(window.__tpl==3){var e=String(n).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');return h.replace('data-k="ភ្ញៀវកិត្តិយស" data-e="Honoured Guest">ភ្ញៀវកិត្តិយស<',function(){return'data-k="'+e+'" data-e="'+e+'">'+e+'<'})}return window.__tpl==2?h.replace('gname:"",',function(){return'gname:'+j+','}):h.replace('guest:"ភ្ញៀវកិត្តិយស",date:',function(){return'guest:'+j+',date:'})}
function norm(c){if(!c||typeof c!=='object')return null;c.t1=c.t1||{};c.t2=c.t2||{};c.t3=c.t3||{};c.tpl=c.tpl==2?2:c.tpl==3?3:1;return c}
var drawn=0;
function draw(){if(drawn)return;drawn=1;
var h;try{h=invHTML();var nm=u.get('to');if(nm)h=nameInG(h,nm)}catch(e){console.error('invHTML',e);return}
/* ភ្ញៀវ៖ រង់ចាំឱ្យ parser ផ្ទុកទំព័ររួច (DOMContentLoaded) ទើបជំនួសទំព័រទាំងមូលដោយសំបុត្រ។
   (document.open() មិនដំណើរការពេល parser កំពុងផ្ទុក ទើបសំបុត្រលាយជាមួយ admin) */
function go(){document.open();document.write(h);document.close()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}
/* Cloud៖ ទាញព័ត៌មានដែលអ្នកគ្រប់គ្រងបានរក្សាទុកក្នុង Google Sheet (បើដាច់ ប្រើ cache ឬតម្លៃក្នុង index.html) */
function fromCache(){try{var c=norm(JSON.parse(localStorage.getItem('mt_cloud')));if(c)window.OVR=c}catch(e){}}
var rl=(window.TGCFG||{}).relay,timer;
/* ១) KV ក្នុង domain ខ្លួនឯង (លឿន) ២) បើគ្មាន/បរាជ័យ → Apps Script ចាស់ */
function getCfg(){
 return fetch('/api/cfg?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(j){
  if(j&&j.ok&&j.data)return j.data;
  if(!rl)return null;
  return fetch(rl+(rl.indexOf('?')>-1?'&':'?')+'action=cfg&key=main&_='+Date.now()).then(function(r){return r.json()}).then(function(j2){return j2&&j2.ok&&j2.data?j2.data:null})})}
if(window.fetch){
 timer=setTimeout(function(){fromCache();draw()},8000);
 getCfg().then(function(d){if(d){var c=norm(JSON.parse(d));if(c){window.OVR=c;try{localStorage.setItem('mt_cloud',d)}catch(e){}return}}throw 0}).catch(function(){fromCache()}).then(function(){clearTimeout(timer);draw()})
}else draw();
})();

/* ═══ ប៊ូតុងបិទ/បើក «កម្រងវីដេអូ» ក្នុង Editor ═══ */
document.addEventListener('DOMContentLoaded',function(){try{
  var im=document.getElementById('vpv');if(!im||window.__inv||document.getElementById('vhc'))return;
  var c=im;while(c&&!(c.classList&&c.classList.contains('cd')))c=c.parentNode;if(!c)return;
  var h4=c.querySelector('h4');if(!h4)return;
  var st=document.createElement('style');
  st.textContent='.vsw{display:inline-flex;align-items:center;gap:8px;margin-left:auto;font-size:12px;font-weight:600;cursor:pointer;user-select:none;position:relative}.vsw input{position:absolute;opacity:0;width:1px;height:1px}.vsw i{width:38px;height:22px;border-radius:99px;background:#cdbfae;position:relative;transition:background .2s;flex:none}.vsw i:after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0004;transition:left .2s}.vsw input:checked+i{background:#a0643c}.vsw input:checked+i:after{left:18px}.vsw input:focus-visible+i{outline:2px solid #a0643c;outline-offset:2px}.cd.vhid>*:not(h4){opacity:.45}';
  document.head.appendChild(st);
  h4.style.display='flex';h4.style.alignItems='center';h4.style.justifyContent='space-between';
  var l=document.createElement('label');l.className='vsw';l.innerHTML='<span id="vst"></span><input type="checkbox" id="vhc" role="switch" aria-label="បិទ/បើកកម្រងវីដេអូ"><i></i>';
  h4.appendChild(l);
  var cb=document.getElementById('vhc'),tx=document.getElementById('vst');
  /* ប្រអប់ដាក់តំណ YouTube (សម្រាប់វីដេអូវែង) ក្រោមប៊ូតុងបង្ហោះ */
  var yw=document.createElement('div');yw.style.cssText='margin-top:12px';
  yw.innerHTML='<small style="display:block;margin-bottom:4px">ឬដាក់តំណ YouTube (សម្រាប់វីដេអូវែង)</small><input id="ytl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://youtu.be/..." style="width:100%;box-sizing:border-box"><small id="yth" style="display:block;margin-top:4px;min-height:1.2em"></small>';
  c.appendChild(yw);
  var yi=document.getElementById('ytl'),yh=document.getElementById('yth');
  function ytShow(){var O=window.OV||{},v=O.yt!==undefined?O.yt:((BT()||{}).yt||''),p=String(v||'').split('~');
    yi.value=v?'https://youtu.be/'+p[0]+(p[1]?'?t='+p[1]:''):'';yh.style.color='';
    yh.textContent=v?'✓ ភ្ញៀវនឹងឃើញវីដេអូ YouTube (ជំនួសវីដេអូដែលបានបង្ហោះ)':''}
  yi.oninput=function(){var O=window.OV;if(!O)return;var raw=yi.value.trim();
    if(!raw){O.yt='';yh.style.color='';yh.textContent=''}
    else{var y=ytParse(raw);if(!y){yh.style.color='#b3261e';yh.textContent='⚠ តំណមិនត្រឹមត្រូវ (ឧ. https://youtu.be/xxxxxxxxxxx)';return}
      O.yt=y;yh.style.color='';yh.textContent='✓ ភ្ញៀវនឹងឃើញវីដេអូ YouTube (ជំនួសវីដេអូដែលបានបង្ហោះ)'}
    if(window.svOv)window.svOv();if(window.pvUpdate)window.pvUpdate()};
  function hidden(){var O=window.OV||{},v=O.vh!==undefined?O.vh:((BT()||{}).vh||'0');return v==='1'}
  function sync(){var hd=hidden();cb.checked=!hd;tx.textContent=hd?'បិទ':'បើក';c.classList.toggle('vhid',hd)}
  cb.onchange=function(){if(!window.OV)return;window.OV.vh=cb.checked?'0':'1';if(window.svOv)window.svOv();if(window.pvUpdate)window.pvUpdate();sync()};
  var le=window.loadEd;if(typeof le==='function')window.loadEd=function(){var r=le.apply(this,arguments);sync();ytShow();return r};
  sync();ytShow();
}catch(e){}});
