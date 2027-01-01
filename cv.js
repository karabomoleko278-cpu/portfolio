const profile=document.querySelector('#profile');
const profileText=()=>[...profile.querySelectorAll('h2,h3,h4,p,.contacts,dt,dd')]
 .map(el=>el.textContent.trim()).join('\n');
document.querySelectorAll('[data-copy]').forEach(button=>{
 button.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(profileText());
   button.textContent='CV copied';
  }catch{button.textContent='Copy unavailable'}
  setTimeout(()=>button.textContent='Copy CV',2500);
 };
});
