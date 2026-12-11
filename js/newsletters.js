/* Renders newsletter cards from data/newsletters.json (managed in admin.html).
   <div id="nl-grid" data-mode="replace|prepend" data-empty="message"> */
(function(){
 const grid=document.getElementById('nl-grid');if(!grid)return;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const safe=u=>/^(https?:\/\/|\/|\.\/|\.\.\/|data:image\/)/i.test(u||'')?u:'';
 const fmt=d=>{const x=new Date(d+'T00:00:00');return isNaN(x)?'':x.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};
 fetch('data/newsletters.json?t='+Date.now()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
  const items=(d.newsletters||[]).filter(n=>n.published).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  if(!items.length){
   if(grid.dataset.mode==='replace')grid.innerHTML='<div class="nl-empty">'+esc(grid.dataset.empty||'No newsletters yet.')+'</div>';
   return;
  }
  const html=items.map(n=>{
   const img=safe(n.image)||'assets/img/ins-feat.svg';
   return `<article class="card"><img src="${esc(img)}" alt="" loading="lazy"><div>${n.date?`<span class="nl-date">${esc(fmt(n.date))}</span>`:''}<h3>${esc(n.title)}</h3>${n.summary?`<p>${esc(n.summary)}</p>`:''}<a class="l" href="newsletters/${esc(n.slug)}.html">Read the newsletter</a></div></article>`;
  }).join('');
  if(grid.dataset.mode==='replace')grid.innerHTML=html;else grid.insertAdjacentHTML('afterbegin',html);
 }).catch(()=>{if(grid.dataset.mode==='replace')grid.innerHTML='<div class="nl-empty">Newsletters could not be loaded. Please try again shortly.</div>'});
})();
