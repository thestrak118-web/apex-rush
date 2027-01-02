// the saved game: whatever stands in the browser, a playable game must come out, and two tabs must not wipe each other's progress
const box={},L={getItem:k=>k in box?box[k]:null,setItem(k,v){if(L.full)throw new Error('full');box[k]=String(v)},full:false};globalThis.localStorage=L;const ears=[];globalThis.addEventListener=(n,f)=>n==='storage'&&ears.push(f);
const KEY='apexRush2';let bad=0,n=0;const ok=(name,c,x='')=>{n++;if(!c){bad++;console.log('XATO',name,x)}};
const open=q=>import('../src/save.js?'+q),{clean}=await open('a'),{TRACKS}=await import('../src/track.js'),{CARS,PAINTS}=await import('../src/data.js');
const good=(name,s)=>ok(name,Number.isInteger(s.coins)&&s.coins>=0&&s.coins<1e9&&s.own.includes('apex')&&s.own.every(i=>CARS.some(c=>c.id===i))&&s.own.includes(s.car)&&!!TRACKS[s.track]&&[0,1,2].includes(s.tier)&&['auto','low','medium','high'].includes(s.quality)&&['','low','medium','high'].includes(s.auto)
  &&Object.values(s.paint).every(i=>PAINTS[i])&&Object.values(s.stars).every(v=>v>=0&&v<=3)&&Object.values(s.best).every(v=>v>1)&&Object.values(s.up).every(u=>[u.engine,u.tyres,u.nitro].every(l=>l>=0&&l<=3))&&typeof s.sound==='boolean',JSON.stringify(s));
// 1. every field with every kind of wrong value
const junk=[null,undefined,'','abc','5',-500,1e21,NaN,Infinity,1.5,99,true,[],{},[null],{apex:99},{apex:null},{apex:-1},{pass0:9,pass1:-2,pass2:'x',mars0:3},['ferrari','apex',7,'nyx','nyx'],{__proto__:{x:1}}];
for(const k of Object.keys(clean({})))for(const v of junk)good(`${k} = ${JSON.stringify(v)}`,clean({[k]:v}));for(const v of junk)good('butun saqlanma = '+JSON.stringify(v),clean(v));
// 2. a right save stays as it is, also one of the first version without a number
const old={coins:5400,car:'nyx',own:['apex','nyx'],paint:{nyx:3},up:{nyx:{engine:2,tyres:0,nitro:3}},stars:{pass0:3,storm2:1},best:{pass0:61.234},track:5,tier:2,sound:false,music:true,quality:'medium',seen:false,auto:'low'},c=clean(old);
for(const k in old)ok('eski saqlanma: '+k,JSON.stringify(c[k])===JSON.stringify(old[k]),JSON.stringify(c[k]));
// 3. a broken text is kept aside, a right one is not copied
box[KEY]='{broken';await open('b');ok('buzuq matn zaxirada',box[KEY+'-spare']==='{broken');delete box[KEY+'-spare'];box[KEY]=JSON.stringify(old);await open('c');ok('toʻgʻri saqlanma nusxalanmaydi',!(KEY+'-spare'in box));
// 4. two tabs
box[KEY]=JSON.stringify({coins:9000});const A=await open('t1'),B=await open('t2'),disk=()=>JSON.parse(box[KEY]);
A.change(s=>{s.coins-=6000;s.own.push('bulwark');s.car='bulwark'});B.change(s=>{s.track=1});ok('xarid qoladi',disk().own.includes('bulwark')&&disk().coins===3000,box[KEY]);ok('yoʻl tanlovi qoladi',disk().track===1);
A.change(s=>{s.coins+=1120;s.stars.pass0=3});B.change(s=>{s.stars.pine0=2;s.coins+=500});ok('ikkala mukofot qoʻshiladi',disk().coins===4620&&disk().stars.pass0===3&&disk().stars.pine0===2,box[KEY]);
ok('pul yetmasa xarid yoʻq',B.change(s=>{if(s.coins<30000)return false;s.coins-=30000})===false&&disk().coins===4620);A.pull();ok('boshqa oynadagi yangilik olinadi',A.save.coins===4620);
// 5. storage that refuses: told once, nothing of this visit is lost, and it is written as soon as there is room
let told=0;A.onBroken(()=>told++);L.full=true;A.change(s=>{s.coins+=100});A.change(s=>{s.coins+=100});ok('bir marta aytiladi',told===1,told);ok('shu kirishdagi yutuq turadi',A.save.coins===4820,A.save.coins);L.full=false;A.change(s=>{s.coins+=1});ok('joy ochilgach yoziladi',disk().coins===4821,disk().coins);
console.log(bad?bad+' ta xato':`saqlanma: ${n} ta tekshiruv, hammasi joyida`);process.exit(bad?1:0);
