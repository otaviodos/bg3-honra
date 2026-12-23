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
  assert.equal(await page.locator('.step-how li').count(),329);
  await shot('guia');
  if(mobile){
   await click('#nav-search');
   await page.waitForSelector('#side input');
   await click('#dismiss');
   await click('#nav-team');
   await page.waitForSelector('#build-dialog[open]');
   await page.keyboard.press('Escape');
  }
  assert.equal(await page.locator('.map-log').count(),23);
  assert.equal(await page.locator('#facets polygon').count(),20);
  await click('#go-guide');
  await click('#hide');
  await page.reload();
  assert.ok(await page.isChecked('#hide'));
  assert.ok(await page.locator('body').evaluate(b=>b.classList.contains('hide')));
  await page.evaluate(()=>{
   const boxes=[...document.querySelectorAll('.st>input[data-k]')];
   const saved=Object.fromEntries(boxes.slice(0,Math.floor(boxes.length/2)).map(b=>[b.dataset.k,true]));
   localStorage.setItem('bg3-honra-checklist',JSON.stringify(saved));
  });
  await page.reload();
  await page.evaluate(()=>scrollTo(0,0));
  await shot('dado');
  assert.equal(await page.innerText('#pct'),'50%');
  assert.equal(await page.locator('#facets stop:first-child[offset="1"]').count(),10);
  await page.evaluate(()=>openStep('s1-1'));
  assert.ok(await page.isChecked('#hide'));
  await page.evaluate(()=>localStorage.removeItem('bg3-honra-checklist'));
  await page.reload();
  for(const id of ['ato-1','ato-2','ato-3']){
   await page.locator('#'+id).evaluate(el=>el.scrollIntoView());
   await shot(id);
   assert.equal(await page.getAttribute('body','data-region'),id);
  }
  await page.evaluate(()=>openStep('a1-31'));
  await page.locator('#p-a1-31').evaluate(el=>el.scrollIntoView());
  await shot('torre');
  if(mobile)await click('#nav-map');
  else await click('#p-a1-31 [data-locate]');
  const map=page.locator('#map-dialog[open]');
  await map.waitFor();
  await map.locator('.map-status').waitFor({state:'hidden',timeout:12000});
  await click('#map-dialog .map-log summary');
  await shot('destinos');
  const vendor=map.locator('.destinations button').filter({hasText:'Botas de Tempestade Estrondosa'}).first();
  await vendor.click();
  await map.locator('.poi-card:not([hidden])').waitFor();
  await shot('vendedor');
  await click('#map-dialog [data-quest="stormy"]');
  await page.waitForSelector('#quest[open]');
  await click('#quest button');
  await click('#map-dialog [data-view=close]');
  await click('#hide');
  await page.reload();
  assert.equal(await page.isChecked('#hide'),false);

  assert.equal(await page.locator('.loot [data-quest]').count(),55);
  await page.evaluate(()=>openStep('a1-30'));
  await click('.loot [data-quest="stormy"]');
  await page.waitForSelector('#quest[open]');
  await page.locator('#quest .route-detail').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
  const instructions=await page.innerText('#quest');
  assert.match(instructions,/Blurg[\s\S]*Esporos de Timmask[\s\S]*Beba a poção[\s\S]*Compre as Botas de Tempestade Estrondosa/);
  await shot('omeluum');
  await page.locator('#quest').evaluate(el=>el.scrollTop=el.scrollHeight);
  await shot('compra');
  if(width===390||width===1366){
   for(const label of ['Blurg','Estufa','Omeluum']){
    await page.locator('#quest [data-quest-map]').filter({hasText:label}).click();
    await map.locator('.poi-card:not([hidden])').waitFor();
    assert.ok((await map.innerText('.poi-card')).includes(label));
    if(label==='Blurg')assert.doesNotMatch(await map.innerText('.poi-card'),/Passo Genial/);
    await shot('mapa-'+label);
    await click('#map-dialog [data-view=close]');
    assert.ok(await page.isVisible('#quest[open]'));
   }
  }
  await click('#quest button');
  assert.equal(await page.isChecked('#c-i1-14'),false);
  if(width===390){
   await page.evaluate(()=>{
    for(const button of document.querySelectorAll('.loot [data-quest]')){
     button.click();
     const dialog=document.getElementById('quest');
     if(!dialog.open||!dialog.querySelector('.recovery summary')||!dialog.querySelector('li')||/undefined|\{[is]:/.test(dialog.textContent))throw Error(button.dataset.quest);
     const targets=[...dialog.querySelectorAll('[data-quest-map]')].map(b=>b.dataset.questMap);
     const itemPin=button.closest('.item-tools').querySelector('[data-place]').dataset.place;
     if(!targets.includes(itemPin)||targets.some(id=>!document.querySelector('.vw option[value="'+id+'"]')))throw Error(button.dataset.quest+' sem destino');
     dialog.close();
    }
   });
  }
  await page.reload();
  if(width===1366){
   const keys=Object.keys(require('../atlas/fontes.json'));
   const failed=await page.evaluate(async keys=>(await Promise.all(keys.map(async key=>{
    const img=new Image();
    img.src='atlas/'+key+'.webp';
    try{await img.decode();return null}catch{return key}
   }))).filter(Boolean),keys);
   assert.deepEqual(failed,[]);
  }
  if(mobile)await click('#nav-search');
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
  await page.locator(sword).evaluate(b=>b.scrollIntoView({block:"center"}));
  await page.waitForTimeout(150);
  await click(sword);
  await page.waitForSelector('#tip:not([hidden])');
  assert.match(await page.innerText('#tip'),/Everburn Blade/);
  await shot('arma');
  await click('#tip [data-quest]');
  await page.waitForSelector('#quest[open]');
  assert.match(await page.innerText('#quest'),/Zhalk/);
  await click('#quest button');
  await click('#eqfab');await shot('equipamento');
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
