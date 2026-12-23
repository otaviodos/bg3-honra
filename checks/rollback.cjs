// Execute na raiz com o histórico local e um contexto descartável de Chromium.
const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const {execFileSync}=require("node:child_process");
const fs=require("node:fs");
const previous=execFileSync("git",["show","8ab4eb0:index.html"],{encoding:"utf8",maxBuffer:8*1024*1024});
const candidate=fs.readFileSync("index.html","utf8");
const key="bg3-honra-checklist",extra="bg3-honra-acompanhamento-v1";
const other={
 "bg3-honra-level":"4","bg3-honra-hide-done":"1",
 "bg3-honra-v2-decisoes-94d23fa":JSON.stringify({1:{answer:"sim",comment:"Teste de retorno"}})
};
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined});
 try{
  let html=previous;
  const site="https://guia.invalid/";
  const page=await browser.newPage({reducedMotion:"reduce"});
  page.setDefaultTimeout(7000);
  const errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  // Mesma origem nas duas versões, sem tráfego externo nem perfil do jogador.
  await page.route("**/*",route=>route.request().url()===site?
   route.fulfill({contentType:"text/html",body:html}):route.abort());
  await page.goto(site);
  const fields=()=>page.locator("input[data-k]").evaluateAll(nodes=>nodes.map(n=>[n.id,n.dataset.k]).sort());
  const original=await fields();
  assert.equal(original.length,156);
  const steps=await page.locator(".st>input").evaluateAll(nodes=>nodes.map(n=>n.dataset.k));
  const progress=Object.fromEntries(steps.slice(0,31).map(k=>[k,true]));
  for(const k of ["i1-1","i1-2","i1-3"])progress[k]=true;
  const data=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
  await page.evaluate(d=>{for(const [k,v] of Object.entries(d))localStorage.setItem(k,v)},{...other,[key]:JSON.stringify(progress)});
  async function verify(){
   const d=await data();
   for(const [k,v] of Object.entries(other))assert.equal(d[k],v);
   assert.deepEqual(JSON.parse(d[key]),progress);
   assert.deepEqual(await fields(),original);
   const marked=await page.locator("input[data-k]:checked").evaluateAll(nodes=>nodes.map(n=>n.dataset.k).sort());
   assert.deepEqual(marked,Object.keys(progress).sort());
  }
  await page.reload();await verify();
  html=candidate;
  await page.reload();await verify();
  assert.equal(await page.getAttribute("#resume","data-id"),"a1-31");
  await page.click("#next-line");
  await page.click("#finish");progress["a1-31"]=true;
  await verify();
  const readState=(await data())[extra];
  assert.ok(readState);
  html=previous;
  await page.reload();await verify();
  assert.equal((await data())[extra],readState);
  html=candidate;
  await page.reload();await verify();
  assert.equal(await page.getAttribute("#resume","data-id"),"a1-32");
  assert.deepEqual(errors,[]);
  console.log("8ab4eb0 → Campanha → 8ab4eb0 → Campanha · 156 IDs, marcações antes e depois da troca, nível, ocultação e decisões preservados.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
