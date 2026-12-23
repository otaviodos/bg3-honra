const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
const url=process.argv[2]||pathToFileURL('index.html').href;
fs.mkdirSync('checks/output',{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,args:['--allow-file-access-from-files']});
 const errors=[];
 try {
 for(const mobile of [false,true]){
  const width=mobile?390:1366,height=mobile?844:930;
  const p=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
  p.setDefaultTimeout(11000);
  p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url())});
  const click=el=>mobile?el.tap():el.click();
  const photo=async name=>{await p.waitForTimeout(330);await p.screenshot({path:'checks/output/'+name+(mobile?'-cel':'-desk')+'.png'})};
  const res=await p.goto(url+'#shadowheart-4',{waitUntil:'domcontentloaded'});
  if(url.startsWith('http'))assert.equal((await res.text()).replaceAll('\r','')===fs.readFileSync('index.html','utf8').replaceAll('\r',''),true,'Atualização no ar');
  const d=p.locator('#build-dialog[open]'),eq=p.locator('#eqd[open]'),kit=eq.locator('.current-kit');
  const lvl=n=>d.locator('[data-level="'+n+'"]');
  const full=async el=>assert.deepEqual(await el.evaluate(root=>[root,...root.querySelectorAll('.current-kit,.slot,.doll,.build-choice,.feat,.patron-row,.tt,.worn-item,.claim,.gear-where')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>[x.className,x.scrollWidth-x.clientWidth,x.innerText.slice(0,27)])),[]);
  await d.waitFor();await photo('sh4');
  const feat=lvl(4).locator('.feat');
  const fbox=await feat.boundingBox();assert(fbox.y>56&&fbox.y+fbox.height<height);
  assert((await feat.innerText()).includes('Conjurador de Guerra'));
  assert((await lvl(4).innerText()).includes("7/7"));
  for(const stage of ['ga','ka']){
   await click(d.locator('[data-phase='+stage+']'));
   for(const k of [stage,'sh','lz','vc']){
    await click(d.locator('[data-member-key='+k+']'));
    assert.equal(await d.locator('.build-levels li').count(),12);
    const levels=await d.locator('.build-levels li:has(.feat)').evaluateAll(es=>es.map(e=>Number(e.dataset.level)));
    assert.deepEqual(levels,k==='vc'?[6,10]:k==='lz'?[4,6,8]:[4,8,12]);
    if(k==='sh')assert((await feat.innerText()).includes('Conjurador de Guerra'));
    if(k==='ka'||k==='lz')assert((await feat.innerText()).includes('Maestria Superior em Armas'));
    if(k==='vc'){
     for(const name of ['Lâmina da Danação','Toque Necrótico','Raio Místico','Danação'])assert((await lvl(2).innerText()).includes(name));
     for(const name of ['Explosão Agonizante','Explosão Repulsora','Repreensão Diabólica','Substituir Magia'])assert((await lvl(3).innerText()).includes(name));
    }
    await full(d);
   }
  }
  await p.goto(url+'#bruxo-1');await photo('bruxo');await d.locator('.patron-row .picked img').evaluate(i=>i.decode());
  await click(d.locator('header button'));
  await p.goto(url,{waitUntil:'domcontentloaded'});
  'use strict';const html=fs.readFileSync('index.html','utf8');
  const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
  let ticks={};
  const {itinerary,gearAt,initialBuilds,PARTY,SP,prepAt}=eval('(()=>{'+part('const IT={','const esc=s')+part('const greatWeaponFeat=','const PARTYWHY=')+part('const ACTS=[','const SLOTS=')+part('const initialBuilds=','const lateBuilds=')+part('const prepSteps=','const spellChips=')+'const switchStep="a1-16";'+part('const itinerary=','const startingKit=')+';return {itinerary,gearAt,initialBuilds,PARTY,SP,prepAt}})()');
  const check=(()=>{
   const orig=ticks, issues=[];
   try{
    ticks={};const found=new Set();
    for(const {step} of itinerary){ticks[step.id]=true;for(const [k] of step.items||[])ticks[k]=true}
    for(const {step} of itinerary){
     for(const [,key] of step.items||[])found.add(key);
     const {gear,group,loose}=gearAt(step.id);
     const all=group.flatMap(k=>Object.values(gear[k]).flat()).concat(loose);
     if(all.length!==found.size||new Set(all).size!==found.size||all.some(x=>!found.has(x)))issues.push([step.id,all]);
     if((gear.sh.ring||[]).length>2)issues.push('rings');
     if(step.id==='a1-40'&&gear.sh.boots!=='stormy')issues.push('transfer1');
     if(step.id==='a3-4'&&gear.sh.helm!=='fistbreaker')issues.push('transfer2');
     if(step.id==='a1-41'&&gear.ka.gloves==='bracers')issues.push('bracers');
    }
    const missing=[];
    for(const key of ['ga','sh']){
     const member=(key==='sh'?PARTY:initialBuilds).find(p=>p.k===key);
     const known=new Set();
     for(const [n,t,s] of member.lv){
      for(const m of s.matchAll(/\{s:(\w+)\}/g))known.add(m[1]);
      for(const k of prepAt(key,n).list)if(!SP[k]||key==='ga'&&!known.has(k))missing.push([n,k]);
     }
    }
    return [itinerary.length,found.size,issues,missing];
   }finally{ticks=orig}
  })();
  assert.deepEqual(check,[82,55,[],[]]);
  await click(p.locator('#eqfab'));await eq.waitFor();
  assert.equal(await eq.getAttribute('data-step'),'s1-1');
  assert.equal(await kit.locator('[data-tip]').count(),0);
  await click(eq.locator('#eqx'));
  for(const r of itinerary.slice(0,11))ticks[r.step.id]=true;ticks['i1-1']=true;
  await p.evaluate(t=>localStorage.setItem('bg3-honra-checklist',JSON.stringify(t)),ticks);await p.reload({waitUntil:'domcontentloaded'});
  await click(p.locator('#eqfab'));assert.equal(await eq.getAttribute('data-step'),'a1-11');
  assert.equal(await kit.locator('[data-tip=everburn]').count(),1);
  assert.equal(await kit.locator('[data-wearer=ga]').count(),1);
  assert.equal(await kit.locator('[data-wearer=ka]').count(),0);
  const claimed=eq.locator('.gear-here input').first();
  await click(claimed);assert.equal(await kit.locator('[data-tip=safeguard]').count(),1);
  await click(claimed);assert.equal(await kit.locator('[data-tip=safeguard]').count(),0);
  await click(claimed);await full(eq);await photo('kit');
  await click(eq.locator('#eqx'));await p.reload({waitUntil:'domcontentloaded'});await click(p.locator('#eqfab'));
  assert.equal(await kit.locator('[data-tip=safeguard]').count(),1);
  await eq.locator('#gear-step').selectOption("a1-1");assert.equal(await kit.locator('[data-tip]').count(),0);
  await click(eq.locator('[data-return-gear]'));assert.equal(await kit.locator('[data-tip=safeguard]').count(),1);
  await eq.locator('#gear-step').selectOption("a1-17");assert.equal(await kit.locator('[data-wearer=ka]').count(),1);
  await click(eq.locator('#eqx'));
  for(const r of itinerary){ticks[r.step.id]=true;for(const [k] of r.step.items||[])ticks[k]=true}
  await p.evaluate(t=>localStorage.setItem('bg3-honra-checklist',JSON.stringify(t)),ticks);await p.reload({waitUntil:'domcontentloaded'});
  await click(p.locator('#eqfab'));await full(eq);await photo('kit-full');
  if(mobile){await p.setViewportSize({width:320,height});await full(eq)}
  await click(eq.locator('#eqx'));
  await click(p.locator('#go-guide'));
  await click(p.locator('#p-a1-11 > details > summary'));await click(p.locator('#p-a1-11 [data-gear-step]'));
  assert.equal(await eq.getAttribute('data-step'),'a1-11');
  assert.equal(await kit.locator('[data-tip=unseen]').count(),0);await full(eq);
  await click(eq.locator('#eqx'));
  await p.goto(url+'#volo');
  const vol=p.locator('#p-a1-25 .step-how');await vol.waitFor();
  assert.match(await vol.innerText(),/Gribbo/);
  assert.equal(await p.locator('.step-how').count(),82);
  assert(await p.locator('.step-how').evaluateAll(steps=>steps.every(ol=>ol.children.length>=2&&!/(?:^|\n)\+|\{[si]:|\*\*/.test(ol.textContent))));
  await p.locator('#p-a1-25').evaluate(e=>e.scrollIntoView({block:'start'}));await photo('volo');
  await p.locator('#query').evaluate(input=>{input.value='Gribbo';input.dispatchEvent(new Event('input',{bubbles:true}))});
  assert.equal(await p.locator('#side a[data-s=a1-25]').evaluate(link=>link.hidden),false);
  await p.locator('#query').evaluate(input=>{input.value='prender a respiração';input.dispatchEvent(new Event('input',{bubbles:true}))});
  assert.equal(await p.locator('#side a[data-s=a1-25]').evaluate(link=>link.hidden),false);
  await p.goto(url+'#equipamento');await eq.waitFor();await click(eq.locator('#eqx'));
  await p.evaluate(()=>document.querySelectorAll('.st details').forEach(d=>d.open=true));
  assert.deepEqual(await p.locator('.step-how').evaluateAll(steps=>steps.filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.closest('article').id)),[]);
  console.log(url,mobile?'Toque':'Desktop','82 passos, 55 itens, 5 personagens, 12 níveis, talentos, progresso e inventário OK');
  await p.close();
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
