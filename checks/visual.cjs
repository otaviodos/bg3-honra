const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
require('fs').mkdirSync('checks/output',{recursive:true});
(async()=>{
 const browser=await chromium.launch();
 try{
 for(const width of [320,390,768,1366,1920]){
  const mobile=width<800;
  const page=await browser.newPage({viewport:{width,height:mobile?844:960},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
  const errors=[];
  page.setDefaultTimeout(3500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  const shot=async name=>{
   await page.waitForTimeout(190);
   await page.screenshot({path:'checks/output/'+name+width+'.png'});
   const over=await page.evaluate(()=>[...document.querySelectorAll('html,body,.tools,.hero,.step-how,dialog[open],.member-picker,.current-kit,#tip')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.className||e.tagName,e.scrollWidth-e.clientWidth]));
   assert.deepEqual(over,[],name+width+' '+JSON.stringify(over));
  };
  await page.goto(pathToFileURL('index.html').href);
  const click=async selector=>mobile?page.locator(selector).first().tap():page.locator(selector).first().click();
  console.log(width,await page.evaluate(()=>[Math.round(performance.now()),document.querySelectorAll('.step-how li').length,document.querySelectorAll('.tt.extra').length]));
  assert.equal(await page.locator('.step-how li').count(),254);
  await shot('guia');
  if(width===1366){
   const keys=Object.keys(require('../atlas/fontes.json'));
   const failed=await page.evaluate(async keys=>(await Promise.all(keys.map(async key=>{
    const img=new Image();
    img.src='atlas/'+key+'.webp';
    try{await img.decode();return null}catch{return key}
   }))).filter(Boolean),keys);
   assert.deepEqual(failed,[]);
  }
  await click('#guide-open');await shot('regras');await click('#guide button');
  await page.selectOption('#player-level','4');
  await page.reload();
  assert.equal(await page.inputValue('#player-level'),'4');
  await page.evaluate(()=>openStep('s1-1'));
  const target='#p-s1-1 [data-tip=eldritch-rune]';
  await click(target);
  await page.waitForSelector('#tip:not([hidden])');
  await shot('detalhe');
  await click('#tip .close');
  await page.evaluate(()=>openBuild('ga','sh',4));
  await shot('ficha');
  const talent='#build-dialog [data-level="4"] [data-tip="conjurador"]';
  if(mobile)await click(talent);
  else await page.locator(talent).hover();
  await page.waitForSelector('#tip:not([hidden])');
  assert.match(await page.innerText('#tip'),/War Caster/);
  assert.match(await page.innerText("#tip"),/Shadowheart · Nível 4/);
  await shot('talento');
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('#build-dialog').isVisible());
  await page.evaluate(()=>openBuild('ga','sh'));
  await shot('grupo');
  await page.evaluate(()=>document.querySelector('#build-dialog').close());
  await page.evaluate(()=>openStep('a1-2'));
  const sword='#p-a1-2 .loot [data-tip="everburn"]';
  await click(sword);
  await page.waitForSelector('#tip:not([hidden])');
  assert.match(await page.innerText('#tip'),/Everburn Blade/);
  await shot('arma');
  await click('#tip .close');
  await click('#eqfab');await shot('equipamento');
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
