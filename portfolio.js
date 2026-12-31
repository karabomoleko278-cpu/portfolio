const $ = selector => document.querySelector(selector);
const projects = [
  {
    name:'TBBFX Intelligence', short:'TBBFX', title:['TBBFX','Intelligence'],
    field:'Quantitative trading', stack:['JavaScript','Node.js','Azure Functions','SignalR'],
    summary:'A quantitative research terminal for tracking market activity, mapping global events and testing trading strategies against historical data.',
    detail:'The macro map connects events to markets. The backtest matrix compares returns, drawdowns and trade counts across strategy variants. The terminal uses Lightweight Charts for market data and a .NET SignalR service for streaming updates. Both screenshots were captured offline.',
    shots:[['assets/screenshots/tbbfx/macro-map.jpg','Macro map'],['assets/screenshots/tbbfx/backtest-matrix.jpg','Backtest matrix']]
  },
  {
    ...gallery[0], short:'Nexis', title:['Nexis','Capital Core'], field:'Digital lending',
    stack:['TypeScript','Next.js','Firestore','Firebase Auth'],
    summary:'A lending platform where borrowers can estimate monthly payments and lenders can review applications against underwriting rules.',
    detail:'A repayment schedule separates principal and interest for each period. Reviewers can follow an application from the underwriting queue to the loan ledger.'
  },
  {
    ...gallery[1], short:'Smart-X', title:['Smart-X','IoT Mesh'], field:'Connected devices',
    stack:['C#','.NET 10','Blazor','Docker'],
    summary:'A monitoring dashboard that helps operators trace device connections, investigate unusual sensor readings and prioritise alerts.',
    detail:'The system checks device relationships for loops before accepting a change. Statistical checks flag unusual readings so operators can investigate the affected device.'
  },
  {
    ...gallery[2], short:'HustleHub', title:['HustleHub','Platform'], field:'Services marketplace',
    stack:['Node.js','Express','MongoDB','JWT'],
    summary:'A marketplace that connects clients with service providers and tracks bookings from the first request through payment.',
    detail:'The API checks who can act on a booking and which changes are valid at each stage. A transaction history records how funds move through escrow.'
  },
  {
    ...gallery[3], short:'VaultQuest', title:['VaultQuest','Engine'], field:'Personal finance', mobile:true,
    stack:['C#','.NET MAUI','SQLite','MVVM'],
    summary:'A mobile budgeting app that turns everyday transactions into a forecast of how long the user’s balance will last.',
    detail:'The app records spending locally and updates account balances when transactions change. Forecast reports show how the current spending pace affects the budget.'
  },
  {
    ...gallery[4], short:'EcoLoop SA', title:['EcoLoop','SA'], field:'Recycling rewards', mobile:true,
    stack:['Kotlin','Jetpack Compose','Room','Retrofit'],
    summary:'An Android app that lets residents record recycling drop-offs and earn vouchers, even when connectivity is unreliable.',
    detail:'Location checks verify that users are near a collection depot. Room queues offline records until they can sync, and signed vouchers let users redeem rewards.'
  }
];
const modal = $('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const count = n => String(n+1).padStart(2,'0');
let current = 0, shot = 0;
projects.forEach((project,index)=>{
  const button = document.createElement('button');
  button.textContent = project.short;
  button.onclick = ()=>select(index);
  $('#rail').append(button);
});
function select(index){
  current = (index+projects.length)%projects.length;
  const p = projects[current];
  $('#field').textContent = p.field;
  $('h1').innerHTML = p.title[0]+' <span>'+p.title[1]+'</span>';
  $('#summary').textContent = p.summary;
  $('#stack').innerHTML = p.stack.map(item=>'<span>'+item+'</span>').join('');
  $('.counter b').textContent = count(current);
  [...$('#rail').children].forEach((button,i)=>button.setAttribute('aria-pressed',i===current));
  $('.visual').classList.toggle('phone',!!p.mobile);
  $('#preview').src = p.shots[0][0];
  $('#preview').alt = p.name+' — '+p.shots[0][1];
  if(!reduced.matches){
    $('.visual').animate([{opacity:0,transform:'perspective(900px) translateX(8%) rotateY(28deg)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});
    $('.copy').animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],400);
  }
}
function showShot(index){
  const p = projects[current];
  shot = (index+p.shots.length)%p.shots.length;
  const [src,label] = p.shots[shot];
  $('#large').src = src;
  $('#large').alt = label;
  $('#caption').textContent = count(shot)+' / '+count(p.shots.length-1)+' · '+label;
}
function openGallery(details){
  const p = projects[current];
  $('#title').textContent = p.name;
  $('#detail').hidden = !details;
  $('#detail').innerHTML = '<p>'+p.detail+'</p><p>'+p.stack.join(' · ')+(p.link?' · <a target="_blank" rel="noopener" href="'+p.link+'">'+(p.id==='nexis'?'Live site':'Repository')+' ↗</a>':'')+'</p>';
  showShot(0);
  modal.showModal();
  modal.scrollTop=0;
}
$('#open').onclick = ()=>openGallery(true);
$('#screens').onclick = $('.device').onclick = ()=>openGallery(false);
$('#close').onclick = ()=>modal.close();
modal.onclick = e=>{if(e.target===modal) {
  const box=modal.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close();
}};
function change(delta){
  if(modal.open) showShot(shot+delta);
  else select(current+delta);
}
document.querySelectorAll('.prev,.next').forEach(b=>b.onclick=()=>change(b.matches('.prev')?-1:1));
document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.key==='ArrowRight')change(1);
  if(event.key==='ArrowLeft')change(-1);
});
for(const el of [$('.visual'),$('#large')]){
  let start;
  el.ontouchstart=e=>start=e.touches[0];
  el.ontouchend=e=>{
    const end=e.changedTouches[0],dx=end.clientX-start.clientX;
    if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))){
      e.preventDefault();
      change(dx<0?1:-1);
    }
  };
}
select(0);

// Project a mesh across the scene, fading the lines behind the text.
function landscape(){
  const canvas=$('canvas'), ctx=canvas.getContext('2d');
  const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(devicePixelRatio,2);
  canvas.width=w*scale; canvas.height=h*scale;
  ctx.scale(scale,scale);
  const mobile=w<=760;
  function point(x,z){
    const y=.67+.17*z+.09*Math.sin(x*8-2*z)+.04*Math.sin(x*14+z*3)
      -.31*Math.exp(-Math.pow((x-1.04+z*.12)/.18,2))*(1-z);
    return [x*w,(mobile ? .35+.58*y:y)*h];
  }
  const fade=ctx.createLinearGradient(0,0,w,0);
  ['#4bffd33a','#4bffd309','#4bffd324','#4bffd36b'].forEach((c,i)=>fade.addColorStop([0,.2,.46,1][i],c));
  ctx.strokeStyle=fade;
  for(let j=0;j<=65;j++){
    ctx.beginPath();
    for(let i=0;i<=300;i++)ctx.lineTo(...point(i/300,j/65));
    ctx.globalAlpha=.95-j/80;
    ctx.stroke();
  }
  ctx.globalAlpha=.23;
  for(let i=-20;i<150;i++){
    ctx.beginPath();
    for(let j=0;j<=65;j++)ctx.lineTo(...point(i/140+(i/140-.65)*j/200,j/65));
    ctx.stroke();
  }
  ctx.globalAlpha=.4;ctx.fillStyle='#93ffdc';
  for(let i=1;i<125;i++)ctx.fillRect((i*373.65)%w,(i*713.2)%h,i%3===0?1.5:1,1);
}
new ResizeObserver(landscape).observe($('#work'));

const cv=$('#cv');
cv.innerHTML='<h2>Karabo Moleko</h2><b>Software Engineer · Johannesburg, South Africa</b><p><a href="https://karabomoleko278-cpu.github.io/portfolio/">karabomoleko278-cpu.github.io/portfolio/</a> · <a href="https://github.com/karabomoleko278-cpu">github.com/karabomoleko278-cpu</a></p><hr><p>'+$('#about p').textContent+'</p><h3>Education · Emeris Sandton</h3>'+
  [...document.querySelectorAll('#education h3')].map(el=>'<p><b>'+el.textContent+'</b> — '+el.nextElementSibling.textContent+'</p>').join('')+
  '<hr><h3>Selected projects</h3>'+projects.map(p=>'<section><h3>'+(p.link?'<a href="'+p.link+'">'+p.name+'</a>':p.name)+'</h3><p>'+p.summary+'</p><p><strong>'+p.stack.join(' · ')+'</strong></p></section>').join('');
$('#copyCV').onclick=async e=>{
  const button=e.currentTarget;
  try{
    await navigator.clipboard.writeText([...cv.children].map(el=>el.matches('section')?[...el.children].map(child=>child.textContent).join('\n'):el.textContent).join('\n'));
    button.textContent='CV copied';
  }catch{button.textContent='Copy unavailable'}
  setTimeout(()=>button.textContent='Copy CV',2500);
};
