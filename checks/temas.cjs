const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
fs.mkdirSync('checks/output',{recursive:true});

(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [390,1366]){
   const mobile=width===390;
   const p=await browser.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,isMobile:mobile,reducedMotion:'no-preference'});
   await p.goto((process.argv[2]||pathToFileURL('index.html').href)+'#guia');
   await p.waitForTimeout(800);
   for(const n of [2,3,2,1]){
    const result=await p.evaluate(async({mobile,n})=>{
     const frame=()=>new Promise(requestAnimationFrame);
     const bg=()=>getComputedStyle(document.body).backgroundColor;
     const start=bg();
     if(mobile){
      const top=document.querySelector('#ato-'+n).getBoundingClientRect().top;
      scrollBy({top:top-innerHeight*.48,behavior:'instant'});
     }else document.querySelector('.tools a[href="#ato-'+n+'"]').click();
     for(let i=0;i<12&&document.body.dataset.region!=='ato-'+n;i++)await frame();
     const animations=[document.body,...document.querySelectorAll('.horizon i')].flatMap(el=>el.getAnimations());
     const move=animations.find(a=>a.transitionProperty==='background-color');
     if(!move)throw Error('Transição ausente para o ato '+n);
     for(const a of animations){
      a.pause();
      a.currentTime=a.effect.getTiming().duration/2;
     }
     const mid=bg();
     const layers=[...document.querySelectorAll('.horizon i')].filter(i=>+getComputedStyle(i).opacity>0).length;
     for(const a of animations)a.finish();
     return {start,mid,end:bg(),layers,region:document.body.dataset.region};
    },{mobile,n});
    assert.equal(result.region,'ato-'+n);
    assert.equal(result.layers,2);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
    if(n!==1)assert.match(await p.locator('#ato-'+n).evaluate(el=>getComputedStyle(el,'::before').borderImageSource),/linear-gradient/);
    assert.equal(new Set([result.start,result.mid,result.end]).size,3);
    await p.waitForTimeout(750);
    await p.screenshot({path:'checks/output/passagem-'+n+'-'+width+'.png'});
   }
   await p.emulateMedia({reducedMotion:'reduce'});
   await p.locator('#ato-2').evaluate(el=>el.scrollIntoView());
   await p.waitForSelector('body[data-region="ato-2"]');
   assert.equal(await p.evaluate(()=>document.body.getAnimations().length),0);
   console.log(width,'· 1 → 2 → 3 → 2 → 1, cores intermediárias, paisagens e movimento reduzido OK');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
