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
