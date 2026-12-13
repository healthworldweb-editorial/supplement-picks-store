'use strict';
/*hwwclick*/
const showcaseAffiliateUrls = new Set(JSON.parse(document.getElementById('catalog').textContent).map(p=>p.l));
function countShowcaseClick(event){
  const link=event.target.closest?.('a[rel~="sponsored"]');
  if(!link || !showcaseAffiliateUrls.has(link.getAttribute('href'))) return;
  if(event.type==='auxclick' && event.button!==1) return;
  window.goatcounter?.count?.({path:'showcase/out/'+link.hostname,title:(link.textContent||'').trim().slice(0,60),event:true});
}
document.addEventListener('click',countShowcaseClick,true);
document.addEventListener('auxclick',countShowcaseClick,true);
