/* 遊ばれた回数を数えるしくみ（GoatCounter）
   ↓ '' の中に、GoatCounterのコードを書いてください。https://shimakagaku.goatcounter.com の先頭の部分です。
   空のままなら、何も送りません。 */
window.GOAT_CODE='shimakagaku';

(()=>{
  const code=String(window.GOAT_CODE).trim();
  if(!/^[a-z0-9-]+$/i.test(code)){window.GOAT_CODE='';return}
  if(location.protocol!=='https:')return;            // 公開サイトの上だけで数える
  const wait=[],send=n=>window.goatcounter.count({path:'eto-'+n,title:'えとクイズ '+n,event:true});
  window.goat=n=>window.goatcounter?.count?send(n):wait.length<50&&wait.push(n);
  const s=document.createElement('script');
  s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://'+code+'.goatcounter.com/count';
  s.onload=()=>wait.splice(0).forEach(send);
  document.head.append(s);
  const ref=(new URLSearchParams(location.search).get('ref')||'').toLowerCase();
  if(/^[a-z0-9-]{1,20}$/.test(ref))window.goat('from-'+ref);   // ?ref=video など、入口べつ
})();
