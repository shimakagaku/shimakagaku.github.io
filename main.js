(function(){
"use strict";
var $=function(s){return document.querySelector(s)}, all=function(s){return [].slice.call(document.querySelectorAll(s))};
// {漢字|かんじ} をふりがなつきのHTMLにする
function r(s){return s.replace(/\{([^|}]+)\|([^}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>")}

/* ふりがなの切りかえ */
var fb=$(".furi");
function furi(on){document.body.classList.toggle("nofuri",!on);fb.setAttribute("aria-pressed",on);try{localStorage.setItem("furi",on?"1":"0")}catch(e){}}
var f0="1";try{f0=localStorage.getItem("furi")||"1"}catch(e){}
furi(f0==="1");
fb.addEventListener("click",function(){furi(document.body.classList.contains("nofuri"))});
if(!$("#iro"))return;

/* 1. 色が変わる水 */
var COL=["#dc3560","#d4558f","#ab5fae","#7b5bb5","#4d6fc0","#2f8fb0","#2f9f86"],
 SAY=["まっかっか！ とてもすっぱい{水|みず}になったよ。","ピンクになった！ すっぱさがふえているよ。","{少|すこ}し{赤|あか}むらさきになった。","むらさき{色|いろ}の{水|みず}だよ。{何|なに}を{入|い}れてみる？","{青|あお}っぽくなってきた。","{青|あお}になった！ アルカリ{性|せい}だよ。","{青緑|あおみどり}になった！ もう{片方|かたほう}を{入|い}れるともどるかな？"],lv=3;
$("#scale").innerHTML=COL.map(function(c){return '<i style="background:'+c+'"></i>'}).join("");
function iro(){$("#liq").setAttribute("fill",COL[lv]);$("#liqTop").setAttribute("fill",COL[lv]);$("#iroSay").innerHTML=r(SAY[lv]);all("#scale i").forEach(function(e,i){e.classList.toggle("on",i===lv)})}
all("[data-d]").forEach(function(b){b.addEventListener("click",function(){
  var d=+b.dataset.d,p=$("#drop");
  if(!d){lv=3;iro();return}
  lv=Math.max(0,Math.min(6,lv+d));
  p.firstElementChild.setAttribute("fill",d<0?"#f2b632":"#b9cdd4");
  p.classList.remove("go");p.getBoundingClientRect();p.classList.add("go");
  setTimeout(iro,450);
})});
iro();

/* 2. クイズ（aは正解の番号） */
var Q=[
 {q:"サンゴは、つぎのうちどのなかま？",c:["{植物|しょくぶつ}","{動物|どうぶつ}","{石|いし}"],a:1,e:"サンゴは、クラゲやイソギンチャクに{近|ちか}い{動物|どうぶつ}です。「ポリプ」という{小|ちい}さな{体|からだ}がたくさん{集|あつ}まってくらしています。"},
 {q:"{海|うみ}の{水|みず}1リットルに、{塩|しお}はどのくらい？",c:["{約|やく}3グラム","{約|やく}35グラム","{約|やく}350グラム"],a:1,e:"{約|やく}35グラム。{小|こ}さじ6ぱいくらいです。{海|うみ}の{場所|ばしょ}によって、{少|すこ}しちがいます。"},
 {q:"くすりは、ふつう{何|なに}でのむ？",c:["{水|みず}か、ぬるま{湯|ゆ}","ジュース","{牛乳|ぎゅうにゅう}"],a:0,e:"ジュースや{牛乳|ぎゅうにゅう}だと、ききめや{味|あじ}が{変|か}わるくすりがあります。くすりは、かならずおうちの{人|ひと}といっしょにのもうね。"}
],qi=0,pt=0;
function quiz(){
  var o=Q[qi],A=$("#qa");$("#qq").innerHTML=r(o.q);$("#qf").innerHTML="";A.innerHTML="";
  o.c.forEach(function(c,i){var b=document.createElement("button");b.type="button";b.innerHTML=r(c);A.appendChild(b);
    b.addEventListener("click",function(){
      var ok=i===o.a;if(ok)pt++;
      [].forEach.call(A.children,function(x,k){x.disabled=true;if(k===o.a)x.className="ok"});if(!ok)b.className="ng";
      $("#qf").innerHTML="<p><strong>"+(ok?"せいかい！":"おしい！")+"</strong> "+r(o.e)+'</p><p style="margin-top:10px"><button class="btn" type="button" id="qn">'+r(qi<Q.length-1?"つぎの{問題|もんだい}":"けっかを{見|み}る")+"</button></p>";
      $("#qn").addEventListener("click",function(){qi++;qi<Q.length?quiz():end()});
    })});
}
function end(){$("#qq").innerHTML=r(Q.length+"{問中|もんちゅう} "+pt+"{問|もん} せいかい！");$("#qa").innerHTML="";$("#qf").innerHTML='<button class="btn" type="button" id="qr">もう'+r("{一度|いちど}")+'</button>';$("#qr").addEventListener("click",function(){qi=pt=0;quiz()})}
quiz();
})();

/* インスタ：ぬちぐすいデータラボの insta.json の投稿をならべる。動画は押したときだけ読みこむ */
(function(){
"use strict";
var list=document.getElementById("instaList"),BASE="https://nuchigusui-datalab.github.io/";
if(!list||!window.fetch)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function abs(u){try{var x=new URL(u,BASE);return x.protocol==="https:"?x.href:""}catch(e){return ""}}
var box=el("dialog","insta-box"),video=el("video"),cap=el("p"),name=el("b"),link=el("a","","インスタでみる"),x=el("button","insta-close","×");
video.controls=true;video.playsInline=true;link.target="_blank";link.rel="noopener";x.type="button";x.setAttribute("aria-label","とじる");
cap.append(name,link);box.append(video,cap,x);document.body.append(box);
box.addEventListener("click",function(e){if(e.target===box||e.target===x)box.close()});
box.addEventListener("close",function(){video.pause();video.removeAttribute("src");video.load()});
fetch(BASE+"insta.json",{cache:"no-cache"}).then(function(a){if(!a.ok)throw 0;return a.json()}).then(function(d){
  (d.posts||[]).forEach(function(q){
    var o=typeof q==="string"?{url:q}:(q||{}),m=String(o.url).match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]+)/);
    if(!m)return;
    var url="https://www.instagram.com/p/"+m[1]+"/",v=o.video&&abs(o.video),t=o.title||"インスタの とうこう";
    var it=el(v?"button":"a","insta-item"),pic=el("span","insta-pic"+(v?" insta-play":""));
    if(o.thumb){var im=el("img");im.loading="lazy";im.alt="";im.width=640;im.height=480;im.src=abs(o.thumb);pic.append(im)}
    it.append(pic,el("b","",t));
    if(v){it.type="button";it.addEventListener("click",function(){video.src=v;video.setAttribute("aria-label",t);name.textContent=t;link.href=url;box.showModal();video.play().catch(function(){})})}
    else{it.href=url;it.target="_blank";it.rel="noopener"}
    list.append(it);
  });
  if(!list.children.length)list.hidden=true;
}).catch(function(){list.hidden=true});
})();
