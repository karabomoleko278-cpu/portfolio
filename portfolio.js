const modal=$('dialog'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pad=n=>String(n).padStart(2,'0');
const colors=['#68ddd0','#bb9aff','#7caeff','#ffb574','#f18fcc','#89e396'];
const icons=[
 'M2 8l10-6 10 6H2zm3 4v6m7-6v6m7-6v6M2 22h20',
 'M3 19V12M9 19V8M15 19v-6M21 19V4M2 8l7-5 6 5 7-6',
 'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
 'M2 8h20v13H2zM8 8V4h8v4M2 12l10 3 10-3M12 14v3',
 'M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM9 12l2 2 4-5',
 'M4 19Q0 5 21 3q1 18-14 16M2 22l13-12'
];
const stories=[
 [['Loan origination portal','Borrowers can start a loan calculation, while underwriters can open their application queue.'],['Loan comparison','The revised estimate shows how changing the principal affects the monthly payment.'],['Underwriting queue','Reviewers can prioritise applications that need an exception or a closer look.'],['Debit order batches','Collections staff select a date, review the instalments in the batch and download the payment file.']],
 [['Hardware override','An operator checks the proposed device change and its risks before confirming an override.'],['Gateway overview','The dashboard groups devices and sensor trends for a single gateway.'],['Command stream','Alerts sit beside device controls so an operator can investigate a reading before responding.'],['Predictive monitoring','Trend charts put recent sensor activity in context for the team investigating an alert.']],
 [['Workspace access','Clients and service providers enter the marketplace through a shared sign-in screen.'],['Service catalogue','Clients filter technical services by category and compare available offers.'],['Order history','The client ledger ties bookings to payment and escrow records.'],['Provider earnings','The provider dashboard separates earnings from work that is still in progress.']],
 [['Account overview','The home screen puts available funds, recent activity and budget progress in one place.'],['Category budgets','Set a monthly limit for each category and see how much is left.'],['Accounts','Separate accounts keep balances organised for everyday spending.'],['Spending report','Compare spending against the monthly budget and identify the largest categories.']],
 [['Recycling dashboard','Residents track progress toward their next reward and check recent deposits.'],['Resident sign-in','The welcome screen offers a choice of sign-in methods and languages.'],['Collection map','Residents can find nearby depots and see which materials each location accepts.'],['Reward wallet','A redeemed reward produces a barcode for the resident to present at checkout.']]
];
projects.forEach(p=>{
 const i=gallery.findIndex(item=>item.id===p.id);
 if(i>=0)p.shots=p.shots.map(([src],j)=>[src,...stories[i][j]]);
});
let active=0, frame=0, playing=false, clock, overview=false;
const project=()=>projects[active];
const animate=(el,keyframes,duration=550)=>{
 if(!reduced.matches)el.animate(keyframes,{duration,easing:'cubic-bezier(.16,.68,.22,1)'});
};
projects.forEach((p,i)=>{
 const button=document.createElement('button');
 button.style.setProperty('--tone',colors[i]);
 button.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg><small>'+pad(i+1)+'</small><b>'+p.short+'</b><span>'+p.field+'</span>';
 button.onclick=()=>select(i);
 $('#rail').append(button);
});
function select(i){
 active=(i+projects.length)%projects.length;
 const p=project();
 document.documentElement.style.setProperty('--mint',colors[active]);
 $('#field').textContent='Project '+pad(active+1)+' / 06   ·   '+p.field;
 $('h1').innerHTML=p.title[0]+' <span>'+p.title[1]+'</span>';
 $('#summary').textContent=p.summary;
 $('#stack').innerHTML=p.stack.map(s=>'<span>'+s+'</span>').join('');
 [...$('#rail').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===active));
 const rail=$('#rail'),selected=rail.children[active];
 rail.scrollLeft=selected.offsetLeft-rail.offsetLeft-(rail.clientWidth-selected.clientWidth)/2;
 $('#dots').replaceChildren();
 $('#strip').replaceChildren();
 p.shots.forEach(([url,name],j)=>{
  const thumb=document.createElement('button');
  thumb.innerHTML='<img loading="lazy" alt="" src="'+url+'"><span>'+pad(j+1)+' '+name+'</span>';
  thumb.onclick=()=>show(j);
  $('#strip').append(thumb);
  const dot=document.createElement('button');
  dot.ariaLabel=name;
  dot.onclick=()=>show(j);
  $('#dots').append(dot);
 });
 show(0);
 [...$('.copy').children].forEach((el,k)=>animate(el,[{opacity:0,transform:'translateY(22px)',offset:k*.09},{opacity:1,transform:'none'}],700));
}
function show(i){
 const p=project(),n=p.shots.length;
 frame=(i+n)%n;
 const [url,name,description]=p.shots[frame];
 $('.deck').classList.toggle('cover',p.id==='tbbfx'&&!frame);
 $('#preview').src=url;
 $('#preview').alt=p.name+' — '+name;
 $('#current').textContent=pad(frame+1)+' / '+pad(n)+'   ·   '+name;
 for(const id of ['#dots','#strip']){
  [...$(id).children].forEach((el,j)=>el.setAttribute('aria-pressed',frame===j));
 }
 if(!modal.open){
  animate($('.deck'),[{opacity:.05,transform:'translateX(12%) rotateY(-38deg) rotateZ(7deg)'},{opacity:1}],750);
  return;
 }
 modal.classList.remove('zoomed');
 $('#large').src=url;
 $('#large').alt=name;
 $('#step').textContent='Scene '+pad(frame+1)+' / '+pad(n);
 $('#caption').textContent=name;
 $('#explain').textContent=description;
 $('#detail').hidden=!overview;
 const strip=$('#strip'),chosen=strip.children[frame];
 strip.scrollLeft=chosen.offsetLeft-(strip.clientWidth-chosen.offsetWidth)/2;
 animate($('#large'),[{clipPath:'inset(0 95% 0 0)',transform:'scale(1.06)'},{clipPath:'inset(0)',transform:'none'}],680);
 animate($('#explain'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}]);
 schedule();
}
let tourStart=0, touring=false;
const finale=$('#finale');
$('#constellation').innerHTML=icons.map((path,i)=>
 '<svg style="--tone:'+colors[i]+';--i:'+i+'" viewBox="0 0 24 24"><path d="'+path+'"/></svg>').join('');
function finishTour(){
 playing=false;
 touring=false;
 schedule();
 modal.classList.remove('zoomed');
 modal.classList.add('finished');
 finale.hidden=false;
 $('#title').textContent='Walkthrough complete';
 modal.scrollTop=0;
 $('#finale h3').focus({preventScroll:true});
}
function advance(){
 if(frame+1<project().shots.length)return show(frame+1);
 const next=(active+1)%projects.length;
 if(next===tourStart)return finishTour();
 select(next);
 setupTitle();
}
function resetFinale(){
 finale.hidden=true;
 modal.classList.remove('finished');
}
$('#replay').onclick=()=>{
 resetFinale();
 tourStart=0;
 playing=touring=true;
 overview=false;
 select(0);
 setupTitle();
 $('#play').focus({preventScroll:true});
};
$('#finale a').onclick=()=>modal.close();
function schedule(){
 clearTimeout(clock);
 $('#play').textContent=playing?'Ⅱ  Pause':'▶  Play';
 const bar=$('.timer div');
 bar.getAnimations().forEach(a=>a.cancel());
 if(!playing)return;
 if(!reduced.matches)bar.animate([{width:'0%'},{width:'100%'}],9500);
 clock=setTimeout(advance,9500);
}
function setupTitle(){
 const p=project();
 $('#title').textContent=p.name;
 $('#detail').innerHTML='<p>'+p.detail+'</p><b>'+p.stack.join(' · ')+'</b>'+
  (p.website?'<a href="'+p.website+'" target="_blank" rel="noopener">Open website ↗</a>':'')+
  (p.readme?'<a href="'+p.readme+'" target="_blank" rel="noopener">Read project README ↗</a><small>School GitHub access may be required.</small>':'');
}
function openTour(play,details=false){
 tourStart=active;
 touring=play;
 playing=play;
 overview=details;
 setupTitle();
 modal.showModal();
 show(play?0:frame);
 modal.scrollTop=0;
}
function move(delta){
 if(!finale.hidden)return;
 if(modal.open&&touring&&delta===1)return advance();
 if(modal.open)show(frame+delta);
 else select(active+delta);
}
$('#open').onclick=()=>openTour(true);
$('#details').onclick=()=>openTour(false,true);
$('.deck').onclick=()=>openTour(false);
$('#play').onclick=()=>{
 if(!touring){tourStart=active;touring=true}
 playing=!playing;
 overview=false;
 $('#detail').hidden=true;
 schedule();
};
$('#close').onclick=()=>modal.close();
modal.onclose=()=>{
 playing=touring=false;
 schedule();
 modal.classList.remove('zoomed');
 if(!finale.hidden){resetFinale();select(0)}
};
$('#zoom').onclick=()=>{
 playing=false;schedule();
 modal.classList.toggle('zoomed');
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&playing){playing=false;schedule()}
});
document.querySelectorAll('.prev,.next').forEach(b=>b.onclick=()=>{
 const direction=b.matches('.prev')?-1:1;
 if(b.closest('.visual'))show(frame+direction);
 else move(direction);
});
document.addEventListener('keydown',e=>{
 if(!finale.hidden||location.hash==="#cv")return;
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowRight')move(1);
 if(e.key==='ArrowLeft')move(-1);
 if(e.code==='Space'&&modal.open&&e.target===document.body){e.preventDefault();$('#play').click()}
});
for(const el of [$('.deck'),$('#zoom')]){
 let start;
 el.ontouchstart=e=>start=e.touches[0];
 el.ontouchend=e=>{
  if(modal.classList.contains('zoomed'))return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))){
   e.preventDefault();
   if(modal.open)move(dx<0?1:-1);
   else show(frame+(dx<0?1:-1));
  }
 };
}
select(0);

// Layered light paths drawn once per resize. CSS moves the field as a whole.
function drawSky(){
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight;
 const ratio=Math.min(devicePixelRatio,2);
 canvas.width=w*ratio;canvas.height=h*ratio;
 ctx.scale(ratio,ratio);
 let seed=33;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<1050;i++){
  const x=random()*w,y=random()*h,r=random()**5*1.5+.28;
  ctx.fillStyle='rgba(234,229,255,'+random()*.76+')';
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  if(i%59===0){ctx.fillRect(x-5,y-.35,10,.7);ctx.fillRect(x-.35,y-5,.7,10)}
 }
 ctx.globalCompositeOperation='lighter';
 const gradient=ctx.createLinearGradient(.2*w,.8*h,w,.25*h);
 ['#5326d1','#9b61ff','#ff9569','#8244fb','#5534ec'].forEach((c,i)=>gradient.addColorStop(i/4,c));
 ctx.strokeStyle=gradient;
 for(let i=0;i<280;i++){
  const t=(random()-.5),d=t*t*t;
  ctx.globalAlpha=i%45===0?.55:.017+random()*.048;
  ctx.lineWidth=i%45===0?1:random()*2+.3;
  ctx.beginPath();
  ctx.moveTo(-w*.05,h*(.75+t*.21));
  ctx.bezierCurveTo(w*.53,h*(.97+d),w*(.89+d),h*(.47+d*2),w*(1.04+t*.25),-h*.13);
  ctx.stroke();
 }
}
new ResizeObserver(drawSky).observe($('#work'));
$('.visual').onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 const box=e.currentTarget.getBoundingClientRect();
 $('.deck').style.setProperty('--turn',((e.clientX-box.left)/box.width-.5)*12+'deg');
};
$('.visual').onpointerleave=()=>$('.deck').style.removeProperty('--turn');
