const {chromium}=require("playwright-core"),assert=require("node:assert/strict"),{pathToFileURL}=require("node:url"),fs=require('fs');
const url=process.argv[2]||pathToFileURL('index.html').href;
fs.mkdirSync('checks/output',{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,args:["--allow-file-access-from-files"]});
 try{
 for(const width of [1366,390]){
  const height=width===390?844:800,mobile=width===390;
  const p=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:1});
  p.setDefaultTimeout(15000);
  const errors=[];
  p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  const res=await p.goto(url+'#caminho-volo',{waitUntil:'domcontentloaded'});
  if(url.startsWith('http'))assert((await res.text()).replaceAll('\r','')===fs.readFileSync('index.html','utf8').replaceAll('\r',''),'versão publicada');
  const dlg=p.locator('#map-dialog[open]'),pick=dlg.locator('.walk-pick');
  const click=loc=>mobile?loc.tap():loc.click();
  const view=name=>click(dlg.locator('[data-view='+name+']'));
  const photo=async id=>{await p.waitForTimeout(320);await p.screenshot({path:'checks/output/walk'+id+width+'.png'})};
  await dlg.waitFor();await dlg.locator('.map-status').waitFor({state:'hidden'});
  assert.equal(await pick.inputValue(),'1');await photo('volo');
  assert((await dlg.locator('.trail').getAttribute('d')).length>20);
  await click(dlg.locator('[data-dir="1"]'));assert.equal(await pick.inputValue(),'2');
  await click(dlg.locator('[data-dir="-1"]'));assert.equal(await pick.inputValue(),'1');
  await view('center');assert.equal(await pick.inputValue(),'');
  await view('close');
  const how=p.locator('#p-a1-25 .walk-open');
  await click(how);assert.equal(await pick.inputValue(),'1');
  await view('close');
  assert(await p.locator('.walk-open').count()>10);
  console.log('Atalhos',await p.locator('.walk-open').count());
  await p.goto(url+'#caminho-praia');await dlg.waitFor();await dlg.locator('.map-status').waitFor({state:'hidden'});
  await photo('shore');await view('minus');await view('eye');assert(!await dlg.locator('.vin').isVisible());
  await pick.selectOption('1');assert(await dlg.locator('.vin').isVisible());await view('close');
  const shore=p.locator('[data-key="ato-1:1"]');
  await shore.evaluate(el=>el.scrollIntoView({block:'center'}));
  await shore.locator('.walk-pick').selectOption('0');await photo('inline');
  await click(shore.locator('[data-view=expand]'));await pick.selectOption('2');await view('close');
  assert.equal(await shore.locator('.walk-pick').inputValue(),'0');
  const count=await p.evaluate(async()=>{
   let tested=0;
   for(const fig of document.querySelectorAll('.vw')){
    if(fig.scrollWidth>fig.clientWidth+1)throw Error('Overflow '+fig.dataset.key);
    const picker=fig.querySelector('.walk-pick'),svg=fig.querySelector('.route');
    if(!picker){if(svg.querySelector('.trail').getAttribute('d'))throw Error('Caminho sem dados');continue}
    const bar=fig.querySelector('.walk-bar');if(bar.scrollWidth>bar.clientWidth+1)throw Error('Barra '+fig.dataset.key);
    for(const option of Array.from(picker.options).slice(1)){
     picker.value=option.value;picker.dispatchEvent(new Event('change'));
     await new Promise(r=>requestAnimationFrame(r));
     const path=svg.querySelector('.trail'),d=path.getAttribute('d'),box=path.getBBox();
     if(!d||/NaN|Infinity/.test(d)||!path.getTotalLength())throw Error(option.textContent);
     if(box.x<0||box.y<0||box.x+box.width>svg.clientWidth+1||box.y+box.height>svg.clientHeight+1)throw Error('Fora: '+option.textContent);
     tested++
    }
   }
   return tested
  });
  assert.equal(count,50);assert.deepEqual(errors,[]);console.log(width,count,'trechos, troca, zoom, tela cheia e enquadramento OK');await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
