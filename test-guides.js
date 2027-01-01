const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const site=process.argv[2]||pathToFileURL(process.cwd()+'/index.html').href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const page=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await page.goto(site);
  const links=await page.locator('.cv-guide').evaluateAll(as=>as.map(a=>a.href));
  assert.equal(links.length,5);
  const guide=await browser.newPage({reducedMotion:'reduce'});
  guide.on('pageerror',e=>errors.push(e.message));
  guide.on('request',r=>{if(r.url()!=='about:blank'&&new URL(r.url()).origin!==new URL(site).origin)errors.push(r.url())});
  guide.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  for(const [i,id] of ['nexis','smartx','hustlehub','vaultquest','ecoloop'].entries()){
   await page.locator('#rail button').nth(i?i+1:0).click();
   const href=await page.getAttribute('#guideLink','href');
   assert.equal(href,'guide.html#'+id);
   assert(links[i].endsWith(href));
   await guide.goto('about:blank');
   await guide.goto(new URL(href,site).href);
   assert.equal(await guide.getAttribute('nav [aria-current]','href'),'#'+id);
   assert.equal(await guide.locator('li').count(),3);
   assert.equal(await guide.locator('article').count(),2);
   for(const width of [320,390,1280]){
    await guide.setViewportSize({width,height:800});
    await guide.evaluate(()=>document.fonts.ready);
    assert(await guide.evaluate(()=>document.body.scrollWidth<=innerWidth),id+width);
    if(i===0&&width!==320)await guide.screenshot({path:'test-results/guide'+width+'.jpg',fullPage:true});
   }
   for(let j=0;j<4;j++){
    await guide.locator('.shot img').evaluate(el=>el.decode());
    await guide.click('figcaption button:last-child');
   }
   await guide.click('.shot');
   assert(await guide.isVisible('dialog'));
   await guide.keyboard.press('Escape');
   console.log(id,'guide passed');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
