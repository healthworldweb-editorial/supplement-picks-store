'use strict';
const catalog=JSON.parse(document.getElementById('catalog').textContent);
const search=document.getElementById('q'), results=document.getElementById('sr'), grid=document.getElementById('sg'), empty=document.getElementById('none'), page=document.getElementById('pg');
const sidebar=document.querySelector('.side');
if(sidebar && matchMedia('(min-width: 821px)').matches) sidebar.open=true;
function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
search.addEventListener('input',()=>{
  const term=search.value.toLowerCase().trim();
  if(!term){results.style.display='none'; page.style.display=''; grid.replaceChildren();return;}
  page.style.display='none'; results.style.display='flex';
  const matched=catalog.filter(item=>term.split(/\s+/).every(word=>item.t.includes(word)));
  empty.style.display=matched.length?'none':'block';
  grid.replaceChildren(...matched.map(item=>{
    const card=node('article','card'), photo=node('a','ci'), info=node('a','cn'), button=node('a','btn','View at seller');
    photo.href=item.p; photo.setAttribute('aria-label',item.n+' details'); photo.innerHTML=item.media;
    info.href=item.p; info.append(node('div','n',item.n),node('div','c',item.s),node('div','d',item.d));
    button.setAttribute('href',item.l); button.target='_blank';button.rel='sponsored nofollow noopener';
    card.append(photo,info,button);return card;
  }));
});
