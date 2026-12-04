const WORKING_RANGE_DIRS=[
 {angle:0,pad:'in front of the head',start:0,lastAvg:48,reps:[56,41,52]},
 {angle:45,pad:'front-right of the head',start:0,lastAvg:47,reps:[50,48,51]},
 {angle:90,pad:'on the right of the head',start:0,lastAvg:44,reps:[46,45,47]},
 {angle:135,pad:'back-right of the head',start:0,lastAvg:50,reps:[54,52,55]},
 {angle:180,pad:'behind the head',start:0,lastAvg:58,reps:[62,59,63]},
 {angle:225,pad:'back-left of the head',start:0,lastAvg:51,reps:[53,52,54]},
 {angle:270,pad:'on the left of the head',start:0,lastAvg:43,reps:[45,44,46]},
 {angle:315,pad:'front-left of the head',start:0,lastAvg:46,reps:[49,47,48]}
];

function workingRangeUI(){
 if(!state.workingRangeUI) state.workingRangeUI={dir:0,focus:null};
 return state.workingRangeUI;
}
function workingRangePercent(){
 return romMaxForAngle(WORKING_RANGE_DIRS[workingRangeUI().dir]?.angle??0);
}
function workingRangeMean(ns){return ns.reduce((a,b)=>a+b,0)/ns.length;}
function workingRangeRound(n){return Math.round(n);}
function workingRangePolar(cx,cy,r,deg){
 const rad=(deg-90)*Math.PI/180;
 return [cx+Math.cos(rad)*r,cy+Math.sin(rad)*r];
}
function workingRangeArc(cx,cy,r,a0,a1){
 const [x0,y0]=workingRangePolar(cx,cy,r,a0);
 const [x1,y1]=workingRangePolar(cx,cy,r,a1);
 return `M ${x0} ${y0} A ${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}`;
}
function workingRangeWedge(cx,cy,r0,r1,a0,a1){
 const [x0,y0]=workingRangePolar(cx,cy,r1,a0);
 const [x1,y1]=workingRangePolar(cx,cy,r1,a1);
 const [x2,y2]=workingRangePolar(cx,cy,r0,a1);
 const [x3,y3]=workingRangePolar(cx,cy,r0,a0);
 const large=a1-a0>180?1:0;
 return `M ${x0} ${y0} A ${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}
function workingRangeSweep(deg){return (deg/80)*90;}
function analyzeWorkingRange(dir){
 const avg=workingRangeMean(dir.reps);
 const max=Math.max(...dir.reps);
 const entry=romMapEntry(profile(),dir.angle);
 const working=Number.isFinite(entry?.max)?entry.max:max;
 const outliers=dir.reps.map((v,i)=>{
  const gap=Math.abs(v-workingRangeMean(dir.reps.filter((_,j)=>j!==i)));
  return {i,v,gap,flag:gap>=8};
 }).filter(o=>o.flag).sort((a,b)=>b.gap-a.gap);
 const without=outliers[0]?workingRangeMean(dir.reps.filter((_,i)=>i!==outliers[0].i)):avg;
 const insight=outliers[0]
  ?`R${outliers[0].i+1} is ${workingRangeRound(outliers[0].gap)}° off the others. Without it the average is ${workingRangeRound(without)}°.`
  :'';
 return {avg,max,working,outliers,insight,entry};
}

function workingRangeGauge(dir,focus){
 const a=analyzeWorkingRange(dir);
 const cx=210,cy=252,inner=78,outer=176,step=18;
 const worst=a.outliers[0];
 const workA=workingRangeSweep(a.working);
 let marks='';
 [0,20,40,60,80].forEach(t=>{
  const ang=workingRangeSweep(t);
  const [x,y]=workingRangePolar(cx,cy,outer+18,ang);
  marks+=`<text class="working-range-tick" x="${x}" y="${y+4}" text-anchor="middle">${t}°</text>`;
 });
 const [wx,wy]=workingRangePolar(cx,cy,outer+18,workA);
 marks+=`<text class="working-range-tick is-strong" x="${wx}" y="${wy+4}" text-anchor="${workA>70?'end':'middle'}">${workingRangeRound(a.working)}°</text>`;
 const reps=dir.reps.map((v,i)=>{
  const r=outer-8-i*step;
  const hot=focus===i;
  const out=worst?.i===i;
  const label=`<text class="working-range-rep-label${out?' is-out':''}" x="${workingRangePolar(cx,cy,r,-11)[0]}" y="${workingRangePolar(cx,cy,r,-11)[1]+4}" text-anchor="end">R${i+1}</text>`;
  return `<path class="working-range-rep-arc${out?' is-out':''}" d="${workingRangeArc(cx,cy,r,0,workingRangeSweep(v))}" fill="none" stroke-width="${hot?8:6.5}" stroke-linecap="round"/>${label}`;
 }).join('');
 const [lx,ly]=workingRangePolar(cx,cy,outer,workingRangeSweep(dir.lastAvg));
 const [lx0,ly0]=workingRangePolar(cx,cy,inner,workingRangeSweep(dir.lastAvg));
 const needle=workingRangePolar(cx,cy,outer+4,workA);
 return `<svg viewBox="-8 12 520 340" role="img" aria-label="Working travel ${workingRangeRound(a.working)} degrees.">
  ${marks}
  <path d="${workingRangeWedge(cx,cy,inner,outer,0,workingRangeSweep(80))}" fill="var(--muted)"/>
  <path d="${workingRangeWedge(cx,cy,inner,outer,0,workA)}" fill="var(--plot-fill)"/>
  <line class="working-range-last" x1="${lx0}" y1="${ly0}" x2="${lx}" y2="${ly}"/>
  ${reps}
  <line class="working-range-needle" x1="${cx}" y1="${cy}" x2="${needle[0]}" y2="${needle[1]}"/>
  <circle class="working-range-needle-tip" cx="${needle[0]}" cy="${needle[1]}" r="5.5"/>
 </svg>`;
}

function workingRangeChips(d,focus){
 const worst=analyzeWorkingRange(d).outliers[0];
 return d.reps.map((v,i)=>`<button type="button" class="working-range-chip${worst?.i===i?' is-out':''}" data-action="working-range-rep" data-i="${i}" aria-pressed="${focus===i}" aria-label="Rep ${i+1}, ${v} degrees">R${i+1} ${v}°</button>`).join('');
}

function workingRangeMeta(d,a){
 const delta=workingRangeRound(a.avg-d.lastAvg);
 const edit=state.actor==='coach'&&!state.guided?`<label class="working-range-edit">Saved max <input type="number" min="1" max="${SETUP_MAX_TILT}" step="0.1" value="${Number(a.working).toFixed(1)}" data-action="working-range-max" data-angle="${d.angle}"></label>`:'';
 return `<div class="working-range-stat"><strong>${workingRangeRound(a.working)}°</strong><span>${a.entry?.source==='estimated'?'Estimated from neighboring angles':hasRomMap()?'Saved max':'No saved range yet'}</span>${edit}</div>
  <span class="working-range-delta">${delta>=0?'+':'−'}${Math.abs(delta)}° avg vs last</span>`;
}

function workingRangeRail(ui){
 return `<div class="working-range-rail" role="listbox" aria-label="Pad position">${WORKING_RANGE_DIRS.map((item,i)=>{
  const flagged=!!analyzeWorkingRange(item).outliers[0];
  const name=setupDirectionNames[item.angle];
  return `<button type="button" data-action="working-range-dir" data-i="${i}" aria-pressed="${ui.dir===i}" aria-label="${item.angle} degrees, ${name}${flagged?', uneven reps':''}">
   <img alt="" data-wr-thumb="${item.angle}">
   <b>${item.angle}°</b>
   <small>${escapeHTML(name)}</small>
  </button>`;
 }).join('')}</div>`;
}

function workingRangeView(){
 const ui=workingRangeUI(),d=WORKING_RANGE_DIRS[ui.dir],a=analyzeWorkingRange(d),pr=profile();
 const name=setupDirectionNames[d.angle];
 const badge=hasRomMap()?(a.entry?.source==='estimated'?'Estimated':`Saved · ${workingRangeRound(a.working)}°`):'Not set';
 return `<section class="working-range-board" aria-label="Personal working range">
  <header class="working-range-head"><h2 tabindex="-1">Personal working range</h2><span class="badge neutral">${badge}</span></header>
  ${workingRangeRail(ui)}
  <div class="working-range-hero">
   <div class="working-range-copy">
    <p class="working-range-kicker" id="wr-kicker">${d.angle}° · ${escapeHTML(name)} · pad ${escapeHTML(d.pad)}</p>
    <div id="wr-meta">${workingRangeMeta(d,a)}</div>
    <div class="working-range-chips" id="wr-chips">${workingRangeChips(d,ui.focus)}</div>
    <p class="working-range-insight" id="wr-insight">${escapeHTML(a.insight)}</p>
   </div>
   <div class="working-range-cue-cell">
    <div class="working-range-cue" id="working-range-cue" role="img" aria-label="Pad position around a still head"></div>
   </div>
   <div class="working-range-gauge" id="wr-gauge">${workingRangeGauge(d,ui.focus)}</div>
  </div>
  <p class="working-range-note">${pr.date?`Range assessment · ${escapeHTML(pr.date)}${pr.reviewer?` · Applied by ${escapeHTML(pr.reviewer)}`:''}. `:''}They stay facing forward. The pad turns to the angle you pick.</p>
 </section>`;
}

function paintWorkingRange({turn=false}={}){
 const ui=workingRangeUI(),d=WORKING_RANGE_DIRS[ui.dir],a=analyzeWorkingRange(d),name=setupDirectionNames[d.angle];
 $$('[data-action="working-range-dir"]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.i)===ui.dir)));
 const kicker=$('#wr-kicker');
 if(kicker) kicker.textContent=`${d.angle}° · ${name} · pad ${d.pad}`;
 const meta=$('#wr-meta');
 if(meta) meta.innerHTML=workingRangeMeta(d,a);
 const chips=$('#wr-chips');
 if(chips) chips.innerHTML=workingRangeChips(d,ui.focus);
 const insight=$('#wr-insight');
 if(insight) insight.textContent=a.insight;
 const gauge=$('#wr-gauge');
 if(gauge) gauge.innerHTML=workingRangeGauge(d,ui.focus);
 if(turn) window.WorkingRangeCue?.setAngle(d.angle,{animate:true});
}

function workingRangeAfterRender(){
 if(!state.workingRangeOpen){
  window.WorkingRangeCue?.detach();
  return;
 }
 const host=$('#working-range-cue');
 if(!host) return;
 const d=WORKING_RANGE_DIRS[workingRangeUI().dir];
 window.WorkingRangeCue?.attach(host,d.angle);
}

Object.assign(actions,{
 'open-working-range':()=>{if(!person())return;state.tab='profile';state.workingRangeOpen=true;state.workingRangeUI={dir:0,focus:null};render();window.scrollTo(0,0);$('.working-range-head h2')?.focus({preventScroll:true});},
 'close-working-range':()=>{state.workingRangeOpen=false;state.tab='profile';render();window.scrollTo(0,0);$('[data-action="open-working-range"]')?.focus({preventScroll:true});},
 'working-range-dir':el=>{const i=Number(el.dataset.i);if(!Number.isInteger(i)||i<0||i>=WORKING_RANGE_DIRS.length)return;workingRangeUI().dir=i;workingRangeUI().focus=null;paintWorkingRange({turn:true});},
 'working-range-rep':el=>{const i=Number(el.dataset.i);if(!Number.isInteger(i))return;const ui=workingRangeUI();ui.focus=ui.focus===i?null:i;paintWorkingRange();},
 'working-range-max':()=>{}
});
document.addEventListener('change',event=>{
 const el=event.target;if(el.dataset.action!=='working-range-max'||state.actor!=='coach'||state.guided||!person())return;
 const angle=Number(el.dataset.angle),max=Number(el.value);
 if(!ROM_PAD_ANGLES.includes(angle)||!Number.isFinite(max))return;
 const prior=profile(),romMap={...(prior.romMap||{})};
 ROM_PAD_ANGLES.forEach(a=>{if(!romMap[a])romMap[a]={max:ROM_DEFAULT_END,source:'default'};});
 romMap[angle]={max:Math.max(1,Math.min(SETUP_MAX_TILT,max)),source:'measured'};
 state.profiles[state.personId]={...prior,romMap,applied:true,reviewer:clinician().name,date:prior.date||'Today'};
 paintWorkingRange();
});

['member-tab','breadcrumb-member','breadcrumb-directory','lock-station','signout'].forEach(key=>{
 const prev=actions[key];
 if(!prev) return;
 actions[key]=function(el){
  state.workingRangeOpen=false;
  return prev(el);
 };
});

const workingRangeOpenPerson=openDirectoryPerson;
openDirectoryPerson=function(...args){
 state.workingRangeOpen=false;
 return workingRangeOpenPerson.apply(this,args);
};

const workingRangeRender=render;
render=function(){
 workingRangeRender();
 workingRangeAfterRender();
};
