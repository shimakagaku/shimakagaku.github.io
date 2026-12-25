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

/* 2. 塩水とたまご（水200mL、小さじ1=6g、たまごの密度1.08、塩水の密度は近似） */
var n=0,MAX=7;
function egg(){
  var g=n*6,w=g/(200+g),den=1+0.72*w,y,s;
  if(n===0){y=0;s="ただの{水|みず}。たまごはしずんでいるよ。"}
  else if(den<1.075){y=0;s=n===1?"{塩|しお}1ぱい。{海|うみ}の{水|みず}に{近|ちか}いこさ。まだしずんでいる。":"{塩|しお}"+n+"はい。まだしずんでいる。"}
  else if(den<1.08){y=-22;s="{塩|しお}"+n+"はい。あれ、ふわっとしてきた？"}
  else{y=-Math.min(128,112+(n-5)*8);s="{塩|しお}"+n+"はい。うかんだ！"+(n===MAX?" ここでおしまい。":"")}
  $("#egg").style.transform="translateY("+y+"px)";$("#eggSay").innerHTML=r(s);$("#salt").disabled=n>=MAX;
  var h="";for(var i=0;i<n*7;i++)h+='<circle cx="'+(102+(i*47)%116)+'" cy="'+(108+(i*71)%146)+'" r="2.2"/>';
  $("#tsubu").innerHTML=h;
}
$("#salt").addEventListener("click",function(){if(n<MAX)n++;egg()});
$("#eggReset").addEventListener("click",function(){n=0;egg()});
egg();

/* 3. 心ぞうのリズム */
var T=[],slot=0,res=[0,0],hs=all("[data-h]"),START="ドキンに{合|あ}わせて、ハートをおそう。";
function hsay(s){$("#hSay").innerHTML=r(s)}
hsay(START);
function pick(i){slot=i;T=[];hs.forEach(function(b,k){b.setAttribute("aria-pressed",k===i)})}
hs.forEach(function(b){b.addEventListener("click",function(){pick(+b.dataset.h);hsay(slot?"20{回|かい}ジャンプしたら、すぐにはかろう。":START)})});
$("#heart").addEventListener("click",function(){
  var t=performance.now();
  if(T.length&&t-T[T.length-1]>3000)T=[];
  T.push(t);
  if(T.length<10){hsay("あと "+(10-T.length)+"{回|かい}");return}
  var bpm=Math.round(9*60000/(T[9]-T[0]));T=[];
  if(bpm<40||bpm>220){hsay("うまくはかれなかったみたい。もう{一度|いちど}やってみよう。");return}
  res[slot]=bpm;hs[slot].querySelector("b").textContent=bpm;
  if(res[0]&&res[1]){var d=res[1]-res[0];hsay(d>0?"ジャンプのあとは、1{分|ぷん}で"+d+"{回|かい}ふえたね！":"あまり{変|か}わらなかったね。もう{一度|いちど}ためしてみる？")}
  else if(slot===0){pick(1);hsay("はかれたよ！ つぎは20{回|かい}ジャンプしてから。")}
  else{pick(0);hsay("はかれたよ！ {休|やす}んでから、じっとしてはかろう。")}
});

/* 4. クイズ（aは正解の番号） */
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
