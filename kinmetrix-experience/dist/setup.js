/* Session preparation. One row per direction; the middle of each row changes with the mode.
   All limits, thresholds and speeds are placeholders for the prototype, not validated values. */
const SETUP_MAX_TILT=45;
const ROM_PAD_ANGLES=[0,45,90,135,180,225,270,315];
const ROM_DEFAULT_END=35;
function clampSessionRangePercent(value){
 const n=Number(value);
 if(!Number.isFinite(n))return 50;
 return Math.max(10,Math.min(100,Math.round(n)));
}
function sessionRangePercent(cfg=state.setup){
 if(!cfg||cfg.type==='rom')return null;
 return clampSessionRangePercent(cfg.rangePercent);
}
function romMapEntry(pr,angle){
 const map=pr?.romMap;
 if(!map)return null;
 return map[angle]||map[String(angle)]||null;
}
function hasRomMap(pr=profile()){
 return ROM_PAD_ANGLES.some(angle=>Number.isFinite(romMapEntry(pr,angle)?.max));
}
function romMaxForAngle(angle,pr=profile()){
 const max=romMapEntry(pr,angle)?.max;
 return Number.isFinite(max)?max:ROM_DEFAULT_END;
}
function romFarEnd(angle,percent,pr=profile()){
 const p=clampSessionRangePercent(percent);
 return Math.max(0,Math.min(SETUP_MAX_TILT,Math.round(romMaxForAngle(angle,pr)*p/100)));
}
function interpolateRomMap(measured){
 const result={};
 for(const angle of ROM_PAD_ANGLES){
  if(Number.isFinite(measured[angle])){result[angle]={max:Number(measured[angle]),source:'measured'};continue;}
  const prev=(angle+315)%360,next=(angle+45)%360;
  const a=Number.isFinite(measured[prev])?measured[prev]:null,b=Number.isFinite(measured[next])?measured[next]:null;
  if(a!=null&&b!=null)result[angle]={max:(a+b)/2,source:'estimated'};
  else if(a!=null)result[angle]={max:a,source:'estimated'};
  else if(b!=null)result[angle]={max:b,source:'estimated'};
  else result[angle]={max:ROM_DEFAULT_END,source:'default'};
 }
 return result;
}
function proposedRomMapFromReport(r){
 const measured={};
 for(const d of reportData(r).directions){
  if(Number.isFinite(d.range)&&d.range>d.startTilt)measured[d.angle]=d.range;
 }
 return interpolateRomMap(measured);
}
function rangeDerivedTilt(angle,type=state.setup.type){
 const near=defaultStartingTilt(angle),far=romFarEnd(angle,sessionRangePercent()),kind=setupTiltKind(type);
 if(kind==='fixed')return {start:far};
 const end=Math.max(near+1,Math.min(SETUP_MAX_TILT,far));
 if(kind==='return')return {start:end,end:near};
 if(kind==='travel')return {start:near,end};
 return defaultTilt(angle,type);
}
function isSetupStageContext(){return state.stage==='setup'||state.stage==='team-assessment-edit';}
function isTeamAssessmentSetupContext(){return state.stage==='team-assessment-edit';}
const setupDirectionNames={0:'Forward',45:'Forward right',90:'Right',135:'Rear right',180:'Rear',225:'Rear left',270:'Left',315:'Forward left'};
const setupModeLine={strength:'Push against a pad that stays still.',endurance:'Hold a steady push for as long as you can.',isokinetic:'Push while the pad moves at a controlled speed.',eccentric:'Resist while the device moves the pad back toward you.',rom:'Move as far as is comfortable. This finds their limits.'};
const eccentricSpeeds={slow:{label:'Slow',rate:4},medium:{label:'Medium',rate:8},fast:{label:'Fast',rate:12}};
// fixed: one tilt. travel: start up to end. return: device brings the pad back from start to end. limit: start plus a safety maximum.
function setupTiltKind(type=state.setup.type){return type==='strength'||type==='endurance'?'fixed':type==='rom'?'limit':type==='eccentric'?'return':'travel';}
function setupHasTiltRange(type=state.setup.type){return setupTiltKind(type)!=='fixed';}
function setupHasFixedTilt(type=state.setup.type){return setupTiltKind(type)==='fixed';}
function setupModeDefaults(){
 const cfg=state.setup;
 cfg.holdSeconds??=6;cfg.endDrop??=20;cfg.endCapOn??=false;cfg.endCap??=120;
 cfg.romStart??=0;cfg.romMax??=SETUP_MAX_TILT;cfg.romStillOn??=true;cfg.romStill??=2;cfg.romDropOn??=true;cfg.romDrop??=5;
 cfg.eccSpeed??='slow';cfg.eccCap??=Math.ceil(Math.max(cfg.weight||8,...Object.values(cfg.targets||{}).filter(Number.isFinite))*1.5);
 // Challenge weight: the force needed before anything registers. Separate from target force.
 if(cfg.type==='strength'&&!cfg.holdStyle)cfg.holdStyle='timed';
 const holdStyle=cfg.type==='strength'?isometricHoldStyle(cfg):null;
 if(cfg.holdStyleFor!==holdStyle){if(!cfg.continuing&&holdStyle==='endurance')cfg.reps=1;cfg.holdStyleFor=holdStyle;}
 if(cfg.challengeFor!==cfg.type){cfg.challenge=({strength:1.5,isokinetic:3,eccentric:3,rom:1})[cfg.type];cfg.challengeFor=cfg.type;cfg.challengeAuto=cfg.type==='isokinetic';}
 cfg.challengeHold??=1;
 // Isokinetic follows the existing product habit: challenge sits just under the target unless set by hand.
 if(cfg.type!=='rom'&&Number.isFinite(cfg.weight)&&cfg.weight>=1)cfg.challenge=cfg.challengeAuto?setupAutoChallenge(cfg.weight):Math.max(.5,Math.min(cfg.challenge,cfg.weight-.5));
 if(cfg.repsFor!==cfg.type){if(!cfg.continuing)cfg.reps=({eccentric:2,rom:1})[cfg.type]||3;cfg.repsFor=cfg.type;}
 if(cfg.type!=='rom')cfg.rangePercent=clampSessionRangePercent(cfg.rangePercent);
}
function defaultStartingTilt(angle){return [135,180,225].includes(Number(angle))?10:5;}
function defaultTilt(angle,type=state.setup.type){
 const near=defaultStartingTilt(angle),kind=setupTiltKind(type);
 return kind==='fixed'?{start:near}:kind==='travel'?{start:near,end:ROM_DEFAULT_END}:kind==='return'?{start:ROM_DEFAULT_END,end:near}:{start:state.setup.romStart??0,end:state.setup.romMax??SETUP_MAX_TILT};
}
function validTilt(tilt,type=state.setup.type){
 const ok=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=SETUP_MAX_TILT,kind=setupTiltKind(type);
 if(!tilt||!ok(tilt.start))return false;
 if(kind==='fixed')return true;
 return ok(tilt.end)&&(kind==='return'?tilt.end<tilt.start:tilt.end>tilt.start);
}
function tiltValues(tilt,type=state.setup.type){return setupHasTiltRange(type)?{start:tilt.start,end:tilt.end}:{start:tilt.start};}
function setupTilt(angle){
 const cfg=state.setup,custom=cfg.tiltOverrides?.[cfg.type]?.[angle];
 if(custom)return {...custom,source:'This session',changed:true};
 if(cfg.type!=='rom'&&hasRomMap()){
  const derived=rangeDerivedTilt(angle);
  if(validTilt(derived))return {...tiltValues(derived),source:'Stored range'};
 }
 return {...defaultTilt(angle),source:cfg.type==='rom'?'Same as above':'Default'};
}
function setupTiltText(angle){const tilt=setupTilt(angle),kind=setupTiltKind();return !validTilt(tilt)?'Check tilt':kind==='fixed'?`${tilt.start}°`:kind==='return'?`${tilt.start}→${tilt.end}°`:`${tilt.start}–${tilt.end}°`;}
function sessionTiltText(tilt,type){const kind=setupTiltKind(type);return kind==='fixed'?`Tilt ${tilt.start}° · Fixed`:kind==='travel'?`Tilt ${tilt.start}–${tilt.end}°`:kind==='return'?`Tilt ${tilt.start}→${tilt.end}° · Device returns`:`Start ${tilt.start}° · Limit ${tilt.end}°`;}
function setupIsValid(){
 const cfg=state.setup;
 return programTargetsValid()&&Number.isFinite(cfg.weight)&&cfg.weight>=1&&cfg.weight<=50&&(cfg.programLoad||cfg.weight*2%1===0)&&currentAngles().every(angle=>validTilt(setupTilt(angle)));
}
function setupEndsText(){
 const cfg=state.setup;
 if(cfg.type==='strength')return isIsometricEndurance(cfg)?`Each rep ends when force drops ${cfg.endDrop}% below their hold${cfg.endCapOn?`, or after ${cfg.endCap} seconds`:''}`:`Each rep ends when the ${cfg.holdSeconds} second hold is done`;
 return ({isokinetic:`Each rep ends when the movement is complete, or after ${cfg.challengeHold} s below challenge`,eccentric:'Each rep ends when the pad reaches the end tilt',rom:'The device ends each movement automatically. Manual stop is always available.'})[cfg.type];
}
function setupIsometricModeLine(cfg){
 if(isIsometricEndurance(cfg))return setupModeLine.endurance;
 return setupModeLine.strength;
}
const SETUP_REPS_MIN=1,SETUP_REPS_MAX=20;
const SETUP_HOLD_SECONDS_MIN=2,SETUP_HOLD_SECONDS_MAX=20;
const SETUP_VALUE_LIST_LIMIT=21;
function clampHoldSeconds(value){return Math.max(SETUP_HOLD_SECONDS_MIN,Math.min(SETUP_HOLD_SECONDS_MAX,Math.round(Number(value)||6)));}
function clampSetupReps(value){const n=Math.round(Number(value));return Number.isFinite(n)?Math.max(SETUP_REPS_MIN,Math.min(SETUP_REPS_MAX,n)):3;}
function setupValueSteps(min,max,step=1){
 const places=step<1?1:0,values=[];
 for(let v=min;v<=max+1e-9;v+=step)values.push(Number(v.toFixed(places)));
 return values;
}
function setupValuePickerKey(){return state.setup?.valuePicker||null;}
function setupValueDisplay(value,unit=''){
 const u=String(unit).trim();
 if(!u)return String(value);
 if(/^[°%]/.test(u))return `${value}${u}`;
 return `${value} ${u}`;
}
function protocolValueListPickerMarkup({id,key,label,values,current,unit='',isOpen,toggleAction,pickAction}){
 const open=!!isOpen;
 const display=setupValueDisplay(current,unit);
 const options=open?values.map(value=>{
  const selected=Number(value)===Number(current);
  const mark=selected?icon('check','icon-sm'):'<span class="protocol-value-option-mark" aria-hidden="true"></span>';
  return `<button type="button" class="protocol-value-option${selected?' is-selected':''}" data-action="${pickAction}" data-key="${key}" data-value="${value}" role="option" aria-selected="${selected}"><span class="protocol-value-option-label">${escapeHTML(setupValueDisplay(value,unit))}</span>${mark}</button>`;
 }).join(''):'';
 const popover=open?`<div class="protocol-value-popover protocol-value-menu" id="${id}-popover" role="listbox" aria-label="${escapeHTML(label)}">${options}</div>`:'';
 return `<div class="protocol-value-anchor"><button type="button" class="protocol-mode-button protocol-value-button" id="${id}-button" data-action="${toggleAction}" data-key="${key}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Change ${escapeHTML(label)}, currently ${escapeHTML(display)}"${open?` aria-controls="${id}-popover"`:''}><span class="protocol-mode-button-value">${escapeHTML(display)}</span>${icon('down','icon-sm')}</button>${popover}</div>`;
}
function protocolValueNumberSheetMarkup({id,key,label,current,unit='',min,max,step,isOpen,toggleAction,inputKeyAttr='data-setup-value-key'}){
 const open=!!isOpen;
 const display=setupValueDisplay(current,unit);
 const unitText=String(unit).trim();
 const sheet=open?`<div class="protocol-value-popover protocol-value-sheet" id="${id}-popover" role="dialog" aria-label="${escapeHTML(label)}"><label class="protocol-value-sheet-field"><span class="sr-only">${escapeHTML(label)}</span><input id="${id}-input" type="number" min="${min}" max="${max}" step="${step}" value="${current}" inputmode="decimal" ${inputKeyAttr}="${key}"><span>${escapeHTML(unitText)}</span></label></div>`:'';
 return `<div class="protocol-value-anchor"><button type="button" class="protocol-mode-button protocol-value-button" id="${id}-button" data-action="${toggleAction}" data-key="${key}" aria-haspopup="dialog" aria-expanded="${open}" aria-label="Change ${escapeHTML(label)}, currently ${escapeHTML(display)}"${open?` aria-controls="${id}-popover"`:''}><span class="protocol-mode-button-value">${escapeHTML(display)}</span>${icon('down','icon-sm')}</button>${sheet}</div>`;
}
function setupValuePickerMarkup({id,key,label,values,current,unit=''}){
 return protocolValueListPickerMarkup({id,key,label,values,current,unit,isOpen:setupValuePickerKey()===key,toggleAction:'setup-value-toggle',pickAction:'setup-value-pick'});
}
function setupNumberSheetMarkup({id,key,label,current,unit='',min,max,step}){
 return protocolValueNumberSheetMarkup({id,key,label,current,unit,min,max,step,isOpen:setupValuePickerKey()===key,toggleAction:'setup-value-toggle',inputKeyAttr:'data-setup-value-key'});
}
function setupNumericControl({id,key,label,current,unit='',min,max,step=1}){
 const values=setupValueSteps(min,max,step);
 if(values.length<=SETUP_VALUE_LIST_LIMIT)return setupValuePickerMarkup({id,key,label,values,current,unit});
 return setupNumberSheetMarkup({id,key,label,current,unit,min,max,step});
}
function setupRepsControl(){
 const reps=clampSetupReps(state.setup.reps);
 state.setup.reps=reps;
 return setupNumericControl({id:'setup-reps',key:'reps',label:'reps per direction',current:reps,min:SETUP_REPS_MIN,max:SETUP_REPS_MAX,step:1});
}
function setupIsometricHoldSecondsControl(){
 const cfg=state.setup,seconds=clampHoldSeconds(cfg.holdSeconds);
 cfg.holdSeconds=seconds;
 return setupNumericControl({id:'setup-holdSeconds',key:'holdSeconds',label:'hold time',current:seconds,unit:'s',min:SETUP_HOLD_SECONDS_MIN,max:SETUP_HOLD_SECONDS_MAX,step:1});
}
function setupHoldStyleField(){
 const cfg=state.setup,style=isometricHoldStyle(cfg);
 return `<div class="setup-field setup-hold-time-field"><span class="setup-label" id="hold-style-label">Hold</span><div class="setup-hold-time-row hold-time-row${style==='endurance'?' hold-time-row--endurance':''}"><div class="segmented" role="group" aria-labelledby="hold-style-label">${[['timed','Timed'],['endurance','Endurance']].map(([key,label])=>`<button type="button" id="setup-hold-${key}" class="${style===key?'active':''}" data-action="setup-hold-style" data-value="${key}" aria-pressed="${style===key}">${label}</button>`).join('')}</div>${style==='timed'?setupIsometricHoldSecondsControl():''}</div>${style==='timed'?`<p class="setup-help" id="hold-seconds-help">2–${SETUP_HOLD_SECONDS_MAX} seconds. The rep ends when the timer runs out.</p>`:`<p class="setup-help">No countdown. Release or drop rules end the rep.</p>`}</div>`;
}
function resetSetupAcceptance(){
 const begin=$('#begin-session-button');
 if(begin)begin.disabled=!state.deviceReady||!setupIsValid();
}
function renderSetupControl(selector){render();$(selector)?.focus({preventScroll:true});}
function changeSetupMode(type){
 if((!isTeamAssessmentSetupContext()&&state.setup.programLoad)||!sessionModeKeys(state.setup.purpose).includes(type))return;
 state.setup.type=type;
 if(type!=='strength')delete state.setup.holdStyle;
 else state.setup.holdStyle??='timed';
 if(isTeamAssessmentSetupContext())teamAssessmentConfig().activeMode=type;
 resetSetupAcceptance();
 renderSetupControl(isTeamAssessmentSetupContext()?`#assessment-mode-button, #assessment-mode-${type}`:'#setup-mode');
}
function setupStepperDisplay(text,{unit=''}){
 return unit?`<span class="stepper-value weight-input"><output class="field-value" aria-live="polite">${text}</output><span>${unit}</span></span>`:`<output class="stepper-value" aria-live="polite">${text}</output>`;
}
function setupStepper(value,{id,action,attrs='',label,min,max,current,unit=''}){
 return `<div class="stepper" role="group" aria-label="${label}"><button id="${id}-minus" data-action="${action}" data-delta="-1" ${attrs} aria-label="Decrease ${label}" ${current<=min?'disabled':''}>${icon('minus','icon-sm')}</button>${setupStepperDisplay(value,{unit})}<button id="${id}-plus" data-action="${action}" data-delta="1" ${attrs} aria-label="Increase ${label}" ${current>=max?'disabled':''}>${icon('plus','icon-sm')}</button></div>`;
}
function setupNumberField(key,label,unit,min,max,step=1,help=''){
 const value=state.setup[key];
 return `<div class="setup-field"><span class="setup-label">${label}</span>${setupNumericControl({id:'setup-'+key,key,label:label.toLowerCase(),current:value,unit,min,max,step})}${help?`<p class="setup-help">${help}</p>`:''}</div>`;
}
function setupForceField(help){
 const cfg=state.setup,p=person();
 if(cfg.programLoad)return `<div class="setup-field"><span class="setup-label">Target force</span><strong>Set by program</strong><p class="setup-help">Review each angle below.</p></div>`;
 return `<div class="setup-field setup-force-field"><label class="setup-label" for="target-weight">Target force</label><div class="weight-input"><input id="target-weight" type="number" required min="1" max="50" step="0.5" value="${cfg.weight}" inputmode="decimal"><span>kg</span></div><p class="setup-help" id="force-source">${cfg.forceEdited?'For this session':help||(p.target?'From strength assessment · '+p.last:'No previous assessment. Suggested starting value.')}</p></div>`;
}
function setupAutoChallenge(weight){return Math.max(.5,weight-1);}
function setupChallengeField(help){const cfg=state.setup,max=cfg.type==='rom'?5:Math.max(.5,cfg.type==='isokinetic'?cfg.weight-.5:Math.min(10,cfg.weight-.5));return setupNumberField('challenge','Challenge weight','kg',.5,max,.5,help);}
function setupModeFields(){
 const cfg=state.setup;
 if(cfg.type==='strength'){
  const timed=isometricHoldStyle(cfg)==='timed';
  return setupHoldStyleField()+setupRangePercentField()+setupForceField(timed?'':'A guide to aim for. The result is how long they hold.')+setupChallengeField('Counting starts above this, so noise can’t start a rep.');
 }
 if(cfg.type==='eccentric')return setupRangePercentField()+setupForceField('The line to stay near while resisting.')+setupChallengeField('Safety stop, always on: the device stops if force falls below this.')+`<div class="setup-field"><span class="setup-label" id="speed-label">Speed</span><div class="segmented" role="group" aria-labelledby="speed-label">${Object.entries(eccentricSpeeds).map(([key,speed])=>`<button id="setup-speed-${key}" class="${cfg.eccSpeed===key?'active':''}" data-action="setup-speed" data-value="${key}" aria-pressed="${cfg.eccSpeed===key}">${speed.label}</button>`).join('')}</div><p class="setup-help">How fast the device moves the pad.</p></div>`+setupNumberField('eccCap','Force cap',' kg',Math.ceil(cfg.weight)||1,75,1,'The rep stops if force goes above this.');
 if(cfg.type==='rom')return `<input id="target-weight" type="hidden" value="${cfg.weight}">`;
 return setupRangePercentField()+setupForceField()+setupChallengeField(cfg.challengeAuto?'<span id="challenge-auto-note">Auto: 1 kg under target.</span> The pad moves only while they push above this.':'Set by hand. <button class="text-button" data-action="challenge-auto" id="challenge-auto">Back to auto</button>')+setupNumberField('challengeHold','Stop if below for',' s',1,5,1,'The pad stops after this long under the challenge weight.');
}
function setupRangePercentField(){
 if(state.setup.type==='rom')return '';
 return setupNumberField('rangePercent','Range of stored travel','%',10,100,5,hasRomMap()?'Far end or hold is this percent of their saved range.':'No saved range yet. Uses the 5–35° default until a range test is confirmed.');
}
function setupFinishRules(){return '';}
function setupDirectionGlyph(angle){
 const r=angle*Math.PI/180,x=20+13*Math.sin(r),y=20-13*Math.cos(r);
 return `<svg class="tilt-glyph" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle class="glyph-ring" cx="20" cy="20" r="13"/><path class="glyph-head" d="M20 12.5c-3.6 0-5.6 3-5.6 7.5s2 7.5 5.6 7.5 5.6-3 5.6-7.5-2-7.5-5.6-7.5z"/><path class="glyph-head" d="M18.4 12.9 20 10.6l1.6 2.3"/><circle class="glyph-dot" cx="${x}" cy="${y}" r="4.5"/></svg>`;
}
function setupTiltRow(angle){
 const cfg=state.setup,tilt=setupTilt(angle),kind=setupTiltKind(),name=setupDirectionNames[angle],valid=validTilt(tilt),pct=value=>Math.max(0,Math.min(100,value/SETUP_MAX_TILT*100));
 const step=(field,value,label)=>setupNumericControl({id:`tilt-${angle}-${field}`,key:`tilt:${angle}:${field}`,label:`${name} ${label}`,current:value,unit:'°',min:0,max:SETUP_MAX_TILT,step:1});
 const lo=Math.min(tilt.start,tilt.end??tilt.start),hi=Math.max(tilt.start,tilt.end??tilt.start);
 const controls=kind==='fixed'?step('start',tilt.start,'tilt'):`${step('start',tilt.start,'start tilt')}<span class="tilt-to" aria-hidden="true">${icon('arrow','icon-sm')}</span>${step('end',tilt.end,kind==='limit'?'max tilt':'end tilt')}`;
 const bar=kind==='fixed'?`<div class="tilt-track"><span class="tilt-marker" style="left:${pct(tilt.start)}%"></span></div><div class="tilt-scale"><span>0°</span><span>fixed at ${tilt.start}°</span><span>${SETUP_MAX_TILT}°</span></div>`:`<div class="tilt-track"><span class="tilt-span" style="left:${pct(lo)}%;width:${pct(hi-lo)}%"></span></div><div class="tilt-scale"><span>0°</span><span>${valid?`${hi-lo}° ${kind==='limit'?'allowed':'of travel'}`:'Check tilt'}</span><span>${SETUP_MAX_TILT}°</span></div>`;
 return `<div class="tilt-row ${valid?'':'invalid'}" role="row"><div class="tilt-direction" role="rowheader">${setupDirectionGlyph(angle)}<strong>${name}</strong><span>${angle}°</span></div><div class="tilt-controls" role="cell">${controls}</div><div class="tilt-bar" role="cell" aria-hidden="true">${bar}</div><div class="tilt-state" role="cell">${tilt.changed?`<button id="tilt-${angle}-reset" class="text-button tilt-changed" data-action="reset-direction-tilt" data-angle="${angle}" aria-label="Reset ${name} to default">Changed · Reset</button>`:`<span>${tilt.source}</span>`}</div></div>`;
}
function setupView(){
 setupModeDefaults();
 if(splitSetupUsesSplitLayout())return isokineticSetupView();
 const cfg=state.setup,kind=setupTiltKind(),angles=currentAngles(),purpose=cfg.purpose==='assessment'?'assessment':'session',invalid=angles.some(angle=>!validTilt(setupTilt(angle)));
 const anyChanged=angles.some(angle=>cfg.tiltOverrides?.[cfg.type]?.[angle]);
 const columns=kind==='fixed'?['Tilt','Pad position']:kind==='travel'?['Start tilt → End tilt','Travel']:kind==='return'?['Start tilt → End tilt','Travel · device moves back']:['Start tilt → Max tilt','Allowed travel'];
 const note=kind==='fixed'?'The pad stays at this tilt for the whole rep.':kind==='travel'?'The pad travels from start tilt to end tilt on each rep.':kind==='return'?'The device moves the pad from start tilt back to end tilt. The person resists.':`All ${angles.length===4?'four':'eight'} use the start and max above unless you change a row.`;
 return `<div class="setup-page setup-kind-${kind} ${angles.length>4?'setup-dense':''}">
 <div class="session-title setup-heading"><div><div class="setup-title-row"><h1>${cfg.type==='rom'&&purpose==='assessment'?'Range of motion assessment':`${sessionModes[cfg.type].name} ${purpose}`}</h1>${cfg.type==='eccentric'?'<span class="badge setup-new">New</span>':''}${cfg.programLoad||cfg.type==='rom'?'':`<label class="setup-change"><span>Change exercise mode</span><select id="setup-mode" aria-label="Change exercise mode">${standardExerciseModeKeys(cfg.purpose).map(key=>`<option value="${key}" ${cfg.type===key?'selected':''}>${sessionModes[key].name}</option>`).join('')}</select></label>`}</div><p>${cfg.continuing?`${escapeHTML(cfg.programName)} · Session ${cfg.programSession} of ${cfg.programTotal} · `:''}${cfg.type==='strength'&&isIsometricEndurance(cfg)?'Endurance · ':''}${cfg.type==='rom'?setupModeLine.rom:setupIsometricModeLine(cfg)}</p></div><span class="badge neutral">Session setup</span></div>
 <section class="setup-strip" aria-label="Session settings">
  <div class="setup-field"><span class="setup-label" id="directions-label">Directions</span><div class="segmented" role="group" aria-labelledby="directions-label">${[4,8].map(n=>`<button id="setup-count-${n}" class="${cfg.positions===n?'active':''}" data-action="setup-positions" data-value="${n}" aria-pressed="${cfg.positions===n}">${n}</button>`).join('')}</div></div>
  ${cfg.type==='rom'?'':`<div class="setup-field"><span class="setup-label" id="reps-label">Reps per direction</span>${setupRepsControl()}</div>`}
  ${setupModeFields()}
 </section>
 ${programSetupPanel()}${setupFinishRules()}
 <section class="setup-tilts" aria-labelledby="setup-directions-title"><div class="setup-tilts-heading"><div><h2 id="setup-directions-title">${kind==='limit'?'By direction':'Tilt by direction'}</h2><p>${note}</p></div>${kind==='limit'?button('Reset all rows','tilt-reset-all','small-button',`id="tilt-all" ${anyChanged?'':'disabled'}`):button(`Apply ${setupDirectionNames[angles[0]]} to all`,'tilt-apply-all','small-button','id="tilt-all"')}</div>
  <div class="tilt-table" role="table" aria-label="Tilt for each direction"><div class="tilt-head" role="row"><span role="columnheader">Direction</span><span role="columnheader">${columns[0]}</span><span role="columnheader">${columns[1]}</span><span role="columnheader"></span></div>${angles.map(setupTiltRow).join('')}</div>
  <p class="tilt-error" id="tilt-error" role="status" ${invalid?'':'hidden'}>${kind==='return'?'For each direction, the end tilt must be lower than the start tilt.':kind==='fixed'?`Enter a tilt between 0° and ${SETUP_MAX_TILT}°.`:`For each direction, the ${kind==='limit'?'max':'end'} tilt must be higher than the start tilt.`}</p>
 </section>
 <footer class="setup-start"><div class="setup-total"><strong>${cfg.positions*cfg.reps} ${cfg.positions*cfg.reps===1?'rep':'reps'}</strong> · ${cfg.positions} directions × ${cfg.reps} ${cfg.reps===1?'rep':'reps'}<small>${!state.deviceReady?(typeof deviceUnavailableSetupHint==='function'?deviceUnavailableSetupHint():'Device unavailable. Tap ARC in the header to review the connection before starting.'):setupEndsText()}</small></div>${button('Begin session '+icon('play','icon-sm'),'start-session','primary',`${!state.deviceReady||!setupIsValid()?'disabled':''} id="begin-session-button"`)}</footer></div>`;
}
function setTiltOverride(angle,values){const cfg=state.setup;cfg.tiltOverrides??={};cfg.tiltOverrides[cfg.type]??={};cfg.tiltOverrides[cfg.type][angle]=values;}
function applySetupKeyValue(key,raw){
 const cfg=state.setup,n=Number(raw);
 if(key==='reps'){cfg.reps=clampSetupReps(raw);return true;}
 if(key==='holdSeconds'){cfg.holdSeconds=clampHoldSeconds(raw);return true;}
 if(key.startsWith('tilt:')){
  const parts=key.split(':'),angle=Number(parts[1]),field=parts[2];
  if(!currentAngles().includes(angle)||!['start','end'].includes(field)||!Number.isFinite(n))return false;
  const current=setupTilt(angle),next=Math.max(0,Math.min(SETUP_MAX_TILT,Math.round(n)));
  setTiltOverride(angle,{...tiltValues(current),[field]:next});
  return true;
 }
 if(key==='rangePercent'){cfg.rangePercent=clampSessionRangePercent(n);return true;}
 if(!['weight','endDrop','endCap','romStart','romMax','romStill','romDrop','eccCap','challenge','challengeHold'].includes(key)||!Number.isFinite(n))return false;
 if(key==='challenge')cfg.challengeAuto=false;
 if(key==='weight'){
  cfg.weight=Math.max(1,Math.min(50,Math.round(n*2)/2));
  cfg.forceEdited=true;
  if(cfg.challengeAuto&&cfg.weight>=1)cfg.challenge=setupAutoChallenge(cfg.weight);
  return true;
 }
 cfg[key]=n;
 return true;
}
function setupValueFocus(key){
 if(key==='reps')return '#setup-reps-button';
 if(key.startsWith('tilt:')){const parts=key.split(':');return `#tilt-${parts[1]}-${parts[2]}-button`;}
 return `#setup-${key}-button`;
}
function placeProtocolValuePopover(resolveKey,resolveFocus){
 const layer=document.getElementById?.('setup-value-layer');
 const key=typeof resolveKey==='function'?resolveKey():resolveKey;
 if(!key){if(layer){layer.hidden=true;layer.replaceChildren();}return;}
 const pop=document.querySelector?.('.protocol-value-popover');
 if(!pop||!layer)return;
 layer.hidden=false;
 if(pop.parentElement!==layer)layer.appendChild(pop);
 const btn=document.querySelector?.(resolveFocus(key));
 if(!btn?.getBoundingClientRect)return;
 const gap=8,minW=240,r=btn.getBoundingClientRect();
 const width=Math.max(minW,Math.round(r.width));
 pop.style.width=`${width}px`;
 const spaceBelow=window.innerHeight-r.bottom-gap;
 const spaceAbove=r.top-gap;
 const needed=pop.scrollHeight;
 const openUp=spaceBelow<needed&&spaceAbove>spaceBelow;
 const room=Math.max(132,openUp?spaceAbove:spaceBelow);
 pop.style.maxHeight=`${Math.round(room)}px`;
 const height=pop.offsetHeight||room;
 let top=openUp?r.top-gap-height:r.bottom+gap;
 let left=r.right-width;
 left=Math.max(12,Math.min(left,window.innerWidth-width-12));
 top=Math.max(12,Math.min(top,window.innerHeight-height-12));
 pop.style.top=`${Math.round(top)}px`;
 pop.style.left=`${Math.round(left)}px`;
 pop.style.setProperty('--origin',openUp?'bottom right':'top right');
 pop.querySelector('.protocol-value-option.is-selected')?.scrollIntoView({block:'nearest'});
}
function placeSetupValuePopover(){
 placeProtocolValuePopover(setupValuePickerKey,setupValueFocus);
}
const setupActions={
 'tilt-step':el=>{
  const angle=Number(el.dataset.angle),field=el.dataset.field,current=setupTilt(angle);if(!currentAngles().includes(angle)||!['start','end'].includes(field))return;
  const base=Number.isFinite(current[field])?current[field]:0,next=Math.max(0,Math.min(SETUP_MAX_TILT,base+Number(el.dataset.delta)));
  setTiltOverride(angle,{...tiltValues(current),[field]:next});resetSetupAcceptance();renderSetupControl('#'+el.id);if($('#'+el.id)?.disabled)$(`#tilt-${angle}-${field}-${Number(el.dataset.delta)>0?'minus':'plus'}`)?.focus({preventScroll:true});
 },
 'setup-step':el=>{
  const key=el.dataset.key,cfg=state.setup;if(!['weight','holdSeconds','endDrop','endCap','romStart','romMax','romStill','romDrop','eccCap','challenge','challengeHold'].includes(key))return;
  if(key==='challenge')cfg.challengeAuto=false;
  const step=Number(el.dataset.step);
  const next=Math.max(Number(el.dataset.min),Math.min(Number(el.dataset.max),cfg[key]+Number(el.dataset.delta)*step));
  cfg[key]=step<1?Math.round(next*10)/10:next;
  if(key==='weight'){
   cfg.forceEdited=true;
   if(cfg.challengeAuto&&Number.isFinite(cfg.weight)&&cfg.weight>=1)cfg.challenge=setupAutoChallenge(cfg.weight);
  }
  resetSetupAcceptance();renderSetupControl('#'+el.id);if($('#'+el.id)?.disabled)$(`#setup-${key}-${Number(el.dataset.delta)>0?'minus':'plus'}`)?.focus({preventScroll:true});
 },
 'setup-value-toggle':el=>{
  const key=el.dataset.key;if(!key)return;
  state.setup.valuePicker=setupValuePickerKey()===key?null:key;
  resetSetupAcceptance();
  renderSetupControl(setupValueFocus(key));
 },
 'setup-value-pick':el=>{
  const key=el.dataset.key;if(!applySetupKeyValue(key,el.dataset.value))return;
  state.setup.valuePicker=null;
  resetSetupAcceptance();
  renderSetupControl(setupValueFocus(key));
 },
 'challenge-auto':()=>{state.setup.challengeAuto=true;resetSetupAcceptance();renderSetupControl('#setup-challenge-button');},
 'setup-speed':el=>{if(!eccentricSpeeds[el.dataset.value])return;state.setup.eccSpeed=el.dataset.value;resetSetupAcceptance();renderSetupControl('#'+el.id);},
 'tilt-apply-all':()=>{const angles=currentAngles(),source=tiltValues(setupTilt(angles[0]));angles.forEach(angle=>setTiltOverride(angle,{...source}));resetSetupAcceptance();renderSetupControl('#tilt-all');toast(`${setupDirectionNames[angles[0]]} tilt applied to every direction.`);},
 'tilt-reset-all':()=>{const cfg=state.setup;if(cfg.tiltOverrides)delete cfg.tiltOverrides[cfg.type];resetSetupAcceptance();renderSetupControl('#tilt-all');},
 'reset-direction-tilt':el=>{const angle=Number(el.dataset.angle),overrides=state.setup.tiltOverrides?.[state.setup.type];if(overrides)delete overrides[angle];resetSetupAcceptance();renderSetupControl(`#tilt-${angle}-start-button`);},
 'setup-hold-style':el=>{if(state.setup.type!=='strength'||!['timed','endurance'].includes(el.dataset.value))return;state.setup.holdStyle=el.dataset.value;state.setup.valuePicker=null;if(el.dataset.value==='timed')state.setup.holdSeconds=clampHoldSeconds(state.setup.holdSeconds);resetSetupAcceptance();renderSetupControl(el.dataset.value==='timed'?'#setup-holdSeconds-button':'#'+el.id);}
};
document.addEventListener('click',event=>{
 if(!state.setup?.valuePicker)return;
 if(event.target.closest?.('.protocol-value-anchor,.protocol-value-popover,[data-action="setup-value-toggle"],[data-action="setup-value-pick"]'))return;
 state.setup.valuePicker=null;
 render();
});
window.addEventListener('resize',()=>{
 if(state.setup?.valuePicker)placeSetupValuePopover();
 else if(state.overlay?.type==='session-template-editor'&&state.overlay.templatePicker)placeSessionTemplateValuePopover?.();
});
document.addEventListener('change',event=>{
 const el=event.target;
 if(el.id==='setup-mode')changeSetupMode(el.value);
 else if(isTeamAssessmentSetupContext()&&state.stage==='team-assessment-edit'&&state.setup?.type==='rom'&&el.dataset.setupToggle==='romUpdateExerciseLimits'){state.setup.romUpdateExerciseLimits=el.checked;render();}
 else if(isSetupStageContext()&&el.dataset.setupToggle&&['endCapOn','romStillOn','romDropOn'].includes(el.dataset.setupToggle)){state.setup[el.dataset.setupToggle]=el.checked;resetSetupAcceptance();renderSetupControl('#'+el.id);}
});
document.addEventListener('input',event=>{
 const el=event.target;
 if(!isSetupStageContext())return;
 if(el.id==='target-weight'){
  state.setup.forceEdited=true;const source=$('#force-source');if(source)source.textContent='For this session';
  const weight=Number(el.value),shown=$('#setup-challenge-minus')?.parentElement.querySelector('output');
  if(state.setup.challengeAuto&&shown&&Number.isFinite(weight)&&weight>=1)shown.textContent=setupAutoChallenge(weight);
  return;
 }
 if(el.id==='setup-hold-seconds'){
  state.setup.holdSeconds=clampHoldSeconds(el.value);
  resetSetupAcceptance();
  const output=$('#setup-holdSeconds-button .protocol-mode-button-value');
  if(output)output.textContent=setupValueDisplay(state.setup.holdSeconds,'s');
 }
 if(el.dataset.setupValueKey){
  applySetupKeyValue(el.dataset.setupValueKey,el.value);
  resetSetupAcceptance();
 }
});
