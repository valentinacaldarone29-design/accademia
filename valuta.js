/* Scheda di autovalutazione «una domanda per volta», comune a tutte le app.
   Non cambia i dati delle app: usa i loro stessi controlli (nascosti) e li tocca al posto del bambino,
   così risposte, stelle e risultati della maestra restano quelli di sempre. */
(function(){
"use strict";
var css='.vz-hide{display:none!important}'+
'.vz{display:grid;gap:14px;margin:6px 0 10px}'+
'.vz-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}'+
'.vz-n{font:700 18px var(--font-display,system-ui);color:var(--ink,#1B2A3A)}'+
'.vz-dots{display:flex;flex-wrap:wrap;gap:6px}'+
'.vz-dot{appearance:none;width:30px;height:30px;border-radius:50%;border:2px solid #B9C6D3;background:#fff;font:700 13px var(--font-display,system-ui);color:#5A6B7B;cursor:pointer;padding:0;touch-action:manipulation}'+
'.vz-dot.ok{background:#2E9E5B;border-color:#2E9E5B;color:#fff}.vz-dot.cur{outline:4px solid #F2B705;outline-offset:1px}'+
'.vz-card{display:grid;gap:16px;justify-items:center;text-align:center;padding:clamp(16px,3vw,28px);border-radius:26px;background:#fff;border:3px solid #DCE6F0;box-shadow:0 4px 0 #DCE6F0}'+
'.vz-emo{font-size:clamp(48px,7vw,72px);line-height:1}'+
'.vz-part{margin:0;padding:4px 14px;border-radius:99px;background:#FFF1CC;color:#8A5A00;font:700 15px var(--font-display,system-ui);letter-spacing:.03em;text-transform:uppercase}'+
'.vz-q{margin:0;max-width:34ch;font:700 clamp(23px,3vw,34px)/1.25 var(--font-display,system-ui);color:var(--ink,#1B2A3A)}'+
'.vz-say{appearance:none;border:2px solid #6B4FC4;background:#F1ECFF;color:#4A2FA0;border-radius:99px;padding:8px 18px;min-height:46px;font:700 17px var(--font-display,system-ui);cursor:pointer;touch-action:manipulation}'+
'.vz-opts{display:grid;gap:12px;width:100%;grid-template-columns:repeat(3,1fr)}'+
'.vz-opts.free{display:flex;flex-wrap:wrap;justify-content:center}'+
'.vz-o{appearance:none;position:relative;display:grid;justify-items:center;align-content:center;gap:6px;min-height:clamp(120px,18vh,170px);padding:12px 8px;border-radius:22px;border:4px solid var(--oc,#B9C6D3);background:var(--ob,#F4F7FA);color:#1B2A3A;font:700 clamp(18px,2.2vw,24px)/1.15 var(--font-display,system-ui);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .15s}'+
'.vz-o .e{font-size:clamp(44px,6vw,64px);line-height:1}'+
'.vz-o:active{transform:scale(.96)}'+
'.vz-o[aria-pressed="true"]{transform:scale(1.04);box-shadow:0 0 0 6px var(--oc),0 8px 18px rgba(0,0,0,.18);background:#fff}'+
'.vz-o[aria-pressed="true"]::after{content:"✔";position:absolute;top:-14px;right:-10px;width:40px;height:40px;border-radius:50%;background:var(--oc);color:#fff;display:grid;place-items:center;font-size:22px}'+
'.vz-o.l1{--oc:#E07A2E;--ob:#FDEBDD}.vz-o.l2{--oc:#D9A400;--ob:#FFF4CC}.vz-o.l3{--oc:#2E9E5B;--ob:#DDF3E5}'+
'.vz-opts.free .vz-o{min-height:72px;padding:10px 22px;--oc:#2E6FB7;--ob:#E8F1FB;font-size:clamp(18px,2vw,22px)}'+
'.vz-ta{width:100%;min-height:150px;border-radius:18px;border:3px solid #BCD4EE;padding:12px 14px;font:400 26px/1.35 var(--font-hand,cursive);background:#fff}'+
'.vz-nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}'+
'.vz-b{appearance:none;min-height:56px;padding:0 22px;border-radius:18px;border:3px solid #1F3A56;background:#fff;color:#1F3A56;font:700 19px var(--font-display,system-ui);cursor:pointer;touch-action:manipulation}'+
'.vz-b.go{background:#2E9E5B;border-color:#2E9E5B;color:#fff}.vz-b.big{min-height:72px;font-size:24px;padding:0 34px}'+
'.vz-b:disabled{opacity:.35;cursor:default}'+
'.vz-rec{list-style:none;margin:0;padding:0;display:grid;gap:8px;width:100%;text-align:left}'+
'.vz-rec li{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;background:#F4F7FA;font:600 17px/1.3 var(--font-body,system-ui)}'+
'.vz-rec li b{font-size:30px;flex:none}'+
'.vz-rec li button{margin-left:auto;appearance:none;border:0;background:none;color:#2E6FB7;font:700 15px var(--font-display,system-ui);text-decoration:underline;cursor:pointer;padding:6px}'+
'.vz-msg{font:700 18px var(--font-display,system-ui);color:#B03030;min-height:1em}'+
'@media (max-width:560px){.vz-opts{grid-template-columns:1fr}.vz-o{min-height:84px;grid-template-columns:auto 1fr;justify-items:start;text-align:left;padding:10px 18px;gap:14px}}'+
'@media (prefers-reduced-motion:reduce){.vz-o{transition:none}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var LVL={"1":1,"2":2,"3":3,eserc:1,abb:2,bene:3};
var LV=[null,["😕","Ci provo ancora"],["🙂","Ci sono quasi"],["😄","Ci sono!"]];
var EMO=/^((?:\p{Extended_Pictographic}|\p{Emoji_Component}|‍|️)+)\s*/u;
function txt(el){if(!el)return "";var c=el.cloneNode(true);Array.prototype.forEach.call(c.querySelectorAll("button,.cq-say,svg,script,style,input"),function(x){x.remove()});return c.textContent.replace(/\s+/g," ").trim()}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function vis(el){return !!el&&!el.hidden&&el.offsetParent!==null}

/* adattatori per i tre tipi di scheda delle app */
function adapters(){
  var out=[];
  var f=document.getElementById("vform");
  var as=document.getElementById("cq-as"),asf=as?Array.prototype.slice.call(as.querySelectorAll("fieldset")):[];
  if(f){var d=document.getElementById("v-done"),sum=document.getElementById("v-sum");
    out.push({root:f,anchor:f,fs:Array.prototype.slice.call(f.querySelectorAll("fieldset")).concat(asf),hide:[f,d&&d.closest(".row"),asf.length?as:null],done:d,
      completed:function(){return !!sum&&!sum.hidden}})}
  Array.prototype.forEach.call(document.querySelectorAll(".vroom"),function(r){
    var d=r.querySelector("#vdone"),fs=r.querySelectorAll("fieldset");if(!fs.length)return;
    out.push({root:r,anchor:fs[0],fs:fs,hide:Array.prototype.slice.call(fs).concat([d&&d.closest(".row")]),done:d,
      completed:function(){return !!d&&d.disabled&&/compilat/i.test(d.textContent)}})});
  var se=document.getElementById("se-list");
  if(se){var p=se.parentNode,areas=Array.prototype.slice.call(p.querySelectorAll(".area")),sb=document.getElementById("se-sum"),row=sb&&sb.closest(".row"),outc=document.getElementById("se-out");
    out.push({root:se,anchor:se,fs:Array.prototype.slice.call(se.querySelectorAll("fieldset")).concat(asf),areas:areas,hide:[se,asf.length?as:null].concat(areas),tail:row,done:sb,
      completed:function(){return !!outc&&!outc.hidden}})}
  return out;
}
function readSteps(a){
  var steps=[];
  Array.prototype.forEach.call(a.fs,function(fs){
    var lg=fs.querySelector("legend"),q=txt(lg)||"";
    var opts=[];
    Array.prototype.forEach.call(fs.querySelectorAll("label,button"),function(el){
      if(el.closest(".cq-say")||el.classList.contains("cq-say")||(el.tagName==="BUTTON"&&lg&&lg.contains(el)))return;
      var inp=el.tagName==="LABEL"?(el.control||el.querySelector("input")||(el.htmlFor&&document.getElementById(el.htmlFor))):null;
      if(el.tagName==="LABEL"&&!inp)return;
      var val=inp?inp.value:(el.dataset.v||"");
      opts.push({el:el,inp:inp,lv:LVL[val]||0,t:txt(el),sel:function(){return inp?inp.checked:el.getAttribute("aria-pressed")==="true"}});
    });
    if(!opts.length)return;
    var lev=opts.every(function(o){return o.lv});
    if(lev)opts.sort(function(x,y){return x.lv-y.lv});
    var m=q.match(EMO),emo=m&&/\p{Extended_Pictographic}/u.test(m[1])?m[1]:"";
    steps.push({k:"c",part:fs.closest("#cq-as")?"Come mi sono comportato oggi?":"",q:emo?q.slice(m[0].length):q,emo:emo,opts:opts,lev:lev,ans:function(){return opts.some(function(o){return o.sel()})}});
  });
  (a.areas||[]).forEach(function(ar){var ta=ar.querySelector("textarea");if(!ta)return;
    steps.push({k:"t",q:txt(ar.querySelector("label")),emo:"✏️",ta:ta,ans:function(){return !!ta.value.trim()}})});
  return steps;
}

var W=new WeakMap(),busy=false;
function build(a){
  var w=W.get(a.root);
  if(!w){w={el:document.createElement("div"),idx:-1};w.el.className="vz";w.el.setAttribute("aria-live","polite");W.set(a.root,w)}
  if(w.el.parentNode!==a.anchor.parentNode||w.el.nextSibling!==a.anchor)a.anchor.parentNode.insertBefore(w.el,a.anchor);
  var steps=readSteps(a);
  if(!steps.length){a.hide.forEach(function(h){if(h)h.classList.remove("vz-hide")});w.el.hidden=true;return}
  w.el.hidden=false;
  a.hide.forEach(function(h){if(h)h.classList.add("vz-hide")});
  var done=a.completed();
  if(a.tail)a.tail.classList.toggle("vz-hide",!done);
  var n=steps.length;
  if(w.idx<0||w.idx>n){var f=-1;for(var i=0;i<n;i++)if(!steps[i].ans()){f=i;break}w.idx=f<0?n:f}
  w.steps=steps;w.a=a;
  draw(w);
}
function draw(w){
  var a=w.a,steps=w.steps,n=steps.length,i=w.idx,h="",done=a.completed();
  h+='<div class="vz-top"><span class="vz-n">'+(i<n?"Domanda "+(i+1)+" di "+n:(done?"Scheda completata":"Ultimo passo"))+'</span><div class="vz-dots">'+
    steps.map(function(s,j){return '<button type="button" class="vz-dot'+(s.ans()?" ok":"")+(j===i?" cur":"")+'" data-vzgo="'+j+'" aria-label="Domanda '+(j+1)+'">'+(j+1)+'</button>'}).join("")+
    '<button type="button" class="vz-dot'+(i===n?" cur":"")+(done?" ok":"")+'" data-vzgo="'+n+'" aria-label="Fine">⭐</button></div></div>';
  if(i<n){
    var s=steps[i];
    h+='<div class="vz-card">'+(s.part?'<p class="vz-part">'+esc(s.part)+'</p>':"")+(s.emo?'<div class="vz-emo" aria-hidden="true">'+s.emo+'</div>':"")+'<p class="vz-q">'+esc(s.q)+'</p><button type="button" class="vz-say" data-vzsay>🔊 Ascolta</button>';
    if(s.k==="c")h+='<div class="vz-opts'+(s.lev?"":" free")+'">'+s.opts.map(function(o,j){
      var lab=s.lev?'<span class="e" aria-hidden="true">'+LV[o.lv][0]+'</span><span>'+LV[o.lv][1]+'</span>':esc(o.t);
      return '<button type="button" class="vz-o'+(s.lev?" l"+o.lv:"")+'" data-vzo="'+j+'" aria-pressed="'+o.sel()+'">'+lab+'</button>'}).join("")+'</div>';
    else h+='<textarea class="vz-ta" data-vzta placeholder="Scrivi qui…">'+esc(s.ta.value)+'</textarea>';
    h+='</div><div class="vz-nav"><button type="button" class="vz-b" data-vzgo="'+(i-1)+'"'+(i===0?" disabled":"")+'>◀ Indietro</button>'+
      '<button type="button" class="vz-b go" data-vzgo="'+(i+1)+'"'+(s.k==="c"&&!s.ans()?" disabled":"")+'>Avanti ▶</button></div>';
  }else{
    var miss=steps.filter(function(s){return s.k==="c"&&!s.ans()}).length;
    var rec='<ul class="vz-rec">'+steps.map(function(s,j){var v="";
      if(s.k==="c"){var o=s.opts.filter(function(o){return o.sel()})[0];v=o?(s.lev?LV[o.lv][0]:"✔"):"❔"}else v=s.ans()?"✏️":"➖";
      return '<li><b aria-hidden="true">'+v+'</b><span>'+esc(s.q)+(s.k==="c"&&!s.lev?(function(){var o=s.opts.filter(function(o){return o.sel()})[0];return o?": <strong>"+esc(o.t)+"</strong>":""})():"")+'</span><button type="button" data-vzgo="'+j+'">Cambia</button></li>'}).join("")+'</ul>';
    h+='<div class="vz-card">'+(done?'<div class="vz-emo">🎉</div><p class="vz-q">Scheda completata! Grazie per aver riflettuto.</p>':
      '<div class="vz-emo">⭐</div><p class="vz-q">'+(miss?"Manca ancora "+(miss===1?"una risposta":miss+" risposte")+".":"Hai risposto a tutto!")+'</p>')+rec+
      (done?'':'<button type="button" class="vz-b go big" data-vzdone'+(miss?" disabled":"")+'>Ho finito ⭐</button>')+'<p class="vz-msg" data-vzmsg></p></div>'+
      '<div class="vz-nav"><button type="button" class="vz-b" data-vzgo="'+(n-1)+'">◀ Indietro</button></div>';
  }
  busy=true;w.el.innerHTML=h;busy=false;
}
document.addEventListener("click",function(e){
  var t=e.target.closest(".vz [data-vzgo],.vz [data-vzo],.vz [data-vzsay],.vz [data-vzdone]");if(!t)return;
  var box=t.closest(".vz"),w=null;adapters().forEach(function(a){var x=W.get(a.root);if(x&&x.el===box)w=x});if(!w)return;
  var steps=w.steps,s=steps[w.idx];
  if(t.hasAttribute("data-vzgo")){var g=+t.getAttribute("data-vzgo");if(g<0||g>steps.length)return;w.idx=g;draw(w);box.scrollIntoView({block:"start",behavior:"smooth"})}
  else if(t.hasAttribute("data-vzsay")){var C=window.Cuccioli;if(C&&C.speak)C.speak(s.q+". "+(s.k==="c"?s.opts.map(function(o){return s.lev?LV[o.lv][1]:o.t}).join(". "):""),t)}
  else if(t.hasAttribute("data-vzo")){
    var o=s.opts[+t.getAttribute("data-vzo")];if(!o.sel())o.el.click();
    if(!o.sel()&&o.inp){o.inp.checked=true;o.inp.dispatchEvent(new Event("change",{bubbles:true}))}
    var C2=window.Cuccioli;if(C2&&C2.tone)try{C2.tone([[660,.07],[880,.1]])}catch(_){}
    var at=w.idx;draw(w);
    setTimeout(function(){if(w.idx!==at)return;scan(true);var s2=w.steps[at];if(s2&&s2.ans()){w.idx=at+1;draw(w)}},550);
  }
  else if(t.hasAttribute("data-vzdone")){
    var d=w.a.done;if(!d)return;
    if(d.disabled){var m=box.querySelector("[data-vzmsg]");if(m)m.textContent="Rispondi a tutte le domande, poi tocca «Ho finito».";return}
    d.click();setTimeout(function(){scan(true)},120);
  }
});
document.addEventListener("input",function(e){
  var ta=e.target.closest&&e.target.closest(".vz [data-vzta]");if(!ta)return;
  var box=ta.closest(".vz");adapters().forEach(function(a){var w=W.get(a.root);if(w&&w.el===box){var s=w.steps[w.idx];s.ta.value=ta.value;s.ta.dispatchEvent(new Event("input",{bubbles:true}))}});
});
var tm=0;
function scan(force){adapters().forEach(function(a){
  var w=W.get(a.root);
  if(force&&w)w.sig="";
  var sig=Array.prototype.map.call(a.fs,function(f){return f.textContent+"|"+Array.prototype.map.call(f.querySelectorAll("input,button"),function(x){return x.checked||x.getAttribute("aria-pressed")}).join(",")}).join(";")+"#"+a.completed()+"#"+(a.done&&a.done.disabled);
  if(w&&w.sig===sig&&w.el.parentNode)return;
  build(a);w=W.get(a.root);if(w)w.sig=sig;
})}
new MutationObserver(function(){if(busy)return;clearTimeout(tm);tm=setTimeout(function(){scan()},80)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","aria-pressed","disabled"]});
window.addEventListener("hashchange",function(){adapters().forEach(function(a){var w=W.get(a.root);if(w)w.idx=-1});setTimeout(function(){scan(true)},120)});
document.addEventListener("change",function(e){if(e.target.closest&&e.target.closest("#vform,#se-list"))setTimeout(function(){scan()},30)});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){scan()});else scan();
})();
