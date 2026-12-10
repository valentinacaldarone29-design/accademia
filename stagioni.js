/* Sfondo della home che cambia con stagioni e feste.
   Anteprima di un tema: index.html?tema=natale (autunno, inverno, primavera, estate, halloween, natale, capodanno, befana, carnevale, pasqua, valentino, papa, mamma) */
(function(){
"use strict";
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da)}
function day(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function add(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function between(t,a,b){return t>=a&&t<=b}

var T={
  autunno:  {n:"Autunno all'Accademia",e:"🍂",fx:["🍂","🍁","🍂","🌰","🍄","🍁"],dir:"down",bg:["#6B3A1E","#3A2418","#1E140F"],sky:"#F2A65A"},
  inverno:  {n:"Inverno all'Accademia",e:"❄️",fx:["❄️","❄️","❅","❆","⛄"],dir:"down",bg:["#2F5C8F","#1A2F52","#0E1A33"],sky:"#BFE3FF"},
  primavera:{n:"Primavera all'Accademia",e:"🌸",fx:["🌸","🌼","🦋","🌷","🍃","🐝"],dir:"down",bg:["#3E7F5A","#2A4A5E","#1B2440"],sky:"#FFC7DD"},
  estate:   {n:"Estate all'Accademia",e:"☀️",fx:["🫧","🐚","⭐","🫧","🍉","🌊"],dir:"up",bg:["#2D8FB0","#1D5476","#122C4A"],sky:"#FFE07A"},
  halloween:{n:"Happy Halloween!",e:"🎃",fx:["🎃","🦇","👻","🦇","🕸️","🍬"],dir:"down",bg:["#5A2A7A","#2A1238","#120818"],sky:"#FF8A1F"},
  natale:   {n:"Buon Natale!",e:"🎄",fx:["❄️","❅","⭐","🎁","❄️","🔔"],dir:"down",bg:["#7A1F2B","#163B2A","#0B1A14"],sky:"#FFD76A",lights:1},
  capodanno:{n:"Buon anno nuovo!",e:"🎆",fx:["✨","🎉","❄️","🎊","✨"],dir:"down",bg:["#3A2C7A","#1A1846","#0B0B24"],sky:"#FFD76A",lights:1},
  befana:   {n:"Arriva la Befana!",e:"🧹",fx:["🍬","⭐","❄️","🍭","🧦"],dir:"down",bg:["#3A2C6A","#1E1B40","#0E0D22"],sky:"#F5DE8C"},
  carnevale:{n:"Buon Carnevale!",e:"🎭",fx:["🎊","🎉","🎭","🎈","🟡","🔴","🔵"],dir:"down",bg:["#7A2C8F","#2E2A7A","#151436"],sky:"#FF7AC8",confetti:1},
  pasqua:   {n:"Buona Pasqua!",e:"🐣",fx:["🥚","🐣","🌷","🐰","🌼","🥚"],dir:"down",bg:["#4F8A6A","#3B4F7A","#1F2648"],sky:"#FFE9A8"},
  valentino:{n:"San Valentino: l'amicizia!",e:"💌",fx:["💗","💌","💕","❤️","💖"],dir:"up",bg:["#8A2F5A","#3A1E4A","#1A0F28"],sky:"#FFB3CF"},
  papa:     {n:"Auguri a tutti i papà!",e:"👔",fx:["💙","⭐","👔","🎁","💙"],dir:"up",bg:["#2F5C8F","#22305A","#121A36"],sky:"#BFE3FF"},
  mamma:    {n:"Auguri a tutte le mamme!",e:"💐",fx:["🌹","💐","💗","🌷","💖"],dir:"up",bg:["#8A3F6A","#3E2A5A","#1C1430"],sky:"#FFC7DD"}
};

/* sfondo del riquadro di benvenuto e messaggio, tema per tema */
var WEL={"autunno": {"hb": ["#B8612A", "#4A2A1A"], "t": "Benvenuto nell'Accademia d'autunno!", "p": "Cadono le foglie e cresce la magia."}, "inverno": {"hb": ["#3F7CC0", "#1A2F52"], "t": "Brrr, che freddo all'Accademia!", "p": "Fuori fa freddo, ma qui dentro la magia ti scalda."}, "primavera": {"hb": ["#4FA36F", "#2A4A6E"], "t": "È primavera all'Accademia!", "p": "Tutto fiorisce, anche i tuoi talenti."}, "estate": {"hb": ["#2FA3C8", "#1D5476"], "t": "Che sole all'Accademia!", "p": "Il sole splende sui tuoi talenti."}, "halloween": {"hb": ["#7A3A9A", "#2A1238"], "t": "Dolcetto o scherzetto?", "p": "Zucche e pipistrelli sono arrivati all'Accademia."}, "natale": {"hb": ["#1E6B47", "#0B2E1E"], "t": "Buon Natale, piccoli maghi!", "p": "L'Accademia si è vestita a festa: ti aspettano il calendario delle feste e tante sorprese."}, "capodanno": {"hb": ["#4A3AA0", "#0B0B30"], "t": "Buon anno nuovo!", "p": "Un anno nuovo pieno di magia e di talenti da scoprire."}, "befana": {"hb": ["#4A3A8A", "#1E1B40"], "t": "È arrivata la Befana!", "p": "Speriamo che nella tua calza ci siano tanti dolci e niente carbone."}, "carnevale": {"hb": ["#A03AB8", "#2E2A7A"], "t": "Buon Carnevale!", "p": "Coriandoli e maschere: a Carnevale ogni scherzo vale!"}, "pasqua": {"hb": ["#5FA37E", "#4A5F9A"], "t": "Buona Pasqua!", "p": "Uova, pulcini e fiori colorati: è festa all'Accademia."}, "valentino": {"hb": ["#C2457A", "#4A1E5A"], "t": "Buon San Valentino!", "p": "Oggi festeggiamo l'amicizia: regala un sorriso a un compagno."}, "papa": {"hb": ["#3F7CC0", "#22305A"], "t": "Auguri a tutti i papà!", "p": "Oggi è la festa del papà: prepariamo una sorpresa speciale."}, "mamma": {"hb": ["#C25A8A", "#3E2A5A"], "t": "Auguri a tutte le mamme!", "p": "Oggi è la festa della mamma: un abbraccio grande grande."}};
var SNOW={natale:1,inverno:1,capodanno:1,befana:1};

function pick(now){
  var t=day(now),y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate(),E=easter(y);
  var D=function(mm,dd){return new Date(y,mm-1,dd)};
  // feste
  if(between(t,D(10,24),D(11,2)))return "halloween";
  if(between(t,D(12,8),D(12,30)))return "natale";
  if(m===12&&d===31||m===1&&d<=4)return "capodanno";
  if(m===1&&d<=6)return "befana";
  if(between(t,add(E,-52),add(E,-47)))return "carnevale";
  if(between(t,add(E,-7),add(E,1)))return "pasqua";
  if(m===2&&d>=12&&d<=14)return "valentino";
  if(m===3&&d>=17&&d<=19)return "papa";
  var ms=new Date(y,4,1);ms.setDate(1+((7-ms.getDay())%7)+7);// seconda domenica di maggio
  if(between(t,add(ms,-3),ms))return "mamma";
  // stagioni
  if(between(t,D(3,21),D(6,20)))return "primavera";
  if(between(t,D(6,21),D(9,20)))return "estate";
  if(between(t,D(9,21),D(12,20)))return "autunno";
  return "inverno";
}

var q=(location.search.match(/[?&]tema=([a-z]+)/)||[])[1];
var k=(q&&T[q])?q:pick(new Date()),th=T[k];
function lt(h,f){h=h.replace("#","");var c=[0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16);return Math.round(v+(255-v)*f)});return "#"+c.map(function(v){return ("0"+v.toString(16)).slice(-2)}).join("")}
/* sfondo della pagina chiaro, tema per tema */
var LB={"autunno": ["#F6CFA6", "#F3E2CC", "#FBF2E6"], "inverno": ["#C9DEF5", "#DDEAF8", "#F1F6FC"], "primavera": ["#F8D3E3", "#D8EEDD", "#F3FAF4"], "estate": ["#BFE7F5", "#DDF2F9", "#FFF8DC"], "halloween": ["#E3CCF0", "#F5DCC4", "#FBF1E8"], "natale": ["#E0464E","#B5202B","#8E1520"], "capodanno": ["#D8D2F3", "#E6E3F8", "#F6F4FD"], "befana": ["#DCD4F0", "#EAE5F6", "#FBF6E8"], "carnevale": ["#F1CDEB", "#D9D6F5", "#FFF6D8"], "pasqua": ["#D6EDDD", "#E2E6F7", "#FFF7DA"], "valentino": ["#F7CBDC", "#EED9F1", "#FCF1F5"], "papa": ["#C9DEF5", "#DCE4F5", "#F2F6FC"], "mamma": ["#F6CDE0", "#E8DBF1", "#FCF1F6"]};
var DARK={natale:1};
var PB=LB[k]||[lt(th.bg[0],.6),lt(th.bg[1],.7),lt(th.bg[2],.8)];
document.documentElement.classList.add("th-"+k);

var css=
"html.th-"+k+" body{background:radial-gradient(ellipse 85% 55% at 50% -10%,"+PB[0]+" 0%,rgba(0,0,0,0) 72%),radial-gradient(ellipse 60% 40% at 100% 100%,"+PB[1]+" 0%,rgba(0,0,0,0) 70%),linear-gradient("+PB[1]+","+PB[2]+")!important;background-attachment:scroll!important}"+
"html.th-"+k+"{background:"+PB[2]+"!important}"+
"html.th-"+k+" .top h1{filter:drop-shadow(0 2px 2px rgba(0,0,0,.45)) drop-shadow(0 0 8px rgba(0,0,0,.25))}"+
(DARK[k]?"html.th-"+k+" .top .eyebrow{color:#FFE9B0}":"html.th-"+k+" .top .eyebrow{color:#4B2E8F;text-shadow:none}"+
"html.th-"+k+" .hello b,html.th-"+k+" .tbar b,html.th-"+k+" .back{color:#4B2E8F!important;text-shadow:none!important}")+
"html.th-"+k+" body::before,html.th-"+k+" body::after{display:none}"+
"#sfx i{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.25)}"+
".wrap{position:relative;z-index:1}"+
"#sfx{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;contain:strict}"+
"#sfx i{position:absolute;top:-8vh;font-style:normal;line-height:1;opacity:.85;will-change:transform;animation:sfx-fall linear infinite}"+
"#sfx.up i{top:auto;bottom:-8vh;animation-name:sfx-rise}"+
"#sfx i.cf{width:9px;height:14px;border-radius:2px;opacity:.9}"+
"@keyframes sfx-fall{0%{transform:translate(0,0) rotate(0)}25%{transform:translate(28px,30vh) rotate(90deg)}50%{transform:translate(-18px,58vh) rotate(180deg)}75%{transform:translate(22px,86vh) rotate(270deg)}100%{transform:translate(0,116vh) rotate(360deg)}}"+
"@keyframes sfx-rise{0%{transform:translate(0,0) scale(.9)}50%{transform:translate(-24px,-58vh) scale(1.05)}100%{transform:translate(12px,-116vh) scale(.9)}}"+
".sgreet{display:inline-flex;align-items:center;gap:6px;margin:6px 0 0;padding:4px 12px;border-radius:99px;font:700 14px/1.2 var(--font-body,sans-serif);letter-spacing:.02em;color:#1B1430;background:"+th.sky+";box-shadow:0 0 14px "+th.sky+"88}"+
".slights{position:fixed;left:0;right:0;top:0;height:26px;pointer-events:none;z-index:0;display:flex;justify-content:space-around}"+
".slights b{width:12px;height:16px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;margin-top:8px;box-shadow:0 0 6px currentColor;will-change:opacity;animation:sl-blink 1.6s ease-in-out infinite alternate}"+
".slights:before{content:'';position:absolute;left:0;right:0;top:6px;height:2px;background:#2B3A2B}"+
"@keyframes sl-blink{from{opacity:.35}to{opacity:1}}"+
"@media (prefers-reduced-motion:reduce){#sfx i{animation:none!important;top:auto}#sfx i{bottom:auto}.slights b{animation:none}}";
var wl=WEL[k]||{};
if(wl.hb)css+="html.th-"+k+" .hero{background:radial-gradient(circle at 88% 18%,rgba(255,230,150,.35),rgba(255,230,150,0) 38%),radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 70%,#fff,transparent),radial-gradient(1.2px 1.2px at 75% 40%,#fff,transparent),linear-gradient(135deg,"+wl.hb[0]+" 0%,"+wl.hb[1]+" 100%)!important}";
if(wl.hb)css+="html.th-"+k+" .welcome .wtxt h2,html.th-"+k+" .welcome .wtxt p{text-shadow:0 1px 2px rgba(0,0,0,.55),0 2px 10px rgba(0,0,0,.45)!important}";
if(SNOW[k])css+="html.th-"+k+" .welcome::before{content:'';position:absolute;left:-6%;right:-6%;bottom:-22px;height:60px;background:linear-gradient(#FFFFFF,#DCE8F7);border-radius:50% 50% 0 0/100% 100% 0 0;z-index:1;opacity:.95;pointer-events:none}";
var st=document.createElement("style");st.id="stagioni";st.textContent=css;document.head.appendChild(st);

function build(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fx=document.createElement("div");fx.id="sfx";fx.setAttribute("aria-hidden","true");if(th.dir==="up")fx.className="up";
  var n=Math.max(8,Math.min(14,Math.round(innerWidth/90))),h="",cols=["#FF5A5A","#FFD23F","#3BCEAC","#5A8BFF","#FF7AC8","#9B5DE5"];
  for(var i=0;i<n;i++){
    var left=(i*97+13)%100+(Math.random()*4-2),sz=18+Math.round(Math.random()*18),dur=14+Math.random()*14,del=-Math.random()*dur;
    var pos=reduce?"top:"+Math.round(Math.random()*90)+"vh;":"";
    if(th.confetti&&i%2){h+='<i class="cf" style="left:'+left+'%;background:'+cols[i%cols.length]+';animation-duration:'+(dur*.7).toFixed(1)+'s;animation-delay:'+del.toFixed(1)+'s;'+pos+'"></i>';continue}
    h+='<i style="left:'+left+'%;font-size:'+sz+'px;animation-duration:'+dur.toFixed(1)+'s;animation-delay:'+del.toFixed(1)+'s;'+pos+'">'+th.fx[i%th.fx.length]+'</i>';
  }
  fx.innerHTML=h;document.body.insertBefore(fx,document.body.firstChild);
  if(th.lights){var L=document.createElement("div");L.className="slights";L.setAttribute("aria-hidden","true");var lc=DARK[k]?["#FFFFFF","#FFD23F","#3BCE6C","#4DA3FF"]:["#FF4D4D","#FFD23F","#3BCE6C","#4DA3FF"],lh="";for(var j=0;j<Math.min(16,Math.round(innerWidth/80));j++)lh+='<b style="color:'+lc[j%4]+';background:'+lc[j%4]+';animation-delay:'+(j%4*.4)+'s"></b>';L.innerHTML=lh;document.body.insertBefore(L,fx)}
  var eb=document.querySelector(".top .brand .eyebrow");
  if(eb){var g=document.createElement("div");g.className="sgreet";g.innerHTML='<span aria-hidden="true">'+th.e+'</span>'+th.n;eb.parentNode.appendChild(g)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
window.Stagioni={tema:k,temi:Object.keys(T),scegli:pick,benvenuto:WEL[k]||null};
})();
