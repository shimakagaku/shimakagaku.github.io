/* 遊ばれた回数を数えるしくみ（GoatCounter）。ほかのアプリとは別に「hakase-」で始まる名前で数えます。
   数えるのをやめるときは、下の 'shimakagaku' を '' にしてください。 */
(()=>{
  const code='shimakagaku';
  if(!code||location.protocol!=='https:')return;
  const wait=[],send=n=>window.goatcounter.count({path:'hakase-'+n,title:'めざせ！こうぼ はかせ '+n,event:true});
  window.goat=n=>window.goatcounter?.count?send(n):wait.length<50&&wait.push(n);
  const s=document.createElement('script');
  s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://'+code+'.goatcounter.com/count';
  s.onload=()=>wait.splice(0).forEach(send);
  document.head.append(s);
  const ref=(new URLSearchParams(location.search).get('ref')||'').toLowerCase();
  if(/^[a-z0-9-]{1,20}$/.test(ref))window.goat('from-'+ref);
})();
