const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'../dist');
const context=vm.createContext({assert,console,structuredClone,URL,Blob,crypto:require('node:crypto').webcrypto,
 document:{addEventListener(){},querySelector(){return null;},querySelectorAll(){return [];},documentElement:{dataset:{}},baseURI:'http://127.0.0.1/'},
 window:{addEventListener(){},scrollTo(){}},location:{href:'http://127.0.0.1/'},localStorage:{getItem(){return null;}},matchMedia(){return {matches:false};},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['workspace','report','photos','profile','reps','setup','isokinetic-setup','live-rules','export','session-templates','directory','comparison','mode-experience','session-tools','person-programs','team-settings','team-overview','session-plan','device','waiver','nav-icons','app','working-range']){
 let source=fs.readFileSync(path.join(root,name+'.js'),'utf8');
 if(name==='app')source=source.replace(/\nrender\(\);\s*$/,'\n');
 vm.runInContext(source,context,{filename:name+'.js'});
}
vm.runInContext(`
render=()=>{};renderOverlay=()=>{};toast=()=>{};

const four={0:50,90:50,180:50,270:50};
const filled=interpolateRomMap(four);
assert.equal(filled[0].max,50);assert.equal(filled[0].source,'measured');
assert.equal(filled[45].max,50);assert.equal(filled[45].source,'estimated');
assert.equal(filled[135].max,50);assert.equal(filled[135].source,'estimated');
const one=interpolateRomMap({0:40});
assert.equal(one[45].max,40);assert.equal(one[45].source,'estimated');
assert.equal(one[90].max,ROM_DEFAULT_END);assert.equal(one[90].source,'default');

state.actor='coach';state.clinicianId='sam';state.personId='ella';state.profiles={};state.tab='profile';
assert.equal(hasRomMap(),false);
assert.equal(profile().percent,undefined);
assert.doesNotMatch(memberProfileView(),/Coach applied/);
assert.doesNotMatch(memberProfileView(),/80%/);
assert.match(memberProfileView(),/Not set/);

state.personId='alex';
assert.doesNotMatch(memberProfileView(),/Coach applied · 80/);
assert.doesNotMatch(memberProfileView(),/of assessed range/);
assert.doesNotMatch(workingRangeView(),/Coach applied · \\d+%/);

state.personId='ella';state.profiles={};
state.setup={purpose:'session',type:'isokinetic',positions:4,reps:3,weight:12,accepted:true,angle:0,tiltOverrides:{},rangePercent:50};
setupModeDefaults();
const fallback=setupTilt(0);
assert.equal(fallback.start,5);
assert.equal(fallback.end,ROM_DEFAULT_END);
assert.equal(fallback.source,'Default');

state.profiles.ella={romMap:interpolateRomMap({0:50,90:50,180:50,270:50}),date:'Today',reviewer:'Sam Rivera',pending:null};
assert.equal(hasRomMap(),true);
assert.equal(romMaxForAngle(0),50);
assert.equal(romFarEnd(0,50),25);
const travel=setupTilt(0);
assert.equal(travel.start,5);
assert.equal(travel.end,25);
assert.equal(travel.source,'Stored range');
state.setup.type='strength';
const hold=setupTilt(0);
assert.equal(hold.start,25);
assert.equal(hold.end,undefined);
state.setup.type='eccentric';
const ret=setupTilt(0);
assert.equal(ret.start,25);
assert.equal(ret.end,5);

state.setup={purpose:'assessment',type:'rom',positions:4,reps:1,weight:12,accepted:true,angle:0,tiltOverrides:{}};
setupModeDefaults();
const r={id:'rom-test',personId:'ella',type:'rom',purpose:'assessment',positions:4,reps:1,weight:12,sessionSettings:{...state.setup},date:'Today',completedAt:Date.now(),completed:4,total:4,partial:false,fixture:false,applied:false};
r.repRecords=[0,90,180,270].map(angle=>({...modeExampleRep(r,angle,1),endTilt:50,range:50,value:50}));
state.result=r;state.history=[r];
const before=JSON.stringify(profile());
state.overlay={type:'mode-rom-limits',recordId:r.id,map:proposedRomMapFromReport(r),confirmed:false};
applyModeROMWorking();
assert.equal(JSON.stringify(profile()),before);
assert.equal(r.applied,false);
state.overlay.confirmed=true;
applyModeROMWorking();
assert.equal(profile().romMap[0].max,50);
assert.equal(profile().romMap[45].source,'estimated');
assert.equal(r.applied,true);
assert.equal(profile().percent,undefined);

state.setup={purpose:'session',type:'isokinetic',positions:4,reps:3,weight:12,accepted:true,rangePercent:50,tiltOverrides:{}};
assert.equal(sessionRangePercent(),50);
assert.equal(sessionRangePercent({type:'rom'}),null);
`,context);
console.log('PASS — ROM map stores degrees; templates/session % scale workouts; confirm replaces the map.');
