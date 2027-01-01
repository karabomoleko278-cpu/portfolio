const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
const page=await browser.newPage({reducedMotion:'reduce'});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>errors.push(r.url()));
fs.mkdirSync('test-results',{recursive:true});
await page.goto(process.argv.slice(2).find(arg=>arg.startsWith('http'))||pathToFileURL(process.cwd()+'/index.html').href);
await page.evaluate(()=>document.fonts.ready);
await page.click('nav a[href="#cv"]');
await page.waitForSelector('#profile');
assert.match(await page.innerText('#profile'),/Gubis Security Services/);
assert.doesNotMatch(await page.innerText('#profile'),/distinction|obtained mark|student result/i);
for(const width of [320,390,1120]){
 await page.setViewportSize({width,height:840});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
}
await page.evaluate(()=>document.fonts.ready);
if(process.argv.includes('--pdf')){
 const pdf=await page.pdf({path:'Karabo-Moleko-CV.pdf',preferCSSPageSize:true,printBackground:true});
 assert.equal(pdf.toString('latin1').match(/\/Type \/Page\b/g).length,1);
}
await page.click('.cv-tools a[href="#about"]');
await page.click('footer a[href="#work"]');
for(const [width,height] of [[1440,900],[390,844],[320,700],[820,900]]){
 await page.setViewportSize({width,height});
 await page.waitForTimeout(180);
 await page.screenshot({path:'test-results/site'+width+'.jpg'});
 for(let i=0;i<6;i++){
  await page.locator('#preview').evaluate(img=>img.decode());

  assert.equal(await page.locator('#rail [aria-pressed=true] small').innerText(),'0'+(i+1));
  assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth&&document.querySelector('h1').scrollWidth<=document.querySelector('h1').clientWidth+4),'Overflow '+width+' '+i);
  if(width===1440||width===390){
   await page.click('#open');
   await page.click('#play');
   const count=i===1?8:4;
   assert.equal(await page.locator('#strip button').count(),count);
   const expected=[
    ['nexis-01-portal.png','nexis-02-amortization-schedule.png','nexis-03-underwriting-rules.png','nexis-04-debit-batches.png'],
    ['stream.png','order-flow.jpg','ssvi-surface.jpg','macro-map.jpg','risk-covariance.jpg','execution-logs.jpg','backtest-matrix.jpg','limits.jpg']
   ];
   if(i<2){
    assert.equal(await page.locator('#title').textContent(),['Nexis Capital Core','TBBFX Intelligence'][i]);
    assert.deepEqual(await page.locator('#strip img').evaluateAll(imgs=>imgs.map(img=>img.src.split('/').pop())),expected[i]);
   }
   for(let j=0;j<count;j++){
    await page.locator('#large').evaluate(img=>img.decode());
    if(!i&&j===3)await page.screenshot({path:'test-results/player'+width+'.jpg'});
    assert((await page.locator('#step').textContent()).includes(String(j+1).padStart(2,'0')));
    if(j<count-1)await page.keyboard.press('ArrowRight');
   }
   await page.click('#zoom');
   await page.keyboard.press('Escape');
  }
  await page.click('.sectionTitle .next');
 }
}
assert.equal(await page.locator('.contacts a').last().getAttribute('href'),'https://github.com/ST10335129');
await page.clock.install();
await page.click('#open');
for(let i=0;i<6;i++){
 await page.locator('#strip button').last().click();
 await page.clock.fastForward(9600);
}
await page.waitForSelector('#finale');
await page.clock.fastForward(30000);
await page.keyboard.press('ArrowRight');
assert(await page.isVisible('#finale'));
for(const width of [390,1200]){
 await page.setViewportSize({width,height:780});
 await page.screenshot({path:'test-results/end'+width+'.png'});
}
await page.click('#replay');
assert.equal(await page.innerText('#title'),'Nexis Capital Core');
assert.equal(await page.innerText('#step'),'SCENE 01 / 04');
await page.keyboard.press('Escape');
assert.deepEqual(errors,[]);
console.log('Portfolio checks passed');
}finally{await browser.close()}
})()
