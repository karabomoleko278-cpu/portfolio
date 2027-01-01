const study=$('#study');
const lightbox=$('dialog');
lightbox.onclick=()=>lightbox.close();
function renderGuide(){
 const ids=Object.keys(guides);
 const id=ids.includes(location.hash.slice(1))?location.hash.slice(1):ids[0];
 const g=guides[id],p=projects.find(item=>item.id===id);
 const next=ids[(ids.indexOf(id)+1)%ids.length];
 document.title=g.title+' · Project documentation · Karabo Moleko';
 document.body.style.setProperty('--mint',['#68ddd0','#7caeff','#ffb574','#f18fcc','#89e396'][ids.indexOf(id)]);
 study.innerHTML=`
 <nav aria-label="Project documentation">${ids.map(key=>`<a href="#${key}" ${id===key?'aria-current="page"':''}>${projects.find(x=>x.id===key).short}</a>`).join('')}</nav>
 <div class="lead">
 <div><div class="label">${p.field}</div><h1>${g.title}</h1><p>${g.intro}</p>
 <div id="stack">${p.stack.map(t=>`<span>${t}</span>`).join('')}</div>${p.website?`<a class="outline" href="${p.website}" target="_blank" rel="noopener">Open website ↗</a>`:''}</div>
 <figure><button class="shot" aria-label="Enlarge screenshot"><img></button>
 <figcaption><button aria-label="Previous screenshot">←</button><strong></strong><button aria-label="Next screenshot">→</button></figcaption>
 <p id="note" aria-live="polite"></p></figure></div>
 <p class="role">${g.role}</p>
 <section><div class="label">Workflow</div><h2>${g.question}</h2>
 <ol>${g.steps.map(([title,text],i)=>`<li><span>0${i+1}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></section>
 <section><div class="label">Engineering decisions</div>
 <div class="decisions">${g.design.map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
 <div class="example"><b>In practice</b><p>${g.example}</p></div></section>`;
 let frame=0;
 function show(i){
  frame=(i+p.shots.length)%p.shots.length;
  const [src,label,caption]=p.shots[frame];
  $('.shot img').src=src;
  $('.shot img').alt=g.title+' — '+label;
  $('figcaption strong').textContent=(frame+1)+' / '+p.shots.length+'  ·  '+label;
  $('#note').textContent=caption;
 }
 $('figcaption button:first-child').onclick=()=>show(frame-1);
 $('figcaption button:last-child').onclick=()=>show(frame+1);
 $('.shot').onclick=()=>{
  $('dialog img').src=$('.shot img').src;
  $('dialog img').alt=$('.shot img').alt;
  lightbox.showModal();
 };
 show(0);
 $('#nextGuide').href='#'+next;
 $('#nextGuide').textContent='Next · '+guides[next].title+' →';
 if(lightbox.open)lightbox.close();
 window.scrollTo({top:0,behavior:'instant'});
}
window.onhashchange=renderGuide;
renderGuide();

$('#top').onclick=()=>window.scrollTo(0,0);
