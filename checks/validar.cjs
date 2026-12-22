const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const part = (a,b) => {
  const i=html.indexOf(a),j=html.indexOf(b,i+1);
  assert(i>=0 && j>i, 'Bloco ausente '+a);
  return html.slice(i,j);
};
for (const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(script);
const {IT,SP,ACTS,PARTSHOT,atlas,WALKS} = new Function(
  part('const IT={','const esc=s') + part('const ACTS=[','const SLOTS=') +
  part('const W="wilderness"','const mapSymbols=') +
  ';return {IT,SP,ACTS,PARTSHOT,atlas,WALKS}')();
function asset(folder,file) {
  assert(fs.readdirSync(folder).includes(file), folder+'/'+file);
  assert(fs.statSync(folder+'/'+file).size>0,file);
}
for(const id of Object.keys(IT))asset('itens',id+'.png');
for(const [id,row] of Object.entries(SP))asset('magias',id+'.'+(row[3]||'png'));
for(const patron of ['Archfey','Fiend','Great_Old_One','Hexblade'])asset('magias','The_'+patron+'.png');
for(const map of Object.values(atlas))asset('mapas',map.file);
const ids=new Set(),steps=ACTS.flatMap(a=>a.parts.flatMap(p=>p.steps));
for(const step of steps){
  for(const id of [step.id,...(step.items||[]).map(item=>item[0])]){
    assert(!ids.has(id),'ID repetido '+id);
    ids.add(id);
  }
  for(const [,item] of step.items||[])assert(IT[item],item);
  assert(step.p.length>=2,step.id);
  for(const [,type,key] of step.p.join(' ').matchAll(/\{([is]):([\w-]+)\}/g))assert((type==='i'?IT:SP)[key],key);
}
const pins=Object.values(PARTSHOT).flatMap(map=>map.extras||[]);
assert.equal(new Set(pins.map(pin=>pin.id)).size,pins.length);
for(const pin of pins){
  assert(ids.has(pin.step),pin.label);
  assert([pin.u,pin.v].every(v=>Number.isFinite(v)&&v>=0&&v<=100),pin.label);
  for(const item of pin.items)assert(IT[item],item);
}
for(const step of steps)for(const [,item] of step.items||[])
  assert(pins.some(pin=>pin.step===step.id&&pin.items.includes(item)),item+' sem destino no passo '+step.id);
console.log(steps.reduce((n,step)=>n+step.p.length,0),'instruções e',pins.length+Object.values(PARTSHOT).reduce((n,map)=>n+Object.keys(map.p).length,0),'marcadores.');
let count=0;
for(const [key,legs] of Object.entries(WALKS)){
  const {width,height}=atlas[PARTSHOT[key].f];
  for(const [name,parts] of legs){
    assert(parts.length,name);
    for(const path of parts){
      assert(path.length>=4&&path.length%2===0,name);
      path.forEach((n,i)=>assert(Number.isFinite(n)&&n>=0&&n<=(i%2?height:width),name));
    }
    count++;
  }
}
assert(steps.length>=82&&count>=50);
console.log(steps.length,'passos,',count,'trechos,',Object.keys(IT).length,'itens e',Object.keys(SP).length,'magias, talentos e habilidades.');
