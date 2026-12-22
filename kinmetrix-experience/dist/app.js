/* Kinmetrix interaction prototype. Every identity, measurement and access check is simulated. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const icons = {
 camera:'<path d="M14.5 4h-5L7 7H3v13h18V7h-4Z"/><circle cx="12" cy="13" r="4"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',upload:'<path d="M12 21V9m-5 5 5-5 5 5M4 15v4h16v-4"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 people:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',
 library:'<path d="m16 3 5 17M4 3v18M9 3v18M14 3v18"/>',
 device:'<rect x="3" y="3" width="18" height="14" rx="3"/><path d="M8 21h8m-4-4v4m-5-10h3l2-3 2 6 2-3h2"/>',
 settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="8" cy="18" r="2" fill="currentColor"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 11h16"/>',back:'<path d="m12 19-7-7 7-7m-7 7h15"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 play:'<path d="m8 4 12 8-12 8Z"/>',assessment:'<path d="M4 19V5m0 14h16M8 15l4-7 4 4 4-8"/>',training:'<path d="M7 5v14m10-14v14M3 8v8m18-8v8M7 12h10"/>',history:'<path d="M3 11a9 9 0 1 1 2.7 7M3 4v7h7m2-4v5l4 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 endurance:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6m-3 0v3"/>',rom:'<path d="M4 18a8 8 0 0 1 16 0M12 18l5-9m-13 9h16"/><circle cx="12" cy="18" r="2"/>',eccentric:'<path d="m7 4-4 4 4 4M3 8h11a5 5 0 0 1 5 5v7m-4-4 4 4 4-4"/>',
 isometric:'<path d="M4 4v16m16-16v16M4 12h16m-13-3-3 3 3 3m10-6 3 3-3 3"/>',isokinetic:'<path d="M4 12h16m-4-4 4 4-4 4M8 8l-4 4 4 4"/>',pause:'<path d="M8 5v14M16 5v14"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',pulse:'<path d="M4 12h3l2-6 3 12 2-6h3l2 6 3-12 2 6h3"/>',
 print:'<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h.01"/>',compare:'<path d="M5 4v16m14-16v16M2 7h6m8 10h6M9 4l6 16"/>',columns:'<path d="M9 3v18M4 3v18M15 3v18M20 3v18"/>',filter:'<path d="M4 6h16l-6 7v7l-4-2v-5Z"/>',filterFilled:'<path d="M4 6h16l-6 7v7l-4-2v-5Z" fill="currentColor" stroke="none"/>',sort:'<path d="m8 8 4-4 4 4M8 16l4 4 4-4"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',logout:'<path d="M9 4H4v16h5m4-12 4 4-4 4m-5-4h13"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',home:'<path d="M5 10.5 12 4l7 6.5V19a1 1 0 0 1-1 1h-4v-6H10v6H6a1 1 0 0 1-1-1z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',idCard:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M6.2 15a3 3 0 0 1 5.6 0M14 10h4m-4 4h4"/>'
};
function icon(name, cls='') {return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.info}</svg>`;}
const navStrokeGlyphs=new Set(['pulse']);
function navGlyph(name,active){
 if(navStrokeGlyphs.has(name)&&icons[name]){
  const weight=active?2.4:1.5;
  const cls='icon nav-glyph';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
 }
 const set=typeof navIconSets!=='undefined'?navIconSets[name]:null;
 const body=set?(active?set.solid:set.outline):(icons[name]||icons.info);
 if(active&&set)return `<svg class="icon nav-glyph" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}</svg>`;
 if(set)return `<svg class="icon nav-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${body}</svg>`;
 return icon(name,'nav-glyph');
}
function navItem(label,action,glyph,active,extra=''){return `<button class="nav-button${active?' active':''}" data-action="${action}"${active?' aria-current="page"':''}${extra}><span class="nav-glyph-wrap">${navGlyph(glyph,active)}</span><span class="nav-label" data-label="${label}"><span class="nav-label-text">${label}</span></span></button>`;}
const STAFF_JOBS = [
 {id:'add-members',label:'Add members'},
 {id:'run-sessions',label:'Run sessions'},
 {id:'edit-templates',label:'Edit templates'},
 {id:'clinic-settings',label:'Clinic settings'}
];
const clinicians = [
 {id:'sam',name:'Sam Rivera',initials:'SR',role:'Staff',jobs:STAFF_JOBS.map(job=>job.id)},
 {id:'jordan',name:'Jordan Chen',initials:'JC',role:'Staff',jobs:STAFF_JOBS.map(job=>job.id)},
 {id:'casey',name:'Casey Patel',initials:'CP',role:'Admin',jobs:STAFF_JOBS.map(job=>job.id)}
];
const people = [
 {id:'alex',name:'Alex Morgan',initials:'AM',staffIds:['sam','jordan'],color:'',detail:'Return to strength',status:'Program in progress',last:'9 Nov',target:12,program:true,baseline:true},
 {id:'maya',name:'Maya Thompson',initials:'MT',staffIds:['sam','jordan'],color:'lilac',detail:'Performance training',status:'Ready for assessment',last:'8 Nov',target:10,program:false,baseline:true},
 {id:'daniel',name:'Daniel Kim',initials:'DK',staffIds:['jordan'],color:'blue',detail:'Movement & mobility',status:'Program in progress',last:'7 Nov',target:11,program:true,baseline:true},
 {id:'ella',name:'Ella Wilson',initials:'EW',staffIds:['sam'],color:'sand',detail:'New member',status:'First visit',last:null,target:null,program:false,baseline:false},
 {id:'lena',name:'Lena Ortiz',initials:'LO',staffIds:['sam'],color:'blue',detail:'New member',status:'First visit',last:null,target:null,program:false,baseline:false},
 {id:'noah',name:'Noah Williams',initials:'NW',staffIds:['jordan'],color:'',detail:'Performance training',status:'Program in progress',last:'6 Nov',target:14,program:true,baseline:true},
 {id:'sofia',name:'Sofia Garcia',initials:'SG',staffIds:['jordan'],color:'lilac',detail:'Movement & mobility',status:'Ready for assessment',last:'5 Nov',target:9,program:false,baseline:true},
 {id:'marcus',name:'Marcus Lee',initials:'ML',staffIds:['sam'],color:'blue',detail:'Return to sport',status:'Program in progress',last:'10 Nov',target:13,program:true,baseline:true},
 {id:'priya',name:'Priya Sharma',initials:'PS',staffIds:['sam'],color:'',detail:'Performance training',status:'Ready for assessment',last:'4 Nov',target:11,program:false,baseline:true,existingAccount:true},
 {id:'james',name:'James O\'Brien',initials:'JO',staffIds:['jordan'],color:'sand',detail:'Movement & mobility',status:'Program in progress',last:'3 Nov',target:10,program:true,baseline:true},
 {id:'hannah',name:'Hannah Brooks',initials:'HB',staffIds:['jordan'],color:'',detail:'Return to strength',status:'Program in progress',last:'11 Nov',target:15,program:true,baseline:true},
 {id:'oliver',name:'Oliver Martinez',initials:'OM',staffIds:['sam'],color:'lilac',detail:'New member',status:'First visit',last:null,target:null,program:false,baseline:false},
 {id:'zoe',name:'Zoe Bennett',initials:'ZB',staffIds:['jordan'],color:'blue',detail:'Performance training',status:'Ready for assessment',last:'1 Nov',target:8,program:false,baseline:true},
 {id:'ethan',name:'Ethan Park',initials:'EP',staffIds:['sam'],color:'sand',detail:'Movement & mobility',status:'Program in progress',last:'2 Nov',target:11,program:true,baseline:true}
];
const protocols = {
 strength:{name:'Isometric',mode:'Isometric',icon:'isometric',description:'Steady holds across each direction.',instruction:'Build to the target. Hold steady.',end:'Timed hold',unit:'kg',metric:'Avg peak force'},
 endurance:{name:'Endurance',mode:'Isometric',icon:'endurance',description:'Measure how long effort is sustained.',instruction:'Hold your effort for as long as you can.',end:'Release of effort',unit:'s',metric:'Sustained effort'},
 rom:{name:'Range of motion',mode:'Isokinetic',icon:'rom',description:'Explore movement limits in each direction.',instruction:'Move through your available range.',end:'Detected limit or manual stop',unit:'%',metric:'Directional range'},
 eccentric:{name:'Eccentric',mode:'Eccentric',icon:'eccentric',description:'Explore controlled eccentric work.',instruction:'Follow the movement cue.',end:'Protocol completion',unit:'kg',metric:'Avg peak force'},
 isokinetic:{name:'Isokinetic',mode:'Isokinetic',icon:'isokinetic',description:'Move through your working range.',instruction:'Move smoothly through your working range.',end:'Completed movement',unit:'kg',metric:'Avg peak force'}
};
const modeGuidance = {
 strength:{question:'How much force can you produce?',why:'Map steady force by direction. Establish a baseline to compare future assessments.',how:'Build effort against a fixed position and hold.'},
 endurance:{question:'How long can you sustain your effort?',why:'See how long you sustain effort in each direction, and compare it over time.',how:'Hold your effort without a countdown. Release to finish the rep.'},
 rom:{question:'How far can you move?',why:'Map your movement limits so your coach can review your personal working range.',how:'Explore the range; finish at a detected limit or stop manually.'},
 eccentric:{question:'How well can you control resistance?',why:'Explore control while resisting movement. Use it to assess or practice controlled effort.',how:'Follow the movement cue.'},
 isokinetic:{question:'Can you keep effort controlled as you move?',why:'Practice movement through your personal working range and see how effort changes along the way.',how:'Move through the configured range at the session’s set pace.'}
};
function modeIntro(type,purpose){
 if(type==='isokinetic'&&purpose==='assessment')return {question:'Force through movement',why:modePurposeCopy.assessment.isokinetic,how:'Move at the controlled speed while producing effort through your working range.'};
 if(type==='strength'&&purpose==='session')return {question:'Practice isometric holds.',why:modePurposeCopy.session.strength,how:'Build to the target. Choose timed seconds or Endurance in setup.'};
 return modeGuidance[type];
}
const initialState = () => ({nav:'pulse',tab:'overview',personId:null,clinicianId:'sam',actor:'coach',pendingSetup:null,search:'',helpArticle:false,memberOrigin:'pulse',deviceReady:true,deviceReturnNav:null,stage:null,session:null,result:null,profiles:{},memberDetails:{alex:{memberId:'NS-1042'},maya:{memberId:'NS-2218'},daniel:{memberId:'NS-3301'}},memberWaivers:{},memberPhotos:{alex:'assets/profiles/alex-v1.png',maya:'assets/profiles/maya-v1.png',daniel:'assets/profiles/daniel-v1.png'},profileDrafts:{},history:[],pulseEvents:[],pulseEventsSeeded:false,overlay:null,stationSignIn:null,staffSignIn:null,waiverResume:null,showCompare:true,reportDetails:false,workingRangeOpen:false,setup:{purpose:'assessment',type:'strength',positions:4,reps:3,weight:12,accepted:true}});
let state=initialState(), timer=null, toastTimer=null, welcomeClockTimer=null, modalReturnFocus=null;
if(typeof loadPersistedTeamIntoState==='function')loadPersistedTeamIntoState(state);
if(typeof applyAppearanceFromTeam==='function')applyAppearanceFromTeam();
const person = () => people.find(p=>p.id===state.personId);
const clinician = () => clinicians.find(c=>c.id===state.clinicianId);
const isAdmin = () => state.actor==='coach' && clinician()?.role==='Admin';
const memberStaffIds = person => Array.isArray(person?.staffIds) ? person.staffIds.filter(Boolean) : [];
const staffCanWorkWith = (person, staffId) => !!staffId && memberStaffIds(person).includes(staffId);
const hasJob = jobId => state.actor==='coach' && Array.isArray(clinician()?.jobs) && clinician().jobs.includes(jobId);
const memberStaffNames = person => memberStaffIds(person).map(id=>clinicians.find(c=>c.id===id)?.name).filter(Boolean).join(', ');
const emptyRomProfile = () => ({romMap:null,date:null,reviewer:null,pending:null,applied:false});
const profile = () => state.profiles[state.personId] || emptyRomProfile();
const hasWorkingRange = () => hasRomMap();
const workingRangeLabel = () => {
 if(!hasRomMap())return 'Not set';
 const vals=ROM_PAD_ANGLES.map(angle=>romMapEntry(profile(),angle)?.max).filter(Number.isFinite);
 if(!vals.length)return 'Not set';
 return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length)+'° avg';
};
const visiblePeople = () => people.filter(p=>staffCanWorkWith(p,state.clinicianId));
const PROFILE_IMAGE_THEMES = ['red','raspberry','magenta','purple','grape','violet','royal','blue','cyan','teal','aquamarine','green','emerald','yellow','orange'];
function profileImageTheme(id){
 if(!id) return 'gray';
 const parsed = parseInt(id, 10);
 if(!Number.isNaN(parsed)) return PROFILE_IMAGE_THEMES[parsed % PROFILE_IMAGE_THEMES.length];
 let hash = 0;
 for(let i = 0; i < id.length; i++) hash = Math.imul(31, hash) + id.charCodeAt(i) | 0;
 return PROFILE_IMAGE_THEMES[Math.abs(hash) % PROFILE_IMAGE_THEMES.length];
}
const avatar = (p,cls='') => `<span class="avatar avatar-theme-${profileImageTheme(p.id)} ${cls}">${memberPhoto(p)?`<img src="${memberPhoto(p)}" alt="">`:escapeHTML(p.initials)}</span>`;
function button(label,action,cls='',attrs='') {return `<button class="button ${cls}" data-action="${action}" ${attrs}>${label}</button>`;}
function backNavButton(label, action, attrs = '', extraClass = '') {
  const cls = ['back', 'press', extraClass].filter(Boolean).join(' ');
  return `<button type="button" class="${cls}" data-action="${action}" ${attrs}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg><span>${escapeHTML(label)}</span></button>`;
}
// A consistent, shallow navigation row above page identity and actions.
function breadcrumbBar(items,actions=''){
 const trail=`<ol>${items.map((item,index)=>`<li>${index?`<span class="breadcrumb-separator" aria-hidden="true">${icon('chevron','icon-sm')}</span>`:''}${item.action?`<button type="button" class="breadcrumb-link" data-action="${item.action}" ${item.attrs||''}>${escapeHTML(item.label)}</button>`:`<span class="breadcrumb-current" aria-current="page">${escapeHTML(item.label)}</span>`}</li>`).join('')}</ol>`;
 const extra=actions?`<div class="page-breadcrumbs-actions">${actions}</div>`:'';
 return `<nav class="page-breadcrumbs${actions?' page-breadcrumbs--with-actions':''}" aria-label="Breadcrumb">${trail}${extra}</nav>`;
}
function memberBreadcrumbRoot(){
 if(state.actor!=='coach')return [];
 const label=state.memberOrigin==='roster'?'Roster':state.memberOrigin==='pulse'?'Pulse':['settings','team','programs'].includes(state.memberOrigin)?'Settings':'Find';
 return [{label,action:'breadcrumb-directory'}];
}
function memberBreadcrumbs(actions=''){
 const tab=['history','programs','profile'].includes(state.tab)?state.tab:'overview';
 const items=[...memberBreadcrumbRoot(),{label:person().name,action:'breadcrumb-member'}];
 if(state.workingRangeOpen) items.push({label:'Profile',action:'close-working-range'},{label:'Personal working range'});
 else items.push({label:tab[0].toUpperCase()+tab.slice(1)});
 return breadcrumbBar(items,actions);
}
function sessionBreadcrumbs(){
 if(state.stage==='live')return '';
 const items=[...memberBreadcrumbRoot(),{label:person().name,action:'breadcrumb-member'}];
 if(state.stage==='setup')items.push({label:'Session setup'});
 else{
  const tab=['history','programs'].includes(state.reportReturnTab)?state.reportReturnTab:'overview';
  items.push({label:tab[0].toUpperCase()+tab.slice(1),action:'breadcrumb-member',attrs:`data-tab="${tab}"`});
  if(state.stage==='session-plan')items.push({label:'Report',action:'leave-session-plan'},{label:'Session plan'});
  else if(state.result&&reportState().page==='reps')items.push({label:'Report',action:'rep-back'},{label:'Repetitions'});
  else items.push({label:'Report'});
 }
 return breadcrumbBar(items);
}
function breadcrumbMember(tab='overview'){
 if(state.stage==='live'||!person())return;
 state.stage=null;state.nav='people';state.tab=['history','programs','profile'].includes(tab)?tab:'overview';state.overlay=null;render();window.scrollTo(0,0);
 $('.member-chrome-head h1')?.focus({preventScroll:true});
}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3500);}
function stopTimer(){if(timer){clearInterval(timer);timer=null;}clearStationSignInTimers();stopWelcomeClock();}
function welcomeDayOrdinal(day){
 const mod10=day%10,mod100=day%100;
 if(mod100>=11&&mod100<=13)return day+'th';
 if(mod10===1)return day+'st';
 if(mod10===2)return day+'nd';
 if(mod10===3)return day+'rd';
 return day+'th';
}
function welcomeClockParts(now=new Date()){
 const pad=n=>String(n).padStart(2,'0');
 const time24=`${pad(now.getHours())}:${pad(now.getMinutes())}`;
 const time=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true});
 const weekday=now.toLocaleDateString('en-US',{weekday:'long'});
 const month=now.toLocaleDateString('en-US',{month:'long'});
 const date=`${weekday}, ${month} ${welcomeDayOrdinal(now.getDate())}`;
 const iso=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}T${time24}`;
 return {time,date,iso};
}
function welcomeClockMarkup(enterDelay='delay-2',extraClass=''){
 const {time,date,iso}=welcomeClockParts();
 const clockClass=`welcome-clock${extraClass?` ${extraClass}`:''}${enterDelay?` enter ${enterDelay}`:''}`;
 return `<p class="${clockClass.trim()}"><time datetime="${iso}">${time}</time><span class="welcome-clock-date">${escapeHTML(date)}</span></p>`;
}
function welcomeMonumentWordmarkMarkup(teamMark,teamName,{animate=true}={}){
 const enter=animate?' enter delay-1':'';
 return `<button type="button" class="eyebrow welcome-monument-wordmark${enter}" data-action="staff-entry" aria-label="Staff access"><img src="${teamMark}" width="44" height="44" alt=""><span>${teamName}</span></button>`;
}
function welcomeMonumentHeaderMarkup(teamMark,teamName,{animate=true}={}){
 const clockDelay=animate?'delay-2':'';
 return `<header class="welcome-monument-header"><div class="welcome-monument-brand">${welcomeMonumentWordmarkMarkup(teamMark,teamName,{animate})}</div>${welcomeClockMarkup(clockDelay,'welcome-monument-header-clock')}</header>`;
}
function kioskSignInFrameFooterMarkup(){
 return stationStatusBarMarkup('footer');
}
function kioskFrameHeaderRoutes(){return state.nav==='welcome'||state.nav==='member-sign-in'||state.nav==='staff-sign-in';}
function welcomeMonumentStageMarkup(memberPath){
 const ctaBtn=`<button type="button" class="welcome-monument-sign-in-button welcome-sign-in-cta is-primary" data-action="phone-entry"${memberPath?'':' disabled'}><span>Tap to start</span></button>`;
 return `<div class="welcome-monument-stage"><div class="welcome-monument-sign-in enter delay-3">${ctaBtn}</div></div>`;
}
function stationClockParts(now=new Date()){
 const pad=n=>String(n).padStart(2,'0');
 const dateShort=now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
 const time=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true});
 const iso=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
 return {dateShort,time,iso};
}
const stationStatusWifiSvg='<svg class="station-status-wifi" viewBox="0 0 16 12" width="15" height="11" focusable="false" aria-hidden="true"><path d="M1.2 4.2c3.8-3.6 9.8-3.6 13.6 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3.6 6.6c2.5-2.3 6.3-2.3 8.8 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M6.2 9c1-.9 2.6-.9 3.6 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const stationStatusBluetoothSvg='<svg class="station-status-bluetooth" viewBox="0 0 24 24" width="14" height="14" focusable="false" aria-hidden="true"><path d="M17.71 7.71L12 2H11V9.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22H12L17.71 16.29C18.1 15.9 18.29 15.38 18.29 14.87 18.29 14.36 18.1 13.84 17.71 13.45L13.41 12 17.71 8.87C18.1 8.48 18.29 7.96 18.29 7.45 18.29 6.94 18.1 6.42 17.71 6.03V7.71ZM13 10.83V7.83L15.19 10H13ZM13 17.17V14.17L15.19 16.34H13V17.17Z" fill="currentColor"/></svg>';
const stationUnitMarkMarkup='<span class="station-unit-mark" aria-hidden="true">ARC</span>';
const stationStatusBatterySvg='<svg class="station-status-battery" viewBox="0 0 27 13" width="25" height="11" focusable="false" aria-hidden="true"><rect x="0.6" y="0.6" width="22" height="11.8" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="2.2" y="2.2" width="16.4" height="8.6" rx="1.4" fill="currentColor"/><path d="M23.4 4.2c1.3.4 1.9 1.2 1.9 2.3s-.6 1.9-1.9 2.3z" fill="currentColor"/></svg>';
function stationUnitStatusLabel(ready=state.deviceReady){return ready?'Kinmetrix unit, connected':'Kinmetrix unit, not connected';}
function stationUnitStatusChipCopy(ready=state.deviceReady){return ready?'Connected':'Unavailable';}
function stationUnitControlMarkup(){
 const ready=state.deviceReady,label=stationUnitStatusLabel(ready),dotClass=ready?'':' offline',offlineClass=ready?'':' is-offline';
 const chipTone=ready?'station-unit-chip--quiet':'station-unit-chip--alarm';
 const core=`${stationUnitMarkMarkup}<span class="status-dot station-unit-dot${dotClass}" aria-hidden="true"></span><span class="station-unit-label">${stationUnitStatusChipCopy(ready)}</span>`;
 return `<button type="button" class="station-unit-control${offlineClass}" id="station-status-unit" data-action="nav-device" aria-label="${label}"><span class="station-unit-chip ${chipTone}">${core}</span></button><span class="station-status-divider" aria-hidden="true"></span>`;
}
function stationStatusIconsMarkup(){
 return `<span class="station-status-icons">${stationStatusBluetoothSvg}${stationStatusBatterySvg}${stationStatusWifiSvg}</span>`;
}
function stationHeaderTrailingMarkup(){
 const {dateShort,time,iso}=stationClockParts();
 return `<div class="station-clock station-header-trailing" aria-hidden="false">${stationUnitControlMarkup()}${stationStatusIconsMarkup()}<time class="station-clock-date" datetime="${iso}">${escapeHTML(dateShort)}</time><time class="station-clock-time" datetime="${iso}">${escapeHTML(time)}</time></div>`;
}
function stationClockMarkup(){return stationHeaderTrailingMarkup();}
function stationBrandMarkup(){
 const team=teamSettings(),mark=assetUrl(team.logo||'assets/team-northside.png'),name=escapeHTML(team.name);
 return `<div class="station-brand wordmark" role="img" aria-label="${name}"><img class="brand-mark" src="${mark}" alt="" width="32" height="32" decoding="async"><span class="brand-text"><span class="brand-text-inner">${name}</span></span></div>`;
}
function stationHeaderMarkup(){
 return `<header class="station-header"><div class="station-header-lead">${stationBrandMarkup()}</div>${stationHeaderTrailingMarkup()}</header>`;
}
function stationStaffNavMarkup(active,settingsOpen){
 return `<nav class="station-header-nav" aria-label="Main navigation">${['find','pulse','roster'].map(key=>navItem({pulse:'Pulse',find:'Find',roster:'Roster'}[key],`nav-${key}`,{pulse:'pulse',find:'search',roster:'people'}[key],active===key)).join('')}<button class="nav-button nav-station ${settingsOpen?'active':''}" data-action="nav-settings" ${settingsOpen?'aria-current="page"':''} aria-label="Settings · Device ${state.deviceReady?'ready':'unavailable'}" title="Settings"><span class="nav-glyph-wrap nav-station-icon">${navGlyph('settings',settingsOpen)}<span class="status-dot ${state.deviceReady?'':'offline'}"></span></span><span class="nav-label" data-label="Settings"><span class="nav-label-text">Settings</span></span></button>${navItem('Lock','lock-station','lock',false,' aria-label="Lock station"')}</nav>`;
}
function stationStaffHeaderMarkup(active,settingsOpen,c){
 const session=`<div class="station-header-session" role="group" aria-label="Clinician"><button class="nav-button nav-clinician" data-action="switch-clinician" aria-label="Switch clinician · ${c.name} · ${c.role}" title="${c.name} · Switch clinician" aria-haspopup="dialog"><span class="nav-glyph-wrap nav-clinician-glyph">${avatar(c,'mini')}</span><span class="nav-label" data-label="${c.name.split(' ')[0]}"><span class="nav-label-text">${c.name.split(' ')[0]}</span></span></button></div>`;
 return `<header class="station-header">${session}${stationStaffNavMarkup(active,settingsOpen)}</header>`;
}
function stationStatusBarMarkup(tag='div'){
 return `<${tag} class="station-footer"><div class="station-footer-lead">${stationBrandMarkup()}</div>${stationHeaderTrailingMarkup()}</${tag}>`;
}
function shellUsesStationChrome(){
 return !(state.nav==='member-sign-in'||state.nav==='staff-sign-in'||state.nav==='welcome'||(state.stage&&state.stage!=='team-assessment-edit'));
}
function navShowsAppShell(nav){
 return !(signInKioskNav(nav)||nav==='welcome'||(state.stage&&state.stage!=='team-assessment-edit'));
}
function kioskShellHandoffMotionOn(){return !matchMedia('(prefers-reduced-motion: reduce)').matches;}
function kioskShellEnterCleanup(shell,panel){shell?.classList.remove('kiosk-route-anim','kiosk-shell-enter-pending','kiosk-shell-enter');if(panel){panel.style.transform='';panel.style.animation='';panel.style.willChange='';}}
function animateKioskSignInToShellHandoff(kioskMain,applyRender,done){const core=kioskMain?.querySelector('.day-core');if(!core){applyRender();done();return;}const finishExit=()=>{kioskMain.classList.remove('kiosk-route-anim','kiosk-shell-handoff-exit');applyRender();const shell=document.querySelector('#app .templates-layered-shell'),panel=shell?.querySelector('.shell-main');if(!shell||!panel){done();return;}shell.classList.add('kiosk-route-anim','kiosk-shell-enter-pending');requestAnimationFrame(()=>{shell.classList.remove('kiosk-shell-enter-pending');shell.classList.add('kiosk-shell-enter');kioskAnimOnce(panel,'kiosk-card-enter-bottom',560,()=>{kioskShellEnterCleanup(shell,panel);done();});});};kioskMain.classList.add('kiosk-route-anim','kiosk-shell-handoff-exit');kioskAnimOnce(core,'kiosk-card-exit-bottom',420,finishExit);}
function animateAppShellToWelcomeHandoff(shell,applyRender,done){const panel=shell?.querySelector('.shell-main'),header=shell?.querySelector('.station-header');if(!panel){applyRender();done();return;}let waits=header?2:1;const finishExit=()=>{waits--;if(waits>0)return;shell.classList.remove('kiosk-route-anim','kiosk-shell-exit');panel.style.transform='';panel.style.animation='';panel.style.willChange='';if(header){header.style.transform='';header.style.animation='';header.style.willChange='';header.style.opacity='';}applyRender();const welcome=document.querySelector('#app main.welcome-landing');if(!welcome){done();return;}welcome.classList.add('welcome-settled');kioskRouteEnterStart(welcome,true,false,done);};shell.classList.add('kiosk-route-anim','kiosk-shell-exit');kioskAnimOnce(panel,'kiosk-card-exit-bottom',420,finishExit);if(header)kioskAnimOnce(header,shell.classList.contains('staff-shell')?'kiosk-card-exit-bottom':'kiosk-header-exit-top',340,finishExit);}
function stopStationClock(){if(stationClockTimer){clearInterval(stationClockTimer);stationClockTimer=null;}}
let stationClockTimer=null;
function syncStationClocks(){
 const {dateShort,time,iso}=stationClockParts();
 const welcome=$('.welcome-clock');
 if(welcome){
  const {time:wTime,date,iso:wIso}=welcomeClockParts();
  const t=welcome.querySelector('time'),d=welcome.querySelector('.welcome-clock-date');
  if(t){t.textContent=wTime;t.setAttribute('datetime',wIso);}
  if(d)d.textContent=date;
 }
 const station=$('.station-clock');
 if(station){
  const dEl=station.querySelector('.station-clock-date'),tEl=station.querySelector('.station-clock-time');
  if(dEl){dEl.textContent=dateShort;dEl.setAttribute('datetime',iso);}
  if(tEl){tEl.textContent=time;tEl.setAttribute('datetime',iso);}
 }
 syncStationStatus();
}
function syncStationStatus(){
 const unit=$('#station-status-unit');
 if(!unit)return;
 const ready=state.deviceReady,label=stationUnitStatusLabel(ready);
 unit.setAttribute('aria-label',label);
 unit.classList.toggle('is-offline',!ready);
 const chip=unit.querySelector('.station-unit-chip');
 if(chip){chip.classList.toggle('station-unit-chip--quiet',ready);chip.classList.toggle('station-unit-chip--alarm',!ready);}
 const dot=unit.querySelector('.station-unit-dot');
 if(dot)dot.classList.toggle('offline',!ready);
 const chipLabel=unit.querySelector('.station-unit-label');
 if(chipLabel)chipLabel.textContent=stationUnitStatusChipCopy(ready);
}
function stopWelcomeClock(){stopStationClock();}
function startWelcomeClock(){
 stopStationClock();
 if(kioskFrameHeaderRoutes()||shellUsesStationChrome()){
  syncStationClocks();
  stationClockTimer=setInterval(()=>{
   if(!kioskFrameHeaderRoutes()&&!shellUsesStationChrome()){stopStationClock();return;}
   if(!$('.welcome-clock')&&!$('.station-clock')){stopStationClock();return;}
   syncStationClocks();
  },1000);
 }
}
function clearStationSignInTimers(){const s=state.stationSignIn;if(!s)return;if(s.pollTimer){clearTimeout(s.pollTimer);s.pollTimer=null;}if(s.successTimer){clearTimeout(s.successTimer);s.successTimer=null;}s.successScheduled=false;}
function stationSignInStartPoll(defaultPersonId){const s=state.stationSignIn;if(!s||s.pollTimer)return;if(!s.pendingPersonId&&defaultPersonId)s.pendingPersonId=defaultPersonId;s.pollTimer=setTimeout(()=>{s.pollTimer=null;if(state.nav!=='member-sign-in'||!state.stationSignIn)return;commitIdentity({actor:'member',id:s.pendingPersonId||'alex'});},2000);}
function stationSignInAfterRender(){
 const s=state.stationSignIn;
 if(state.nav==='staff-sign-in'&&state.staffSignIn?.step==='pick')$('#clinician-select')?.focus({preventScroll:true});
 if(state.nav!=='member-sign-in'||!s)return;
 if(s.step==='waiting')stationSignInStartPoll('alex');
 if(s.step==='identity'){$('#member-last')?.focus({preventScroll:true});if(typeof stationSignInWireDobInputs==='function')stationSignInWireDobInputs(document);}
 if(s.step==='member-id')$('#member-id')?.focus({preventScroll:true});
}
function currentAngles(){return Array.from({length:state.setup.positions},(_,i)=>i*360/state.setup.positions);}
function directionLabel(angle){return ({0:'Forward',45:'Forward right',90:'Right',135:'Back right',180:'Back',225:'Back left',270:'Left',315:'Forward left'})[angle] || `${angle}°`;}
function points(values,cx=180,cy=177,radius=116){return values.map((value,i)=>{const a=(i*360/values.length-90)*Math.PI/180;return `${cx+Math.cos(a)*radius*value/100},${cy+Math.sin(a)*radius*value/100}`;}).join(' ');}
// A fixed overhead orientation reference. Movement changes; the person's facing does not.
function personOrientation(cx,cy,scale=1){return `<g class="person-orientation" transform="translate(${cx} ${cy}) scale(${scale})" aria-hidden="true" pointer-events="none">
 <path class="orientation-ear" d="M-23-7C-31-10-31 10-23 10M23-7C31-10 31 10 23 10"/>
 <path class="orientation-head" d="M-5-30L0-40L5-30C17-28 23-16 23-2V5C23 23 14 34 0 34S-23 23-23 5V-2C-23-16-17-28-5-30Z"/>
 </g>`;}
function directionMap({count=4,active=null,completed=[],mini=false,percent=80,live=false}={}){
 const cx=150,cy=147,r=91,angles=Array.from({length:count},(_,i)=>i*360/count);
 return `<svg class="direction-map ${mini?'movement-mini':''} ${live?'live-map':''}" viewBox="0 0 300 290" role="img" aria-label="${count} directions. Person viewed from above, facing forward toward 0 degrees${active!==null?', current movement direction '+active+' degrees':''}">
 ${[.25,.5,.75,1].map(scale=>`<circle cx="${cx}" cy="${cy}" r="${r*scale}" fill="none" stroke="var(--plot-grid)" stroke-width="${scale===1?1:.65}"/>`).join('')}
 ${active===null?`<polygon points="${points(Array(count).fill(percent),cx,cy,r)}" fill="var(--plot-fill)" stroke="var(--plot)" stroke-width="1.5"/>`:''}
 ${angles.map(a=>{const rad=(a-90)*Math.PI/180,x=cx+Math.cos(rad)*r,y=cy+Math.sin(rad)*r,lx=cx+Math.cos(rad)*(r+29),ly=cy+Math.sin(rad)*(r+29);const selected=a===active,done=completed.includes(a);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${selected?'var(--signal)':'var(--plot-grid)'}" stroke-width="${selected?2:1}"/><circle cx="${x}" cy="${y}" r="${selected?7:3.5}" fill="${selected?'var(--signal)':done?'var(--plot)':'var(--surface)'}" stroke="${selected?'var(--signal)':'var(--plot-reference)'}" stroke-width="1.4"/><text class="angle-label" x="${lx}" y="${ly+4}" text-anchor="middle" style="${selected?'fill:var(--signal);font-weight:600':''}">${a===0?'0° · Forward':a+'°'}</text>`}).join('')}
 ${personOrientation(cx,cy,.8)}
 ${live?'<circle id="live-motion-dot" cx="150" cy="75" r="5" fill="var(--signal)"/>':''}</svg>`;
}
function radar(values,compare=true,type='strength'){
 const baseline=type==='rom'?[64,73,67,74,66,72,68,70]:[68,76,69,74,67,72,70,73];
 return `<svg class="radar-chart" viewBox="0 0 360 350" role="img" aria-label="Illustrative directional ${protocols[type].metric.toLowerCase()} chart${compare?', current session compared with previous session':''}">
 ${[25,50,75,100].map(p=>`<polygon points="${points(Array(values.length).fill(p))}" fill="none" stroke="var(--plot-grid)" stroke-width="1"/>`).join('')}
 ${values.map((v,i)=>{const a=(i*360/values.length-90)*Math.PI/180;return `<line x1="180" y1="177" x2="${180+Math.cos(a)*116}" y2="${177+Math.sin(a)*116}" stroke="var(--plot-grid)"/><text x="${180+Math.cos(a)*145}" y="${181+Math.sin(a)*145}" text-anchor="middle" fill="var(--muted)" font-size="16">${i*360/values.length}°</text>`;}).join('')}
 ${compare?`<polygon points="${points(baseline.filter((_,i)=>values.length===8||i%2===0))}" fill="var(--plot-fill)" stroke="var(--plot-reference)" stroke-width="1.7" stroke-dasharray="5 4"/>`:''}
 <polygon points="${points(values)}" fill="var(--plot-fill)" stroke="var(--plot)" stroke-width="2.2"/>
 ${values.map((v,i)=>{const a=(i*360/values.length-90)*Math.PI/180;return `<circle cx="${180+Math.cos(a)*116*v/100}" cy="${177+Math.sin(a)*116*v/100}" r="3.5" fill="var(--plot)"/>`;}).join('')}
 ${personOrientation(180,177,.85)}</svg>`;
}
function assetUrl(path){return new URL(path,document.baseURI).href;}
function fullBrand(){return `<img class="full-brand" src="${assetUrl('assets/kinmetrix-full.svg')}" width="1063" height="252" alt="Kinmetrix">`;}
function sidebarWordmark(){
 const team=teamSettings(),mark=assetUrl(team.logo||'assets/team-northside.png'),name=escapeHTML(team.name);
 return `<div class="wordmark" role="img" aria-label="${name}"><img class="brand-mark" src="${mark}" alt="" width="32" height="32" decoding="async"><span class="brand-text"><span class="brand-text-inner">${name}</span></span></div>`;
}
function brand(full=false){if(full)return fullBrand();return sidebarWordmark();}
function appRootView(){
 if(state.nav==='device')return shell();
 if(state.nav==='member-sign-in')return memberSignInView();
 if(state.nav==='staff-sign-in')return staffSignInView();
 if(state.nav==='welcome')return welcomeView();
 if(state.stage&&state.stage!=='team-assessment-edit')return sessionView();
 return shell();
}
function signInBackdropMarkup(inner){return `<div class="sign-in-backdrop" aria-hidden="true">${inner}</div>`;}
function signInKioskShell(classExtra,coreInner,dimFrame=false){return `<main class="${welcomeLandingMainClass(classExtra)} kiosk-sign-in-chrome screen day" ${welcomeLandingFrameAttrs()}>${signInBackdropMarkup(welcomeFramePhotoLayers(dimFrame))}<div class="kiosk-stage"><div class="day-shell"><div class="day-core">${coreInner}</div></div>${kioskSignInFrameFooterMarkup()}</div></main>`;}
const signInMotionPrev={nav:'welcome',step:null,staffStep:null};
const signInKioskNav=n=>'welcome'===n||'member-sign-in'===n||'staff-sign-in'===n;
function currentSignInStep(){if(state.nav==='member-sign-in')return state.stationSignIn?.step??null;if(state.nav==='staff-sign-in')return state.staffSignIn?.step??null;return null;}
const signInMemberStepDepth={identity:1,'member-id':1,scan:1,waiting:2,confirm:2,success:3};
const signInMemberPeerOrder=['identity','member-id','scan'];
function signInMemberStepDirection(prevStep,nextStep){const from=signInMemberStepDepth[prevStep]??1,to=signInMemberStepDepth[nextStep]??1;if(to>from)return 'forward';if(to<from)return 'back';const pi=signInMemberPeerOrder.indexOf(prevStep),ni=signInMemberPeerOrder.indexOf(nextStep);if(pi>=0&&ni>=0&&ni!==pi)return ni>pi?'forward':'back';return 'forward';}
function signInMotionDirection(){const nextNav=state.nav,nextStep=currentSignInStep(),nextStaff=state.staffSignIn?.step,p=signInMotionPrev;if(!signInKioskNav(p.nav)||!signInKioskNav(nextNav))return null;if(p.nav!==nextNav){const order={welcome:0,'member-sign-in':1,'staff-sign-in':2};return order[nextNav]>order[p.nav]?'forward':'back';}if(p.nav==='member-sign-in'&&nextNav==='member-sign-in'&&p.step!==nextStep)return signInMemberStepDirection(p.step,nextStep);if(p.nav==='staff-sign-in'&&nextNav==='staff-sign-in'&&p.staffStep!==nextStaff)return nextStaff==='pin'?'forward':'back';return null;}
function signInKioskCrossNav(prevNav,nextNav){return prevNav==='member-sign-in'&&nextNav==='staff-sign-in'||prevNav==='staff-sign-in'&&nextNav==='member-sign-in';}
function signInMotionScope(dir){if(!dir)return null;if(signInKioskCrossNav(signInMotionPrev.nav,state.nav))return 'cross';if(signInMotionPrev.nav===state.nav&&(signInMotionPrev.nav==='member-sign-in'||signInMotionPrev.nav==='staff-sign-in'))return 'step';return 'route';}
function syncSignInMotionPrev(){signInMotionPrev.nav=state.nav;signInMotionPrev.step=currentSignInStep();signInMotionPrev.staffStep=state.staffSignIn?.step??null;}
function kioskAnimName(e,prefix){const names=typeof e?.animationName==='string'?e.animationName.split(',').map(s=>s.trim()):[];return names.some(n=>n.includes(prefix));}
function kioskAnimOnce(node,prefix,ms,fn){if(!node){fn();return;}let settled=false;const finish=e=>{if(e&&e.target!==node)return;if(e&&!kioskAnimName(e,prefix))return;if(settled)return;settled=true;node.removeEventListener('animationend',finish);clearTimeout(timer);fn();};const timer=setTimeout(()=>finish(),ms);node.addEventListener('animationend',finish);}
function kioskRouteEnterCleanup(nextMain,enterNode,enteringCard){nextMain?.classList.remove('kiosk-route-anim','kiosk-welcome-enter-pending','kiosk-card-enter-pending','kiosk-welcome-enter','kiosk-card-enter');if(enterNode){enterNode.style.transform='';enterNode.style.animation='';enterNode.style.willChange='';}if(enteringCard){const footer=nextMain?.querySelector('.kiosk-stage > .station-footer');if(footer){footer.style.transform='';footer.style.animation='';footer.style.willChange='';footer.style.opacity='';}}}
function memberSignInHeadMarkup(s){const methods=walkUpMethods();const backAction=s.step==='waiting'?'member-signin-cancel-wait':s.step==='confirm'?'member-signin-reject-match':s.step==='scan'&&methods.nameDob?'member-signin-use-identity':s.step==='scan'&&methods.memberId?'member-signin-use-member-id':'member-signin-back-welcome';const showBack=s.step!=='success';const staffDoor=`<button type="button" class="staff-door" data-action="staff-entry">${icon('lock')}<span>Staff access</span></button>`;return `<header class="day-head">${showBack?`<button type="button" class="text-back" data-action="${backAction}">Back</button>`:'<span></span>'}${showBack?staffDoor:'<span></span>'}</header>`;}
function memberSignInPaneMarkup(s){return `<div class="sign-in-pane-slide">${memberSignInHeadMarkup(s)}${stationSignInStepContent(s)}</div>`;}
function memberSignInView(){const s=state.stationSignIn||{step:stationSignInDefaultStep(),pairToken:stationSignInPairToken()};if(!state.stationSignIn)state.stationSignIn=s;return signInKioskShell(' member-sign-in',memberSignInPaneMarkup(s));}
function animateKioskSignInCrossNav(dir,applyRender,done){const main=document.querySelector('#app main.member-sign-in, #app main.staff-sign-in');const pane=main?.querySelector('.sign-in-pane-slide');if(!pane){applyRender();syncSignInMotionPrev();done();return;}const exit=dir==='back'?'kiosk-step-exit-back':'kiosk-step-exit-forward';pane.classList.add(exit);kioskAnimOnce(pane,'kiosk-step-exit',280,()=>{pane.classList.remove(exit);applyRender();syncSignInMotionPrev();const nextPane=document.querySelector('#app main.member-sign-in .sign-in-pane-slide, #app main.staff-sign-in .sign-in-pane-slide');if(!nextPane){stationSignInAfterRender();done();return;}const enter=dir==='back'?'kiosk-step-enter-back':'kiosk-step-enter-forward';nextPane.classList.add(enter);kioskAnimOnce(nextPane,'kiosk-step-enter',320,()=>{nextPane.classList.remove(enter);stationSignInAfterRender();done();});});}
function patchKioskSignInStep(dir,done){const main=document.querySelector('#app main.member-sign-in, #app main.staff-sign-in');const host=main?.querySelector('.sign-in-step-host');const head=main?.querySelector('.day-head');if(!main||!host||!head){syncSignInMotionPrev();done();return;}const exit=dir==='back'?'kiosk-step-exit-back':'kiosk-step-exit-forward';host.classList.add(exit);kioskAnimOnce(host,'kiosk-step-exit',280,()=>{host.classList.remove(exit);if(state.nav==='member-sign-in'){const s=state.stationSignIn;head.outerHTML=memberSignInHeadMarkup(s);host.outerHTML=stationSignInStepContent(s);}else{const s=state.staffSignIn;head.outerHTML=staffSignInHeadMarkup();host.outerHTML=staffSignInStepMarkup(s);}syncSignInMotionPrev();const next=main.querySelector('.sign-in-step-host');const enter=dir==='back'?'kiosk-step-enter-back':'kiosk-step-enter-forward';next.classList.add(enter);kioskAnimOnce(next,'kiosk-step-enter',320,()=>{next.classList.remove(enter);stationSignInAfterRender();done();});});}
function kioskRouteEnterStart(nextMain,enteringWelcome,enteringCard,done){if(enteringWelcome)nextMain.classList.add('welcome-settled');const enterNode=enteringWelcome?nextMain.querySelector('.welcome-monument'):enteringCard?nextMain.querySelector('.day-core'):null;if(!enterNode){kioskRouteEnterCleanup(nextMain,null,false);done();return;}const enterPrefix=enteringWelcome?'welcome-monument-route-enter':'kiosk-card-enter-bottom';const pending=enteringWelcome?'kiosk-welcome-enter-pending':'kiosk-card-enter-pending';const active=enteringWelcome?'kiosk-welcome-enter':'kiosk-card-enter';nextMain.classList.add('kiosk-route-anim',pending);requestAnimationFrame(()=>{nextMain.classList.remove(pending);nextMain.classList.add(active);kioskAnimOnce(enterNode,enterPrefix,enteringCard?560:480,()=>{kioskRouteEnterCleanup(nextMain,enterNode,enteringCard);done();});});}
function animateKioskStageRoute(main,dir,applyRender,done){const toNav=state.nav;if(!main){applyRender();syncSignInMotionPrev();done();return;}const leavingWelcome=signInMotionPrev.nav==='welcome';const leavingCard=signInMotionPrev.nav==='member-sign-in'||signInMotionPrev.nav==='staff-sign-in';const exitNode=leavingWelcome?main.querySelector('.welcome-monument'):leavingCard?main.querySelector('.day-core'):null;const exitPrefix=leavingWelcome?'welcome-monument-exit':'kiosk-card-exit-bottom';if(!exitNode){applyRender();syncSignInMotionPrev();done();return;}main.classList.add('kiosk-route-anim',leavingWelcome?'kiosk-welcome-exit':'kiosk-card-exit');kioskAnimOnce(exitNode,exitPrefix,leavingWelcome?400:420,()=>{main.classList.remove('kiosk-welcome-exit','kiosk-card-exit','kiosk-route-anim');applyRender();syncSignInMotionPrev();const nextMain=document.querySelector('#app main.welcome-landing');if(!nextMain){done();return;}const enteringWelcome=toNav==='welcome';const enteringCard=toNav==='member-sign-in'||toNav==='staff-sign-in';if(enteringWelcome)nextMain.classList.add('welcome-settled');kioskRouteEnterStart(nextMain,enteringWelcome,enteringCard,done);});}
function render(){
 const main=document.querySelector('#app main');
 const pane=document.querySelector('.pulse-scroll-body');
 const keepPane=pane&&((state.nav==='pulse'&&main?.classList.contains('pulse-proto'))||(typeof isTeamHubNav==='function'&&isTeamHubNav()&&main?.classList.contains('team-hub-layout')));
 const paneScroll=keepPane?pane.scrollTop:null;
 const motionDir=signInMotionDirection();
 const motionScope=signInMotionScope(motionDir);
 const motionReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const motionOn=motionScope&&!motionReduced;
 const shellHandoffMotion=kioskShellHandoffMotionOn();
 const kioskMain=main?.classList.contains('welcome-landing')?main:null;
 const handoffKioskToShell=shellHandoffMotion&&signInKioskNav(signInMotionPrev.nav)&&navShowsAppShell(state.nav);
 const handoffShellToWelcome=shellHandoffMotion&&navShowsAppShell(signInMotionPrev.nav)&&state.nav==='welcome';
 const applyRender=()=>{
  $('#app').innerHTML = appRootView();
  renderOverlay();
  if(typeof placeSetupValuePopover==='function')placeSetupValuePopover();
  syncRepChartLayout();
  if(state.stage==='live'&&isMovementMode(state.setup.type))modeUpdateLive();
  if(state.nav==='find'&&!state.helpArticle&&!state.overlay) focusFindInput();
  if(state.nav==='pulse'&&typeof teamOverviewUI==='function'){
   if(typeof pulseRangePickerTeardown==='function'&&!teamOverviewUI().rangePickerOpen) pulseRangePickerTeardown();
   if(typeof pulseRangePickerAfterRender==='function'&&teamOverviewUI().rangePickerOpen) pulseRangePickerAfterRender();
   if(typeof pulseChartBucketPopoverTeardown==='function'&&!teamOverviewUI().activityChartBucketOpen) pulseChartBucketPopoverTeardown();
   if(typeof pulseChartBucketPopoverAfterRender==='function'&&teamOverviewUI().activityChartBucketOpen) pulseChartBucketPopoverAfterRender();
   if(typeof pulseHeadScrollAfterRender==='function') pulseHeadScrollAfterRender();
  }
  const body=document.querySelector('.pulse-scroll-body');
  if(body&&paneScroll!=null) body.scrollTop=paneScroll;
  stationSignInAfterRender();
  startWelcomeClock();
  syncStationStatus();
  if(typeof syncRosterSelectAllControl==='function')syncRosterSelectAllControl();
 };
 if(motionOn&&motionScope==='step'&&kioskMain&&(kioskMain.classList.contains('member-sign-in')||kioskMain.classList.contains('staff-sign-in'))&&signInMotionPrev.nav===state.nav){
  patchKioskSignInStep(motionDir,()=>{syncSignInMotionPrev();});
  return;
 }
 if(motionOn&&motionScope==='cross'&&kioskMain&&signInKioskCrossNav(signInMotionPrev.nav,state.nav)){
  animateKioskSignInCrossNav(motionDir,applyRender,()=>{syncSignInMotionPrev();});
  return;
 }
 if(motionOn&&motionScope==='route'&&kioskMain&&signInKioskNav(signInMotionPrev.nav)&&signInKioskNav(state.nav)){
  animateKioskStageRoute(kioskMain,motionDir,applyRender,()=>{});
  return;
 }
 if(handoffKioskToShell&&kioskMain&&(kioskMain.classList.contains('member-sign-in')||kioskMain.classList.contains('staff-sign-in'))){
  animateKioskSignInToShellHandoff(kioskMain,applyRender,()=>{syncSignInMotionPrev();});
  return;
 }
 if(handoffShellToWelcome){
  const shell=document.querySelector('#app .templates-layered-shell');
  if(shell){
   animateAppShellToWelcomeHandoff(shell,applyRender,()=>{syncSignInMotionPrev();});
   return;
  }
 }
 applyRender();
 syncSignInMotionPrev();
}
function focusFindInput(){
 const input=$('#roster-search');
 if(!input)return;
 input.focus({preventScroll:true});
 const end=input.value.length;
 try{input.setSelectionRange(end,end);}catch{}
}
function staffNavActive(nav,origin){if(isTeamHubNav()||nav==='device')return 'settings';if(nav==='people')return origin==='team'||origin==='programs'||origin==='settings'?'find':origin||'find';if(nav==='find')return 'find';return nav;}
function shellMainView(){if(isTeamHubNav())return teamHubPage();if(state.nav==='device')return typeof devicePage==='function'?devicePage():peopleView();if(state.nav==='pulse')return pulsePage();if(state.nav==='roster')return rosterPage();if(state.nav==='programs')return programsPage();if(state.nav==='find')return state.helpArticle?helpArticleView():globalFindView();return peopleView();}
function shell(){
 const c=clinician(),staff=state.actor==='coach',settingsOpen=staff&&(isTeamHubNav()||state.nav==='device'),active=staffNavActive(state.nav,state.memberOrigin);
 const main=`<div class="shell-main">${shellMainView()}</div>`;
 const shellAttrs=typeof appearanceShellExtraAttrs==='function'?appearanceShellExtraAttrs():'data-frame-bg="preset-studio"';
 const frameBackdrop=typeof appearanceShellBackdropMarkup==='function'?appearanceShellBackdropMarkup():'';
 if(!staff)return `<div class="app-shell member-shell templates-layered-shell" ${shellAttrs}>${frameBackdrop}${stationHeaderMarkup()}${main}</div>`;
 return `<div class="app-shell staff-shell templates-layered-shell" ${shellAttrs}>${frameBackdrop}${stationStatusBarMarkup()}${main}${stationStaffHeaderMarkup(active,settingsOpen,c)}</div>`;
}
function peopleView(){
 if(state.actor==='coach'&&!person())return globalFindView();
 const name=person()?.name||'Member workspace';
 const chromeHost=person()&&state.actor==='coach';
 return `<main class="workspace member-workspace templates-hub staff-single-pane${chromeHost?' member-chrome-host':''}"><div class="settings-hub-pane pulse-layout" aria-label="${escapeHTML(name)}">${person()?memberView():''}</div></main>`;
}
const GLOBAL_FIND_DESTINATIONS = [
 {kind:'template',label:'Assessments',subtitle:'Team assessment protocol and defaults',keywords:'assessments protocol isometric',library:'assessments'},
 {kind:'template',label:'Session templates',subtitle:'Shared session setups',keywords:'session templates esession setup',library:'sessions'},
 {kind:'template',label:'Program templates',subtitle:'Multi-day session plans',keywords:'program templates plans assign',library:'programs'},
 {kind:'settings',label:'Team',subtitle:'Clinic name shown on this station',keywords:'station team name clinic',section:'clinic'},
 {kind:'settings',label:'Preferences',subtitle:'Units and appearance for this team',keywords:'preferences unit appearance theme',section:'preferences'},
 {kind:'settings',label:'Device',subtitle:'Connection, calibration, and help',keywords:'device calibration firmware serial',section:'device'},
 {kind:'settings',label:'User setup',subtitle:'Fields collected for new members',keywords:'onboarding user setup new user fields',section:'onboarding'},
 {kind:'settings',label:'Waiver',subtitle:'Policy and on-file signatures',keywords:'waiver consent sign signature',section:'waiver'},
 {kind:'settings',label:'Staff access',subtitle:'Member sign-in, station access, and staff jobs',keywords:'staff access members jobs assign admin walk-up sign in member id',section:'staff-access'},
 {kind:'template',label:'Session plan',subtitle:'Follow-up cadence after assessment',keywords:'session plan follow up cadence',library:'sessions',sessionTab:'session-plan'}
];
const HELP_ARTICLE={
 title:'Search the workspace.',
 paragraphs:[
  'Search the workspace to find a member in the clinic workspace.',
  'Matches are listed under the field. Open a member to go to their record.',
  'This article opens from the Help result when your search matches the title or these words.'
 ]
};
function helpArticleWords(){return `${HELP_ARTICLE.title} ${HELP_ARTICLE.paragraphs.join(' ')}`.toLowerCase().match(/[a-z0-9]+/g)||[];}
function helpArticleMatches(terms){
 if(state.pendingSetup||!terms.length)return false;
 const words=new Set(helpArticleWords());
 return terms.every(term=>words.has(String(term).toLowerCase().replace(/[^a-z0-9]/g,'')));
}
function globalFindModel(){
 const permitted=visiblePeople(),query=state.search.trim().toLowerCase(),terms=query?query.split(/\s+/).filter(Boolean):[];
 const members=query?permitted.filter(p=>terms.every(term=>p.name.toLowerCase().includes(term))):[];
 const destinations=GLOBAL_FIND_DESTINATIONS.filter(item=>{
  const cardId=item.kind==='template'?item.library:item.section;
  if(cardId&&typeof settingsHubCardVisible==='function'&&!settingsHubCardVisible(cardId))return false;
  if(!query)return true;
  const hay=`${item.label} ${item.subtitle} ${item.keywords}`.toLowerCase();
  return terms.every(term=>hay.includes(term));
 });
 const showDestinations=!!query;
 const destHits=showDestinations?destinations:[];
 const help=helpArticleMatches(terms);
 const total=members.length+destHits.length+(help?1:0);
 const label=query?`${total} ${total===1?'match':'matches'}`:'';
 return {members,destinations:destHits,help,query,label};
}
function globalFindRows(){
 const {members,destinations,help,query}=globalFindModel();
 const parts=[];
 if(members.length){parts.push(`<div class="finder-results" role="list" aria-label="Members">${members.map(p=>`<div class="finder-person" role="listitem">${photoAvatar(p)}<button class="finder-person-open" data-action="select-person" data-id="${p.id}"><span class="finder-person-name"><strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(memberStaffNames(p)||'Staff')} · ${state.history.some(h=>h.personId===p.id)?'Last visit Today':p.last?'Last visit '+p.last:'First visit'}</small></span><span class="finder-person-status">${p.last?p.status:''}</span>${icon('chevron')}</button></div>`).join('')}</div>`);}
 if(help){parts.push(`<div class="finder-help" role="list" aria-label="Help"><div role="listitem"><button type="button" class="finder-help-open" data-action="open-help-article"><span class="finder-person-name"><strong>${escapeHTML(HELP_ARTICLE.title)}</strong><small>Help</small></span>${icon('chevron')}</button></div></div>`);}
 if(destinations.length){parts.push(`<section class="finder-group" aria-label="Templates and settings"><h2 class="finder-group-title">Templates and settings</h2><div class="finder-destinations" role="list">${destinations.map(item=>`<button type="button" class="finder-destination" role="listitem" data-action="global-find-open" data-find-kind="${item.kind}" data-find-library="${item.library||''}" data-find-section="${item.section||''}" data-find-session-tab="${item.sessionTab||''}"><span class="finder-destination-main"><strong>${escapeHTML(item.label)}</strong><small>${escapeHTML(item.subtitle)}</small></span>${icon('chevron')}</button>`).join('')}</div></section>`);}
 if(!parts.length&&query)return `<div class="finder-no-results"><h2>No matches for “${escapeHTML(state.search.trim())}”</h2><p>Try a member name, template type, or setting such as user setup or waiver.</p>${button('Clear search','clear-people-search','small-button')}</div>`;
 if(!parts.length&&!query)return '';
 return parts.join('');
}
function finderTeamMark(){
 const team=teamSettings(),mark=assetUrl(team.logo||'assets/team-northside.png'),name=escapeHTML(team.name);
 return `<div class="finder-team-mark" role="img" aria-label="${name}"><img class="finder-team-logo" src="${mark}" alt="" width="56" height="56" decoding="async"><span class="finder-team-name">${name}</span></div>`;
}
function finderHeadingMarkup(pending,prompt){
 if(pending)return `<div class="finder-heading finder-heading-pending"><h1>${prompt}</h1></div>`;
 return `<div class="finder-heading"><div class="finder-brand">${finderTeamMark()}</div></div>`;
}
function boardPaneShell(inner, extraBodyClass=''){
 return `<div class="pulse-scroll-clip"><div class="pulse-scroll-mask"><div class="pulse-scroll-body${extraBodyClass?` ${extraBodyClass}`:''}">${inner}</div></div></div>`;
}
function globalFindView(){const pending=state.pendingSetup,prompt=pending?`Choose who will use ${protocols[pending.type].name.toLowerCase()} ${pending.purpose==='assessment'?'assessment':'session'}.`:'';const model=globalFindModel();const idle=!state.search.trim();const status=model.label?`<span id="finder-status" role="status" aria-live="polite">${model.label}</span>`:'';const cancelPending=pending?`<button class="text-button" data-action="cancel-pending-protocol">Cancel protocol selection</button>`:'';const finderTools=[status,cancelPending].filter(Boolean).join('');const toolsMarkup=finderTools?`<div class="finder-tools">${finderTools}</div>`:'';const inner=`<section class="finder-content">${finderHeadingMarkup(pending,prompt)}<label class="sr-only" for="roster-search">Search clinic</label><div class="search-wrap finder-search">${icon('search')}<input id="roster-search" type="search" placeholder="Members, templates, settings, docs…" value="${escapeHTML(state.search)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-controls="global-find-results"><button class="icon-button finder-clear" data-action="clear-people-search" aria-label="Clear search" ${state.search?'':'hidden'}>${icon('close')}</button></div>${toolsMarkup}<div id="global-find-results">${globalFindRows()}</div></section>`;return `<main class="people-finder templates-hub staff-single-pane"><div class="settings-hub-pane pulse-layout" aria-label="Find">${boardPaneShell(inner, idle?'is-finder-idle':'is-finder-active')}</div></main>`;}
function helpArticleView(){return `<main class="people-finder help-article templates-hub staff-single-pane"><div class="settings-hub-pane pulse-layout" aria-label="${escapeHTML(HELP_ARTICLE.title)}">${boardPaneShell(`${breadcrumbBar([{label:'Find',action:'close-help-article'}])}<article class="help-article-sheet"><h1>${escapeHTML(HELP_ARTICLE.title)}</h1>${HELP_ARTICLE.paragraphs.map(paragraph=>`<p>${escapeHTML(paragraph)}</p>`).join('')}</article>`)}</div></main>`;}
function showMemberProgress(){state.nav='people';state.tab='overview';state.search='';state.helpArticle=false;render();window.scrollTo(0,0);}
function showGlobalFind(){if(state.actor==='member'){showMemberProgress();return;}state.nav='find';state.memberOrigin='find';state.search='';state.helpArticle=false;state.personId=null;render();window.scrollTo(0,0);}
function showPeopleFinder(){showGlobalFind();}
function updatePeopleResults(){const model=globalFindModel();const slot=$('#global-find-results');if(slot)slot.innerHTML=globalFindRows();const status=$('#finder-status');if(status)status.textContent=model.label;const clear=$('.finder-clear');if(clear)clear.hidden=!state.search;const body=$('.people-finder .pulse-scroll-body');if(body){const idle=!state.search.trim();body.classList.toggle('is-finder-idle',idle);body.classList.toggle('is-finder-active',!idle);}}
function openGlobalFindTarget(el){
 const kind=el.dataset.findKind;
 if(kind==='template'){const library=el.dataset.findLibrary||'assessments';visitTeamHub(library);const patch={library,libraryFocus:library==='assessments'?'assessments':library,tab:'templates'};if(el.dataset.findSessionTab==='session-plan')patch.sessionTab='session-plan';Object.assign(directoryUI().programs,patch);render();return;}
 if(kind==='settings')visitTeamHub(el.dataset.findSection||'station');
}
function memberView(){return memberWorkspaceView();}
function profileView(){return memberProfileView();}
function beginSetup(purpose='assessment',type='strength',continuing=false){
 if(state.actor==='coach'&&!hasJob('run-sessions'))return;
 if(!sessionModeKeys(purpose).includes(type))return;
 if(!person()){state.pendingSetup={purpose,type,continuing};state.nav='find';state.memberOrigin='find';state.search='';state.helpArticle=false;render();window.scrollTo(0,0);return;}
 if(gateWaiver({kind:'setup',purpose,type,continuing}))return;
 const program=continuing?memberPrograms().find(p=>p.id===continuing):null;
 const teamProto=purpose==='assessment'&&!program&&type!=='rom'?teamAssessmentConfig():null;
 const teamRom=purpose==='assessment'&&!program&&type==='rom'?teamRomConfig():null;
 const setupType=program?.type||type;
 stopTimer();state.stage='setup';state.reportReturnTab=state.tab==='programs'?'programs':'overview';state.session=null;state.result=null;
 state.setup={purpose,type:setupType,holdStyle:setupType==='strength'?(program?.holdStyle||teamProto?.holdStyle||'timed'):undefined,holdSeconds:setupType==='strength'?(program?.holdSeconds??teamProto?.holdSeconds):undefined,positions:program?.positions||(setupType==='rom'?teamRom?.positions:teamProto?.positions)||4,reps:program?.reps||(setupType==='rom'?1:teamProto?.reps)||3,weight:person().target??teamProto?.weight??8,accepted:false,angle:0,isokTab:'session',tiltOverrides:{},forceEdited:false,continuing:!!program,programId:program?.id,programName:program?.name,programSession:program?program.completed+1:null,programTotal:program?.total,rangePercent:setupType==='rom'?undefined:clampSessionRangePercent(program?.rangePercent??teamProto?.rangePercent??50)};
 if(teamRom&&!program){
  state.setup.romStillOn=teamRom.romStillOn;state.setup.romStill=teamRom.romStill;state.setup.romDropOn=teamRom.romDropOn;state.setup.romDrop=teamRom.romDrop;state.setup.challenge=teamRom.challenge;state.setup.challengeFor='rom';
 }
 if(teamProto&&!program&&!hasRomMap()){
  const kind=setupTiltKind(setupType);
  state.setup.tiltOverrides??={};
  state.setup.tiltOverrides[setupType]??={};
  const angles=[0,45,90,135,180,225,270,315].slice(0,teamProto.positions===8?8:4);
  const teamTilts=teamProto.tiltOverrides?.[setupType];
  angles.forEach(angle=>{const custom=teamTilts?.[angle];state.setup.tiltOverrides[setupType][angle]=custom?{...custom}:kind==='fixed'?{start:teamProto.tiltStart}:{start:teamProto.tiltStart,end:teamProto.tiltEnd};});
 }
 state.overlay=null;initializeProgramTargets(program);render();window.scrollTo(0,0);
}
function sessionView(){if(state.stage==='session-plan')return sessionPlanView();const p=person();const subtitle=state.stage==='review'?'Session results':state.actor==='coach'?'With '+clinician().name:'Your session';const headerActions=state.stage==='setup'?`<div class="button-row"><span class="station-indicator"><span class="status-dot ${state.deviceReady?'':'offline'}"></span>${state.deviceReady?'Device ready':'Device unavailable'}</span></div>`:'';return `<div class="session-page stage-${state.stage}">${sessionBreadcrumbs()}<header class="session-header"><div class="session-person">${state.stage==='live'?avatar(p):photoAvatar(p)}<div><strong>${escapeHTML(p.name)}</strong><small>${subtitle}</small></div></div>${headerActions}</header>${state.stage==='live'?`<div class="session-progress" role="progressbar" aria-label="Session completion" aria-valuemin="0" aria-valuemax="${state.session.total}" aria-valuenow="${state.session.completed.length}"><span style="width:${state.session.completed.length/state.session.total*100}%"></span></div>`:''}<main class="session-content">${state.stage==='setup'?setupView():state.stage==='live'?liveView():reviewView()}</main></div>`;}

function liveView(){
 if(isMovementMode(state.setup.type))return modeLiveView();const s=state.session,pr=protocols[state.setup.type],angle=s.angles[Math.floor(s.completed.length/state.setup.reps)]??s.angles.at(-1),rep=s.completed.length%state.setup.reps+1,completedAngles=s.angles.filter((a,i)=>s.completed.length>=(i+1)*state.setup.reps),last=s.completed.at(-1),rest=s.phase==='rest';
 const heading=s.phase==='ready'?'Ready when you are.':rest?'Rep complete. Take a moment.':s.paused?'Session paused.':(isIsometricEndurance(state.setup)?protocols.endurance.instruction:pr.instruction);
 const nextIndex=s.completed.length+1,nextAngle=s.angles[Math.floor(nextIndex/state.setup.reps)],nextRep=nextIndex%state.setup.reps+1;
 const liveTitle=state.setup.type==='rom'&&state.setup.purpose==='assessment'?'Range of motion assessment':`${state.setup.type==='strength'?pr.mode:pr.name}${state.setup.purpose==='assessment'?' assessment':' session'}`;
 return `<div class="live-heading"><div><h1>${liveTitle}</h1><p>${state.setup.positions} directions · ${state.setup.reps} ${state.setup.reps===1?'rep':'reps'} per direction${isIsometricEndurance(state.setup)?' · Endurance · No countdown':state.setup.type==='eccentric'?' · '+eccentricSpeeds[state.setup.eccSpeed].label+' speed':state.setup.type==='strength'?` · ${state.setup.holdSeconds} s hold`:''}</p></div><span class="badge">${s.phase==='active'&&!s.paused?'In progress':rest?'Rest':s.paused?'Paused':'Ready'}</span></div><div class="live-grid"><section class="live-main"><div class="live-center">${directionMap({count:state.setup.positions,active:angle,completed:completedAngles,live:true})}<div class="effort-block"><small>${state.setup.type==='rom'?'Movement':'Effort'}</small><div class="effort-track"><div id="effort-fill" class="effort-fill"></div><div class="effort-target"></div>${liveChallengePercent()===null?'':`<div class="effort-challenge" style="bottom:${liveChallengePercent()}%"></div>`}</div><strong id="live-force">${rest&&last?last.value.toFixed(1):state.setup.type==='rom'&&s.sim?s.sim.tilt.start.toFixed(1):'0.0'}</strong><small>${liveUnitLabel()}</small></div></div><div class="live-chart-head"><span>${state.setup.type==='rom'?'Movement through the rep':'Force through the rep'}<span id="live-note"></span></span><span><span id="elapsed">${rest&&last?last.seconds.toFixed(1):'0.0'}</span> ${liveElapsedLabel()}</span></div><svg class="live-chart" viewBox="0 0 500 100" preserveAspectRatio="none" role="img" aria-label="Live ${state.setup.type==='rom'?'movement':'force'} chart"><line x1="0" y1="82" x2="500" y2="82" stroke="var(--plot-grid)"/><line x1="0" y1="26" x2="500" y2="26" stroke="var(--plot-reference)" stroke-dasharray="5 5"/>${liveChallengePercent()===null?'':`<line x1="0" y1="${82-liveChallengePercent()*.7}" x2="500" y2="${82-liveChallengePercent()*.7}" stroke="var(--plot-reference)" stroke-dasharray="1 5"/>`}<path id="live-chart-line" d="M0 82 L500 82" fill="none" stroke="var(--signal)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg></section><aside class="live-side"><div class="live-instruction" aria-live="polite"><h2>${heading}</h2><p>${rest?`Next: ${directionLabel(angle)} at ${angle}°, rep ${rep}.`:s.phase==='ready'?`Start facing ${directionLabel(angle).toLowerCase()}, at ${angle}°.`:s.paused?'Resume when you’re ready.':liveInstruction()}</p></div><div class="rep-stat"><span>${directionLabel(angle)} · ${angle}°</span>${s.tiltByDirection?.[angle]?`<small class="live-tilt">${sessionTiltText(s.tiltByDirection[angle],state.setup.type)}</small>`:''}<strong>Rep ${rep} <span>/ ${state.setup.reps}</span></strong><div class="rep-dots" aria-label="${rep-1} reps completed in current direction">${Array.from({length:state.setup.reps},(_,i)=>`<span class="${i<rep-1?'done':i===rep-1?'current':''}"></span>`).join('')}</div></div><div class="next-panel"><small>${rest?'Just completed':'Coming up next'}</small><strong>${rest?`Rep ${last.rep} · ${last.angle}°`:nextIndex>=s.total?'Review your results':nextAngle===angle?`Rep ${nextRep} · ${angle}°`:`${directionLabel(nextAngle)} · ${nextAngle}°`}</strong><p>${rest?`${last.seconds.toFixed(1)} seconds · ${last.method}`:nextIndex>=s.total?'Results follow the final rep.':nextAngle===angle?'Stay in the same direction.':'Follow the next direction shown above.'}</p></div>${s.phase==='active'?button(s.paused?'Resume rep':liveBusyLabel()||'Complete rep',s.paused?'pause-session':'complete-rep','primary',liveBusyLabel()&&!s.paused?'disabled':''):button(s.phase==='ready'?'Start first rep':'Start next rep','begin-rep','primary')}${s.phase==='active'&&!s.paused?(isIsometricEndurance(state.setup)||['rom','eccentric','isokinetic'].includes(state.setup.type)?`<div class="live-pair">${button(icon('pause','icon-sm')+' Pause','pause-session')}${button('Stop rep','manual-rep')}</div>`:button(icon('pause','icon-sm')+' Pause','pause-session')):''}${button(icon('stop','icon-sm')+' End session','end-session','ghost')}<button class="text-button" data-action="help">${icon('info','icon-sm')} Session guidance</button></aside></div><div class="live-footer"><span>${s.completed.length} of ${s.total} reps complete</span><button class="text-button" data-action="fast-forward">Complete session ${icon('chevron','icon-sm')}</button></div>`;
}
function startSession(){
 if(!state.deviceReady||!setupIsValid()){toast('Check device readiness and fix any invalid settings first.');return;}
 state.stage='live';state.session={tiltByDirection:Object.fromEntries(currentAngles().map(angle=>[angle,setupTilt(angle)])),phase:'ready',paused:false,seconds:0,force:0,samples:[],completed:[],angles:currentAngles(),total:state.setup.positions*state.setup.reps};render();window.scrollTo(0,0);
}
function beginRep(){const s=state.session;if(!s)return;activateProgramTarget(s.angles[Math.floor(s.completed.length/state.setup.reps)]);s.phase='active';s.paused=false;s.seconds=0;s.force=0;s.samples=[];liveStartRep(s);render();stopTimer();timer=setInterval(tick,100);}
function tick(){const s=state.session;if(!s||state.stage!=='live'||s.phase!=='active'||s.paused)return;liveSimulate(s);if(isMovementMode(state.setup.type)&&s.armed){s.telemetry??=[];s.telemetry.push({time:s.seconds,force:s.effort,tilt:s.tiltNow});}s.samples.push(s.force);if(s.samples.length>150)s.samples.shift();const reason=liveEndReason(s);updateLive();if(reason)completeRep(reason);}
function updateLive(){if(isMovementMode(state.setup.type))return modeUpdateLive();const s=state.session;if(!s||state.stage!=='live')return;const force=$('#live-force'),elapsed=$('#elapsed'),fill=$('#effort-fill'),chart=$('#live-chart-line');if(force)force.textContent=s.force.toFixed(1);if(elapsed)elapsed.textContent=s.seconds.toFixed(1);const max=liveScaleMax(),note=$('#live-note');if(note)note.textContent=s.note?' · '+s.note:'';if(fill)fill.style.height=Math.min(100,s.force/max*100)+'%';if(chart){const length=Math.max(60,s.samples.length);chart.setAttribute('d',s.samples.map((v,i)=>`${i===0?'M':'L'}${i/(length-1)*500} ${82-v/max*70}`).join(' ')||'M0 82 L500 82');}const dot=$('#live-motion-dot');if(dot){const angle=s.angles[Math.floor(s.completed.length/state.setup.reps)]||0;const a=(angle-90)*Math.PI/180,dist=state.setup.type==='rom'?s.force/max*80:60+Math.sin(s.seconds)*5;dot.setAttribute('cx',150+Math.cos(a)*dist);dot.setAttribute('cy',147+Math.sin(a)*dist);}}
function completeRep(method){const s=state.session;if(!s||s.phase!=='active'||s.paused)return;stopTimer();const index=s.completed.length,angle=s.angles[Math.floor(index/state.setup.reps)],rep=index%state.setup.reps+1;s.completed.push({angle,rep,seconds:Math.max(.1,s.outcome?.seconds??s.seconds),value:s.outcome?.value??s.force,method:method||(isIsometricEndurance(state.setup)?'Effort released':({rom:'Detected limit',eccentric:'Completed',isokinetic:'Completed movement'})[state.setup.type]||'Timed hold'),...(isMovementMode(state.setup.type)?modeSnapshot(s):{})});if(s.completed.length>=s.total)finishSession(false);else{s.phase='rest';render();}}
function exampleValues(cfgOrType,count){
 const cfg=typeof cfgOrType==='object'?cfgOrType:{type:cfgOrType};
 const key=cfg.type==='strength'&&isIsometricEndurance(cfg)?'endurance':cfg.type;
 const values=({strength:[78,87,80,85,79,84,82,86],endurance:[76,82,79,86,74,80,78,83],rom:[82,89,78,87,80,86,83,85],eccentric:[75,84,78,81,76,83,80,82],isokinetic:[80,85,83,86,79,84,81,85]})[key];return values.filter((_,i)=>count===8||i%2===0);
}
function finishSession(partial=false){stopTimer();const cfg=state.setup,s=state.session;const entryTask=cfg.programId?'program':cfg.purpose==='assessment'&&cfg.type==='rom'?'assessment-rom':cfg.purpose==='assessment'?'assessment-standard':'session';const sessionSettings=JSON.parse(JSON.stringify(cfg));sessionSettings.entryTask=entryTask;const record={id:'session-'+Date.now(),personId:state.personId,clinicianId:state.actor==='coach'?state.clinicianId:null,clinicianName:state.actor==='coach'?clinician().name:'Member self-service',type:cfg.type,purpose:cfg.purpose,positions:cfg.positions,reps:cfg.reps,weight:cfg.weight,holdStyle:cfg.holdStyle,sessionSettings,repRecords:s?.completed.map(rep=>({...rep}))||[],tiltByDirection:s?.tiltByDirection||null,values:exampleValues(cfg,cfg.positions),partial,date:'Today',completedAt:Date.now(),completed:s?.completed.length||0,total:s?.total||cfg.positions*cfg.reps,applied:false,fixture:false};completedProgramSession(record,cfg);state.history.unshift(record);state.result=record;state.stage='review';state.showCompare=person().baseline;state.reportDetails=false;state.overlay=null;if(cfg.type==='rom'&&!partial)state.profiles[state.personId]={...profile(),pending:record.id};render();window.scrollTo(0,0);}
function fastForward(){const s=state.session;if(!s)return;stopTimer();s.completed=Array.from({length:s.total},(_,i)=>isMovementMode(state.setup.type)?modeExampleRep({type:state.setup.type,weight:state.setup.weight,sessionSettings:state.setup,tiltByDirection:s.tiltByDirection},s.angles[Math.floor(i/state.setup.reps)],i%state.setup.reps+1):({angle:s.angles[Math.floor(i/state.setup.reps)],rep:i%state.setup.reps+1,seconds:isIsometricEndurance(state.setup)?24.5:6,value:(state.setup.targets?.[s.angles[Math.floor(i/state.setup.reps)]]??state.setup.weight)*.96,method:'Timed hold'}));finishSession(false);toast('Session complete.');}
function reviewView(){return reportView();}
function welcomeSpotlight(){const rays=[1,2,3,4,5].map(n=>`<span class="chamber-ray r${n}"></span>`).join('');const motes=Array.from({length:22},(_,i)=>{const a=(i*47)%100,b=(i*73)%100;return `<span class="chamber-mote" style="--x:${28+a*.34}%;--y:${-2+b*.36}%;--dx:${-48-(a%90)}px;--dy:${70+(b%100)}px;--dur:${12+i%8}s;--delay:${-(i*1.17)}s"></span>`;}).join('');return `<div class="chamber-spotlight" aria-hidden="true">${rays}<span class="chamber-dust">${motes}</span></div>`;}
function welcomeChamber(compact=false){return `<div class="chamber${compact?' dim':''}" aria-hidden="true"><div class="viridian"></div><div class="chamber-lume" aria-hidden="true"></div></div>${welcomeSpotlight()}`;}
function welcomeCtaArrow(){return `<span class="cta-icon" aria-hidden="true">${icon('arrow')}</span>`;}
const CLINICIAN_PIN_LEN=4;
function staffAuthContext(){if(state.nav==='staff-sign-in'){if(!state.staffSignIn)state.staffSignIn={step:'pick',pinBuffer:'',pendingClinicianId:null};return state.staffSignIn;}if(state.overlay?.type==='clinician')return state.overlay;return null;}
function refreshStaffAuth(){if(state.nav==='staff-sign-in')render();else renderOverlay();}
function clinicianPinPadMarkup(buffer='',{walkup=false}={}){const dots=[0,1,2,3].map(i=>`<span class="pin-dot${i<buffer.length?' is-on':''}"></span>`).join('');const keys=`<div class="pin-dots" aria-hidden="true">${dots}</div><div class="pin-grid" role="group" aria-label="PIN pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" class="pin-key" data-action="clinician-pin-digit" data-digit="${n}">${n}</button>`).join('')}<button type="button" class="pin-key pin-key-ghost" data-action="clinician-pin-clear">Clear</button><button type="button" class="pin-key" data-action="clinician-pin-digit" data-digit="0">0</button><button type="button" class="pin-key pin-key-ghost" data-action="clinician-pin-delete">Delete</button></div><p id="pin-error" class="form-error" role="alert" hidden></p>`;if(walkup)return `<div class="pin-block">${keys}</div>`;return `<div class="clinician-pin"><label class="field-label">PIN</label><p class="small muted">Enter your four-digit PIN.</p>${keys}</div>`;}
function memberAccessDoorMarkup(){return `<button type="button" class="staff-door member-door" data-action="staff-signin-member-access">${icon('user')}<span>Member access</span></button>`;}
function staffSignInHeadMarkup(){return `<header class="day-head"><button type="button" class="text-back" data-action="staff-signin-back">Back</button>${memberAccessDoorMarkup()}</header>`;}
function staffSignInStepMarkup(s){const pinStep=s.step==='pin';const pending=clinicians.find(c=>c.id===(s.pendingClinicianId||state.clinicianId));const title=pinStep?'Enter your PIN':'Staff access';const lede=pinStep?`Signing in as ${escapeHTML(pending?.name||'your account')}.`:'Choose who is signing in.';const body=pinStep?`<div class="identity-shell"><form class="identity identity-pin-step" autocomplete="off" aria-labelledby="pin-title"><h2 id="pin-title" class="day-title">${title}</h2><p class="day-deck">${lede}</p><p class="hint pin-hint" role="status">Enter your four-digit PIN.</p>${clinicianPinPadMarkup(s.pinBuffer||'',{walkup:true})}<button type="button" class="cta on-light" data-action="confirm-clinician" ${ (s.pinBuffer||'').length<CLINICIAN_PIN_LEN?'disabled':''}><span>Continue</span>${welcomeCtaArrow()}</button></form></div>`:`<div class="identity-shell"><form class="identity" autocomplete="off" aria-labelledby="pin-title"><h2 id="pin-title" class="day-title">${title}</h2><p class="day-deck">${lede}</p><label class="field" for="clinician-select"><span>Staff</span><select class="field-control" id="clinician-select">${clinicians.map(c=>`<option value="${c.id}" ${state.clinicianId===c.id?'selected':''}>${escapeHTML(c.name)} · ${escapeHTML(c.role)}</option>`).join('')}</select></label><p id="staff-pick-error" class="form-error" role="alert" hidden></p><button type="button" class="cta on-light" data-action="clinician-next-step"><span>Continue</span>${welcomeCtaArrow()}</button></form></div>`;return `<div class="sign-in-step-host" data-step="${pinStep?'pin':'pick'}">${body}</div>`;}
function staffSignInView(){const s=state.staffSignIn||{step:'pick',pinBuffer:'',pendingClinicianId:null};if(!state.staffSignIn)state.staffSignIn=s;return signInKioskShell(' staff-sign-in',`<div class="sign-in-pane-slide">${staffSignInHeadMarkup()}${staffSignInStepMarkup(s)}</div>`,true);}
function welcomeLandingFrameAttrs(){
 return typeof appearanceShellExtraAttrs==='function'?appearanceShellExtraAttrs():'data-frame-bg="preset-studio"';
}
function welcomeLandingMainClass(extra=''){
 const chamber=typeof appearanceFrameUsesWelcomeChamberFx==='function'&&appearanceFrameUsesWelcomeChamberFx();
 return `welcome welcome-landing${chamber?' night':''}${extra}`;
}
function welcomeFramePhotoLayers(staffSignIn=false){
 const photo=typeof appearanceWelcomeFramePhotoMarkup==='function'?appearanceWelcomeFramePhotoMarkup():'';
 const chamberFx=typeof appearanceFrameUsesWelcomeChamberFx==='function'&&appearanceFrameUsesWelcomeChamberFx()?welcomeChamber(staffSignIn):'';
 return photo+chamberFx;
}
function welcomeView(){
 const team=teamSettings(),teamMark=assetUrl(team.logo||'assets/team-northside.png'),teamName=escapeHTML(team.name),memberPath=walkUpHasMemberPath();
 return `<main class="${welcomeLandingMainClass()} welcome-landing-monument" ${welcomeLandingFrameAttrs()}${memberPath?' data-action="phone-entry"':''}><div class="grain" aria-hidden="true"></div>${signInBackdropMarkup(welcomeFramePhotoLayers())}<div class="kiosk-stage kiosk-stage-monument"><div class="welcome-monument">${welcomeMonumentHeaderMarkup(teamMark,teamName)}${welcomeMonumentStageMarkup(memberPath)}</div></div></main>`;
}
function openModal(type,data={}){modalReturnFocus=document.activeElement;state.overlay={type,...data};renderOverlay();const focusTarget=$('input, select, button',$('#overlay-root'));focusTarget?.focus();}
function closeModal(){if(state.overlay?.type==='waiver-sign'&&waiverBlocksCurrent()){toast('A signature is required to continue.');return;}if(state.overlay?.previewExpanded){collapseModePreview();return;}destroyWaiverPad();const positions=state.overlay?.type==='protocol-positions',restore=positions&&state.overlay.tiltOverrides;if(restore){state.setup.tiltOverrides=restore;state.setup.angle=state.overlay.angle;}state.overlay=null;if(restore)render();else renderOverlay();(positions?$('.protocol-pad-row'):modalReturnFocus?.isConnected?modalReturnFocus:null)?.focus();}
function renderOverlay(){modePreviewController?.destroy();modePreviewController=null;const o=state.overlay,root=$('#overlay-root');syncModalSurface();if(o?.type==='session-picker'){root.innerHTML=sessionPickerView(o);mountModePreview();return;}if(o?.type==='waiver-sign'){root.innerHTML=waiverSignDialogMarkup();requestAnimationFrame(()=>mountWaiverSignaturePad());return;}if(!o){root.innerHTML='';destroyWaiverPad();return;}if(o.type==='profile-photo'){root.innerHTML=profilePhotoDialog(o);return;}if(o.type==='mode-rom-limits'){root.innerHTML=modeROMReviewDialog(o);return;}if(o.type==='comparison'){root.innerHTML=comparisonDialog(o);return;}if(o.type==='add-person'){root.innerHTML=addPersonDialog();return;}if(o.type==='roster-import'){root.innerHTML=rosterImportDialog();return;}if(o.type==='roster-columns'){root.innerHTML=rosterColumnsDialog();return;}
if(['program-editor','program-assign'].includes(o.type)){root.innerHTML=directoryDialog(o);if(o.type==='program-editor'){if((o.wizardStep??0)===1)mountModePreview();else if((o.wizardStep??0)===2)syncProgramHoldSecondsRow('plan');}return;}if(o.type==='assessment-mode-picker'){root.innerHTML=assessmentModePickerDialog(o);mountModePreview();return;}if(o.type==='protocol-positions'){root.innerHTML=protocolPositionsSheet();return;}if(o.type==='session-template-editor'){root.innerHTML=sessionTemplateEditorDialog(o);syncSessionTemplateModeFields();placeSessionTemplateValuePopover?.();return;}if(o.type==='report-export'){root.innerHTML=reportExportDialog();return;}let title='',content='',wide=false;
 if(o.type==='clinician'){
  const pinBuffer=o.pinBuffer||'';
  const staffStep=o.staffStep||'pick';
  const pending=clinicians.find(c=>c.id===(o.pendingClinicianId||state.clinicianId));
  if(staffStep==='pin'){
   title='Enter your PIN';
   content=`<p>Signing in as ${escapeHTML(pending?.name||'your account')}.</p>${clinicianPinPadMarkup(pinBuffer)}<div id="auth-error" class="form-error" role="alert"></div><div class="button-row">${button('Back','clinician-back-pick')}${button('Cancel','close-modal')}${button('Continue','confirm-clinician','primary',pinBuffer.length<CLINICIAN_PIN_LEN?'disabled':'')}</div>`;
  }else{
   title='Staff access';
   content=`<p>Choose who is signing in.</p><label class="field-label" for="clinician-select">Staff</label><select id="clinician-select">${clinicians.map(c=>`<option value="${c.id}" ${state.clinicianId===c.id?'selected':''}>${c.name} · ${c.role}</option>`).join('')}</select><div id="auth-error" class="form-error" role="alert"></div><div class="button-row">${button('Cancel','close-modal')}${button('Continue','clinician-next-step','primary')}</div>`;
  }
 }else if(o.type==='settings'){
  title='Settings';content=`<p>Open Settings → Preferences to change team appearance.</p><div class="button-row">${button('Cancel','close-modal')}${button('Open preferences','nav-settings','primary')}</div>`;
 }else if(o.type==='end-session'){
  title='End this session?';content=`<p>${state.session.completed.length} completed reps can be saved as an incomplete session. Incomplete range assessments won’t update personal settings.</p><div class="button-row">${button('Return to session','close-modal')}${button('Save & end','save-partial','primary')}</div><button class="text-button" data-action="discard-session" style="color:var(--red)">Discard session</button>`;
 }else if(o.type==='help'){
  title='Session guidance';content=`<p>The rep is paused. Staff can help with positioning or explain the next step.</p><div class="dialog-stat"><span>Session type</span><strong>${sessionRecordLabel(state.setup)}</strong></div><div class="button-row">${button('Return to session','close-modal','primary')}</div>`;
 }
 root.innerHTML=`<div class="modal-backdrop"><section class="dialog ${wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="dialog-header"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></div>${content}</section></div>`;
}
function commitIdentity({actor,id}){
 if(actor==='member'){clearStationSignInTimers();state.stationSignIn=null;state.staffSignIn=null;stopTimer();state.actor='member';state.personId=id;state.nav='people';state.tab='overview';state.stage=null;state.overlay=null;state.search='';render();toast('Signed in.');if(waiverBlocksCurrent())gateWaiver(null);return;}
 const next=clinicians.find(c=>c.id===id),permitted=!person()||staffCanWorkWith(person(),next.id);if(state.stage&&person()&&!permitted){$('#auth-error').textContent='This staff member cannot work with the current member.';return;}const fromWelcome=state.nav==='welcome'||state.nav==='staff-sign-in';state.clinicianId=next.id;state.actor='coach';state.overlay=null;state.staffSignIn=null;if(!permitted||!state.stage){state.personId=null;state.search='';state.pendingSetup=null;}if(!state.personId)state.memberOrigin='pulse';if(fromWelcome){state.nav='pulse';state.stage=null;state.tab='overview';}render();toast('Working as '+next.name);}
function fixtureResult(type='strength',date='9 Nov'){state.reportReturnTab=state.tab==='history'?'history':'overview';state.result=historyFixture(type,date);state.stage='review';state.showCompare=type!=='rom';state.reportDetails=false;render();window.scrollTo(0,0);}
function finishReview(){const privateExit=state.actor==='member',returnTab=['history','programs'].includes(state.reportReturnTab)?state.reportReturnTab:'overview';state.reportReturnTab=null;state.stage=null;state.overlay=null;if(privateExit){clearStationSignInTimers();state.stationSignIn=null;state.nav='welcome';state.personId=null;state.result=null;state.session=null;}else{state.nav='people';state.tab=returnTab;}render();window.scrollTo(0,0);}
const actions={
 ...workspaceActions,
 ...reportActions,
 ...repActions,
 ...profileActions,
 ...photoActions,
 ...setupActions,
 ...exportActions,
 ...directoryActions,
 ...comparisonActions,...sessionToolActions,
 ...modeExperienceActions,...personProgramActions,
 ...teamSettingsActions,...teamOverviewActions,...sessionPlanActions,...sessionTemplateActions,...deviceActions,...waiverActions,
 'reset':()=>{stopTimer();for(let i=people.length-1;i>=0;i--)if(people[i].createdInDemo)people.splice(i,1);state=initialState();seedDemoMemberWaivers();render();window.scrollTo(0,0);toast('Station reset.');},
 'demo-member':()=>{if(state.stage==='live'){toast('End the active session before changing entry modes.');return;}stopTimer();state.stationSignIn=null;state.staffSignIn=null;state.nav='welcome';state.personId=null;state.stage=null;state.overlay=null;render();},
 'nav-find':showGlobalFind,'nav-progress':showMemberProgress,
 'open-help-article':()=>{if(state.pendingSetup)return;state.helpArticle=true;render();$('.help-article-back')?.focus();},
 'close-help-article':()=>{state.helpArticle=false;render();},
 'global-find-open':openGlobalFindTarget,
 'select-person':el=>openDirectoryPerson(el.dataset.id,'find'),
 'show-roster':()=>returnToDirectory(),
 'breadcrumb-member':el=>breadcrumbMember(el.dataset.tab),
 'breadcrumb-directory':()=>{if(state.actor!=='coach'||state.stage==='live')return;state.stage=null;state.overlay=null;returnToDirectory();},
 'clear-people-search':()=>{state.search='';$('#roster-search').value='';updatePeopleResults();$('#roster-search').focus();},
 'cancel-pending-protocol':()=>{state.pendingSetup=null;render();},
 'member-tab':el=>{if(!['overview','history','programs','profile'].includes(el.dataset.tab))return;if(memberSessionOnly()&&(el.dataset.tab==='history'||el.dataset.tab==='profile'))return;if(!memberSessionOnly()&&(el.dataset.tab==='history'||el.dataset.tab==='programs')&&!memberHasSessionData())return;state.tab=el.dataset.tab;render();window.scrollTo(0,0);$(`[data-action="member-tab"][data-tab="${state.tab}"]`)?.focus({preventScroll:true});},
 'assess':()=>openSessionPicker('strength','assessment'),'train':()=>openSessionPicker('strength','session'),'continue-program':el=>beginProgram(el.dataset.programId),'start-rom':()=>beginSetup('assessment','rom'),

 'setup-type':el=>changeSetupMode(el.dataset.type),'setup-positions':el=>{state.setup.positions=Number(el.dataset.value);if(state.setup.programLoad){const plan=memberPrograms().find(p=>p.id===state.setup.programId);if(plan){const resolved=resolveProgramTargets(plan,state.personId,state.setup.positions);state.setup.targets=resolved.targets;state.setup.programSource=resolved.source;}}if(!currentAngles().includes(state.setup.angle))state.setup.angle=0;resetSetupAcceptance();renderSetupControl('#setup-count-'+el.dataset.value);},
 'reps-minus':()=>{state.setup.reps=clampSetupReps(state.setup.reps-1);resetSetupAcceptance();renderSetupControl('#setup-reps-button');},'reps-plus':()=>{state.setup.reps=clampSetupReps(state.setup.reps+1);resetSetupAcceptance();renderSetupControl('#setup-reps-button');},
 'leave-setup':()=>{state.stage=null;state.nav='people';state.tab='overview';render();},'start-session':startSession,'begin-rep':beginRep,
 'complete-rep':()=>completeRep(),'manual-rep':()=>completeRep(state.setup.type==='rom'?'Manual limit recorded':isIsometricEndurance(state.setup)?'Effort released':'Manual stop'),
 'pause-session':()=>{state.session.paused=!state.session.paused;render();updateLive();},
 'end-session':()=>{state.session.paused=true;render();openModal('end-session');},'save-partial':()=>finishSession(true),
 'discard-session':()=>{stopTimer();state.stage=null;state.session=null;state.overlay=null;state.nav='people';state.tab='overview';render();},
 'fast-forward':fastForward,
 'help':()=>{if(state.session)state.session.paused=true;render();openModal('help');},
 'settings':()=>{if(state.actor==='coach')visitTeamHub(null);},
 'switch-clinician':()=>openModal('clinician',{pinBuffer:'',staffStep:'pick',pendingClinicianId:null}),
 'staff-entry':()=>{const from=state.nav;state.staffSignIn={step:'pick',pinBuffer:'',pendingClinicianId:null,from};state.nav='staff-sign-in';render();},
 'staff-signin-back':()=>{const s=staffAuthContext();if(!s||state.nav!=='staff-sign-in')return;if(s.step==='pin'){s.step='pick';s.pinBuffer='';render();return;}const from=s.from;state.staffSignIn=null;state.nav=from==='member-sign-in'?'member-sign-in':'welcome';render();},
 'staff-signin-member-access':()=>{const s=staffAuthContext();if(!s||state.nav!=='staff-sign-in')return;const from=s.from;state.staffSignIn=null;state.nav=from==='member-sign-in'?'member-sign-in':'welcome';render();},
 'clinician-next-step':()=>{const ctx=staffAuthContext();if(!ctx)return;const id=$('#clinician-select')?.value,err=$('#staff-pick-error')||$('#auth-error');if(!id){if(err){err.hidden=false;err.textContent='Choose who is signing in.';}return;}if(err){err.hidden=true;err.textContent='';}ctx.pendingClinicianId=id;ctx.staffStep='pin';ctx.step='pin';ctx.pinBuffer='';refreshStaffAuth();},
 'clinician-back-pick':()=>{const ctx=staffAuthContext();if(!ctx)return;ctx.staffStep='pick';ctx.step='pick';ctx.pinBuffer='';refreshStaffAuth();},
 'clinician-pin-digit':el=>{const ctx=staffAuthContext();if(!ctx)return;const buffer=ctx.pinBuffer||'';if(buffer.length>=CLINICIAN_PIN_LEN)return;ctx.pinBuffer=buffer+el.dataset.digit;refreshStaffAuth();if(ctx.pinBuffer.length===CLINICIAN_PIN_LEN)actions['confirm-clinician']();},
 'clinician-pin-clear':()=>{const ctx=staffAuthContext();if(!ctx)return;ctx.pinBuffer='';refreshStaffAuth();},
 'clinician-pin-delete':()=>{const ctx=staffAuthContext();if(!ctx)return;ctx.pinBuffer=(ctx.pinBuffer||'').slice(0,-1);refreshStaffAuth();},
 'confirm-clinician':()=>{const ctx=staffAuthContext();const pin=ctx?.pinBuffer||'';if(pin.length<CLINICIAN_PIN_LEN){const err=$('#pin-error');if(err){err.hidden=false;err.textContent='Enter your four-digit PIN.';}return;}const id=ctx?.pendingClinicianId||$('#clinician-select')?.value;if(!id){const err=$('#staff-pick-error')||$('#auth-error');if(err){err.hidden=false;err.textContent='Choose who is signing in.';}return;}commitIdentity({actor:'coach',id});},'close-modal':closeModal,
 'phone-entry':()=>{if(!walkUpHasMemberPath())return;clearStationSignInTimers();state.nav='member-sign-in';state.stationSignIn={step:stationSignInDefaultStep(),pairToken:stationSignInPairToken(),pendingPersonId:null};render();},
 'member-signin-back-welcome':()=>{clearStationSignInTimers();state.stationSignIn=null;state.nav='welcome';render();},
 'member-signin-use-identity':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn||!walkUpMethods().nameDob)return;clearStationSignInTimers();state.stationSignIn.step='identity';render();},
 'member-signin-use-scan':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn||!walkUpMethods().qr)return;clearStationSignInTimers();state.stationSignIn.step='scan';const err=$('#auth-error');if(err)err.textContent='';render();},
 'member-signin-use-member-id':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn||!walkUpMethods().memberId)return;clearStationSignInTimers();state.stationSignIn.step='member-id';state.stationSignIn.pendingPersonId=null;const err=$('#auth-error');if(err)err.textContent='';render();},
 'member-signin-phone-ready':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn)return;clearStationSignInTimers();state.stationSignIn.step='waiting';state.stationSignIn.pendingPersonId=state.stationSignIn.pendingPersonId||'alex';render();},
 'member-signin-cancel-wait':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn)return;clearStationSignInTimers();state.stationSignIn.step=walkUpMethods().qr?'scan':stationSignInDefaultStep();state.stationSignIn.pendingPersonId=null;render();},
 'confirm-member-identity':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn||!walkUpMethods().nameDob)return;const last=$('#member-last')?.value,month=$('#dob-month')?.value,day=$('#dob-day')?.value,year=$('#dob-year')?.value,err=$('#auth-error');if(!String(last??'').trim()||!String(month??'').trim()||!String(day??'').trim()||!String(year??'').trim()){if(err){err.hidden=false;err.textContent='Enter your last name and date of birth.';}return;}if(err){err.hidden=true;err.textContent='';}commitIdentity({actor:'member',id:'alex'});},
 'confirm-member-id':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn||!walkUpMethods().memberId)return;const err=$('#auth-error');const raw=$('#member-id')?.value;if(!String(raw??'').trim()){if(err){err.hidden=false;err.textContent='Enter your '+memberIdLabel().toLowerCase()+'.';}return;}if(err){err.hidden=true;err.textContent='';}state.stationSignIn.pendingPersonId='alex';state.stationSignIn.step='confirm';render();},
 'confirm-member-match':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn?.pendingPersonId)return;commitIdentity({actor:'member',id:state.stationSignIn.pendingPersonId});},
 'member-signin-reject-match':()=>{if(state.nav!=='member-sign-in'||!state.stationSignIn)return;state.stationSignIn.step='member-id';state.stationSignIn.pendingPersonId=null;render();},
 'lock-station':()=>{
  clearStationSignInTimers();
  state.stationSignIn=null;
  state.staffSignIn=null;
  try{
   const raw=localStorage.getItem('kinmetrix-team');
   if(raw){
    const parsed=JSON.parse(raw);
    if(parsed&&typeof parsed==='object'&&parsed.appearance&&state.team){
     state.team.appearance=typeof normalizeAppearance==='function'?normalizeAppearance(parsed.appearance):parsed.appearance;
    }
   }
  }catch{}
  state.nav='welcome';
  state.personId=null;
  state.stage=null;
  state.overlay=null;
  if(typeof applyAppearanceFromTeam==='function')applyAppearanceFromTeam();
  render();
 },
 'signout':()=>{clearStationSignInTimers();state.stationSignIn=null;state.staffSignIn=null;state.nav='welcome';state.personId=null;state.result=null;state.session=null;state.stage=null;render();},
 'save-settings':saveTeamSettingsHome,
 'apply-limits':openModeROMReview,
 'confirm-limits':applyModeROMWorking,
 'review-pending':()=>{const result=state.history.find(h=>h.id===profile().pending);if(result){state.result=result;state.stage='review';state.showCompare=person().baseline;render();}},
 'toggle-report-details':()=>{state.reportDetails=!state.reportDetails;render();},
 'finish-review':finishReview,
 'another-session':()=>openSessionPicker(),
 'fixture-result':el=>fixtureResult(el.dataset.type,el.dataset.date),
 'open-result':el=>{const r=state.history.find(h=>h.id===el.dataset.id&&h.personId===state.personId);if(r){state.reportReturnTab=state.tab==='history'?'history':'overview';state.result=r;state.stage='review';state.showCompare=person().baseline;state.reportDetails=false;render();window.scrollTo(0,0);}}
};
seedDemoMemberWaivers();
document.addEventListener('click',event=>{const el=event.target.closest('[data-action]');if(!el||el.disabled)return;if(el.type==='color'||el.id==='appearance-frame-color-input')return;const action=actions[el.dataset.action];if(action)action(el);});
document.addEventListener('input',event=>{const el=event.target;if(el.id==='appearance-frame-color-input'){if(!hasJob('clinic-settings')||!isTeamHubNav()||teamHubResolveCard()!=='preferences')return;if(typeof applyTeamFrameColorFromInput==='function')applyTeamFrameColorFromInput(el);return;}if(el.id==='roster-search'){state.search=el.value;updatePeopleResults();}else if(el.id==='member-id-label'&&state.actor==='coach'&&isTeamHubNav()&&isAdmin()&&teamHubResolveCard()==='staff-access'){teamSettings().memberIdLabel=el.value;}else if(el.id==='target-weight'){const value=Number(el.value);state.setup.weight=value;const begin=$('#begin-session-button');if(begin)begin.disabled=!state.deviceReady||!setupIsValid();}});
document.addEventListener('change',event=>{const el=event.target;if(el.id==='appearance-frame-color-input'){if(!hasJob('clinic-settings')||!isTeamHubNav()||teamHubResolveCard()!=='preferences')return;if(typeof applyTeamFrameColorFromInput==='function')applyTeamFrameColorFromInput(el);render();return;}if(el.name==='waiver-policy'&&state.actor==='coach'&&isTeamHubNav()&&teamHubResolveCard()==='waiver'&&TEAM_WAIVER_POLICIES.some(item=>item.id===el.value)){teamSettings().waiverPolicy=el.value;render();toast('Waiver policy updated.');}else if(typeof applyStaffAccessChange==='function'&&applyStaffAccessChange(el)){return;}else if(el.name==='walk-up-method'&&state.actor==='coach'&&isTeamHubNav()&&isAdmin()&&teamHubResolveCard()==='staff-access'&&['nameDob','qr','memberId'].includes(el.value)){teamSettings().walkUp[el.value]=el.checked;render();toast('Walk-up updated.');}else if(el.name==='member-station-access'&&state.actor==='coach'&&isTeamHubNav()&&isAdmin()&&teamHubResolveCard()==='staff-access'&&(el.value==='full'||el.value==='session-only')){teamSettings().memberStationAccess=el.value;render();toast('Member access updated.');}else if(el.id==='device-ready'){state.deviceReady=el.checked;render();}else if(el.id==='compare-previous'){state.showCompare=el.checked;render();}});
document.addEventListener('keydown',event=>{if(state.helpArticle&&!state.overlay&&event.key==='Escape'){event.preventDefault();state.helpArticle=false;render();return;}if(event.target.id==='roster-search'&&['ArrowDown','Enter'].includes(event.key)){$('.finder-person-open, .finder-help-open')?.focus();event.preventDefault();return;}const target=event.target.closest('svg [data-action]');if(target&&['Enter',' '].includes(event.key)){event.preventDefault();actions[target.dataset.action]?.(target);return;}if(!state.overlay)return;if(event.key==='Escape'){event.preventDefault();if(state.overlay?.type==='waiver-sign'&&waiverBlocksCurrent()){toast('A signature is required to continue.');return;}if(state.overlay.type==='protocol-positions'&&state.setup.valuePicker){const key=state.setup.valuePicker;state.setup.valuePicker=null;renderSetupControl(setupValueFocus(key));return;}closeModal();return;}if(event.key==='Tab'){const elements=$$('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]',$('#overlay-root')).filter(el=>el.getClientRects().length&&!el.closest('[inert]'));if(!elements.length)return;const first=elements[0],last=elements.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
render();
