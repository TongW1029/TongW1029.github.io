const $ = (q,root=document)=>root.querySelector(q);
const $$ = (q,root=document)=>Array.from(root.querySelectorAll(q));
const fmt=x=>(x>0?"+":"")+x.toFixed(2).replace("-","−");
const colors=['#0d817a','#244770'];
function tabs(el,items,on,index=0){
 el.innerHTML=items.map((s,i)=>`<button type="button" aria-pressed="${i==index}">${s}</button>`).join('');
 const set=i=>{$$('button',el).forEach((b,j)=>b.setAttribute('aria-pressed',i==j));on(i)};
 $$('button',el).forEach((b,i)=>b.onclick=()=>set(i)); set(index);
 return set;
}
function axes({xmax=1,xstep=.2,xlabel,ylabel,body,title,wide=false}){
 const x=v=>52+v/xmax*424,y=v=>188-v*166;
 let grid='';
 for(let i=0;i<=5;i++){
  const v=i/5;
  grid+=`<path d="M52 ${y(v)}H476" class="gridline"/><text x="41" y="${y(v)+4}" text-anchor="end">${v.toFixed(1)}</text>`;
 }
 for(let i=0;i<=Math.round(xmax/xstep);i++)grid+=`<text x="${x(i*xstep)}" y="207" text-anchor="middle">${+(i*xstep).toFixed(2)}</text>`;
 return `<svg class="plot" viewBox="0 0 500 238" role="img" aria-label="${title}"><g>${grid}<path d="M52 22V188H476" class="axis"/><text text-anchor="middle" transform="translate(12,105) rotate(-90)">${ylabel}</text><text x="264" y="231" text-anchor="middle">${xlabel}</text></g>${body(x,y)}</svg>`;
}
const legend=(a,b)=>`<div class="legend"><span>${a}</span><span>${b}</span></div>`;
const sample=[[2,3,-4,5,6,-7,8,9],[2,-3,4,-5,6,7,8,9]];
// Additional synthetic trace for the homepage. Positive times are events, negative times censoring.
const illustration=[[1,2.2,-3,4,5.4,-6,7,8,9,-10,11.2,12,13,-14,15.5,17.3,-18,19,21,-22,23,-24,-24,-24,-24,-24,-24,-24,-24,-24,-24,-24],
 [.6,1.3,2,2.8,3.5,4.1,4.9,-5,5.6,6,6.4,7.5,8.2,8.9,-9.5,10,11,12.1,12.8,13.5,14.5,16,17,-17.8,18.8,20,21.5,23,-24,-24,-24,-24]];
function survival(a,t){
 let s=1;
 for(const v of new Set(a.filter(v=>v>0&&v<=t)))s*=1-a.filter(z=>z===v).length/a.filter(z=>Math.abs(z)>=v).length;
 return s;
}
function logrank([a,b]){
 let u=0,v=0;
 for(const t of new Set([...a,...b].filter(i=>i>0))){
  const n=a.filter(i=>Math.abs(i)>=t).length,m=b.filter(i=>Math.abs(i)>=t).length;
  const d=a.filter(i=>i===t).length,e=b.filter(i=>i===t).length,N=n+m;
  u+=d-(d+e)*n/N;
  if(N>1)v+=n*m*(d+e)*(N-d-e)/(N*N*(N-1));
 }
 if(!v)return "Insufficient events";
 const chi=u*u/v,z=Math.sqrt(chi/2),r=1/(1+.3275911*z);
 const p=((((1.061405429*r-1.453152027)*r+1.421413741)*r-.284496736)*r+.254829592)*r*Math.exp(-z*z);
 return `χ² = ${chi.toFixed(4)} · p = ${p.toFixed(4)}`;
}
function kmChart(original,recon,mode,mini){
 const max=mini?24:10;
 return axes({xmax:max,xstep:mini?4:2,xlabel:mini?"Time (months)":"Follow-up time",ylabel:"Survival probability",title:["Original","Reconstructed","Overlaid"][mode]+" synthetic Kaplan–Meier curves for two groups",body:(x,y)=>{
 const paths=(pair,dashed=false)=>pair.map((arr,i)=>{
  let d=`M52 22`,ticks='';
  for(const t of [...new Set(arr.map(Math.abs))].sort((a,b)=>a-b)){
   const s=survival(arr,t);
   d+=`H${x(t)}V${y(s)}`;
   if(arr.includes(-t)&&t<max)ticks+=`M${x(t)} ${y(s)-4}v8`;
  }
  return `<g stroke="${colors[i]}" fill="none" stroke-width="${dashed?2:2.6}" stroke-linejoin="round"><path d="${d}" ${dashed?'stroke-dasharray="5 4"':''}/><path d="${ticks}" stroke-width="1.6"/></g>`
 }).join('');
 return (mode===2?'<g opacity=".36">'+paths(original)+'</g>'+paths(recon,true):paths(mode?recon:original))+'<g class="probe"></g>'
 }});
}
function km(el,mini){
 const source=mini?illustration:sample;
 const index=mini?7:3;
 let mode=0,time=5,event=1;
 el.innerHTML=`<div class="figtop">${legend('Group A','Group B')}<div class="tabs"></div></div><div class="graph"></div>
 <div class="readout" aria-live="polite"></div>${mini?'':`<div class="correction"><h3>Review group B at time 5</h3><p>The original shows a censoring tick. The example extraction misreads it as an event. Change the record to see the effect on both the curve and the test.</p>
 <div class="controls"><label>Time <input type="number" min="1" max="9" step="1" value="5"></label><label>Record <select><option value="1">Event</option><option value="0">Censored</option></select></label><button class="primary fix">Correct record</button><button class="reset">Reset</button></div>
 <div class="stats" aria-live="polite"></div>
 <details><summary>Inspect structured JSON</summary><pre></pre></details></div>`}`;
 function paint(){
  const edited=source.map(a=>[...a]);
  edited[1][index]=mini?8.6:(event?time:-time);
  const graph=$('.graph',el),label=$('.readout',el);
  graph.innerHTML=kmChart(source,edited,mode,mini);
  const help=mini?['Illustrative demo · Synthetic data','A delayed drop at 8.6 months · Synthetic data','Solid original · Dashed reconstruction · Synthetic data'][mode]:['Original synthetic example · Ticks indicate censoring','Reconstruction from the editable records','Solid original · Dashed reconstruction'][mode];
  label.textContent=help;
  const svg=$('svg',graph);
  const probe=t=>{
   const x=52+424*t/(mini?24:10),vals=(mode?edited:source).map(a=>survival(a,t));
   $('.probe',svg).innerHTML=`<path stroke="#678" stroke-dasharray="3 4" d="M${x} 22V188"/>`+vals.map((v,i)=>`<circle cx="${x}" cy="${188-166*v}" r="5" fill="${colors[i]}" stroke="white" stroke-width="2"/>`).join('');
   label.textContent=`${mini?'Synthetic · ':''}${mode?'Reconstructed':'Original'} · t = ${t.toFixed(1)}   A  ${(100*vals[0]).toFixed(1)}%   B  ${(100*vals[1]).toFixed(1)}%`;
  };
  svg.setAttribute('tabindex','0');svg.setAttribute('role','slider');
  let cursor=0;
  function seek(t){cursor=Math.min(mini?24:10,Math.max(0,Math.round(t*10)/10));probe(cursor);svg.setAttribute('aria-valuenow',cursor);svg.setAttribute('aria-valuetext',label.textContent)}
  svg.setAttribute('aria-valuemin',0);svg.setAttribute('aria-valuemax',mini?24:10);svg.setAttribute('aria-valuenow',0);
  svg.onpointermove=e=>{const rect=svg.getBoundingClientRect();seek(((e.clientX-rect.left)/rect.width*500-52)/424*(mini?24:10))};
  svg.onpointerdown=svg.onpointermove;
  svg.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();seek(cursor+(e.key=='ArrowLeft'?-1:1))}};
  svg.onblur=svg.onpointerleave=()=>{$('.probe',svg).innerHTML='';label.textContent=help};
  if(mini)return;
  const err=Math.max(...Array.from({length:10},(_,i)=>Math.abs(survival(source[1],i)-survival(edited[1],i))));
  $('.stats',el).innerHTML=`<div>Original log-rank<strong>${logrank(source)}</strong></div><div>Reconstructed<strong>${logrank(edited)}</strong></div><div>Max gap · B (percentage points)<strong>${(err*100).toFixed(1)}</strong></div>`;
  $('pre',el).textContent=JSON.stringify({study_title:"Demo Kaplan-Meier Extraction",note:"Illustrative demo / Synthetic data",groups:edited.map((a,i)=>({name:"Treatment "+'AB'[i],observations:a.map(v=>({time:Math.abs(v),event:+(v>0)}))}))},null,2)
 }
 const set=tabs($('.tabs',el),['Original','Reconstructed','Overlay'],i=>{mode=i;paint()},mini?0:2);
 if(mini)return;
 const input=$('input',el),select=$('select',el);
 function update(){if(!input.checkValidity()||!input.value){input.value=time;return}time=+input.value;event=+select.value;set(2)}
 input.onchange=select.onchange=update;
 $('.fix',el).onclick=()=>{input.value=5;select.value=0;update()};
 $('.reset',el).onclick=()=>{input.value=5;select.value=1;update()};
}
function forest(rows,lo,hi,nullVal=0){
 const pos=v=>100*(v-lo)/(hi-lo);
 return `<div class="forest">${rows.map(([label,v,l,h])=>`<div><span>${label}</span><div class="range"><i style="left:${pos(nullVal)}%"></i><b style="left:${pos(l)}%;width:${pos(h)-pos(l)}%"></b><em style="left:${pos(v)}%"></em></div><strong>${v.toFixed(2)} <small>(${l.toFixed(2)}, ${h.toFixed(2)})</small></strong></div>`).join('')}</div><p class="note">Dots show estimates with 95% intervals. The vertical line marks ${nullVal?'HR = 1':'zero difference'}.</p>`
}
function virta(el,mini){
 el.innerHTML=`<div class="tabs"></div><div class="panel"></div>`;
 const p=$('.panel',el);
 tabs($('.tabs',el),['Trajectory','Cohort','Exposure','Sensitivity'],i=>{
  if(i===0)p.innerHTML=`<h3>Adjusted change in eGFR</h3><div class="legend"><span>Visit model</span><span>Linear trend</span></div>
  <svg class="plot" viewBox="0 0 500 218" role="img" aria-label="Estimated change from baseline at years one and two, 6.60 then 5.81 versus 3.38 then 6.77 for linear time">
  ${[0,2,4,6,8].map(t=>`<path d="M45 ${181-19*t}H465" class="gridline"/><text x="25" y="${185-19*t}">${t}</text>`).join('')}
  <path d="M55 181L250 116.78L445 52.37" stroke="${colors[1]}" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/>
  <path d="M55 181L250 55.6L445 70.61" stroke="${colors[0]}" stroke-width="3" fill="none"/>
  ${['Baseline','Year 1','Year 2'].map((t,i)=>`<circle cx="${55+195*i}" cy="${[181,55.6,70.61][i]}" r="5" fill="${colors[0]}"/><text x="${55+195*i}" y="206" text-anchor="middle">${t}</text>`).join('')}
  <text x="250" y="41" text-anchor="middle">+6.60</text><text x="445" y="95" text-anchor="middle">+5.81</text></svg><p class="note">mL/min/1.73 m² from baseline · Visit estimates connected for readability. Year 2 sums the rounded contrasts.</p>
  ${mini?'':forest([['Baseline to year 1',6.60,5.86,7.34],['Year 1 to year 2',-.79,-1.69,.10]],-2,8)}`;
  if(i===1)p.innerHTML=cohortFigure();
  if(i===2){
   p.innerHTML=`<h3>BHB and change in eGFR</h3><label>Recorded-day threshold <select><option>≥ 0.5 mmol/L</option><option>≥ 0.3 mmol/L</option></select></label><div class="est"></div><p class="note">Adjusted difference in eGFR change (mL/min/1.73 m²) per 10 percentage points more recorded days at or above the threshold.</p>`;
   const select=$('select',p);select.onchange=()=>$('.est',p).innerHTML=forest([['Year 1 · n = 921',...(select.selectedIndex?[.71,.40,1.02]:[.60,.34,.86])],['Year 2 · n = 633',...(select.selectedIndex?[.36,-.04,.76]:[.38,.04,.73])]],-.15,1.15);select.onchange()
  }
  if(i===3)p.innerHTML=`<h3>Annual eGFR slope</h3>${forest([['Main · 1,318',3.38,2.96,3.81],['Full window · 1,315',3.39,2.97,3.81],['≥30 days · 1,186',3.42,2.98,3.86],['≥90 days · 869',3.52,3.02,4.02]],-.2,4.3)}<p class="note">mL/min/1.73 m² per year. Requiring more days with BHB readings reduced the sample.</p>`
 })
}
function bars(rows,max,digits=0){
 return rows.map(([label,n])=>`<div class="bar"><span>${label}</span><div><i style="width:${100*n/max}%"></i></div><b>${n.toFixed(digits)}</b></div>`).join('')
}
function covid(el,mini){
 el.innerHTML='<div class="tabs"></div><div class="panel"></div>';
 const p=$('.panel',el);
 tabs($('.tabs',el),['Models','ROC','Precision–recall','Importance','Vital signs','Calibration'],i=>{
 if(i===0){
  p.innerHTML=`<h3>Held-out model comparison</h3><label>Metric <select><option>Test Brier ↓</option><option>Test AUROC ↑</option><option>Validation Brier ↓</option></select></label><div class="output"></div><p class="note">Final report · 269 simulated cases per split. Lower Brier means smaller probability errors. The forest scores varied on rerun.</p>`;
  const s=$('select',p);
  s.onchange=()=>{const m=s.selectedIndex;
  $('.output',p).innerHTML=`<table><thead><tr><th>Model</th><th>Baseline</th><th>+ Vitals</th></tr></thead><tbody>${['Logistic regression','Decision tree','Random forest'].map((t,j)=>`<tr><th>${t}</th>${[[[.1938,.2059],[.2093,.2093],[.1981,.2038]],[[.769,.754],[.721,.721],[.765,.748]],[[.1917,.2068],[.2193,.2237],[.2055,.2114]]][m][j].map(n=>'<td>'+n.toFixed(m==1?3:4)+'</td>').join('')}</tr>`).join('')}</tbody></table>`};s.onchange()
 }
 if(i===1||i===2){
  const pr=i===2;
  p.innerHTML=`<h3>Logistic regression · Test set</h3>${legend("Baseline","+ Vitals")}<div class="lines"></div><label>Risk threshold <output></output><input aria-label="Risk threshold in percent" type="range" min="0" max="100" value="50"></label><div class="values" aria-live="polite"></div><p class="note">Recomputed on 269 simulated cases at 1% threshold intervals. Dashes show ${pr?'event prevalence':'chance discrimination'}. Precision is unavailable when no cases are flagged.</p>`;
  const slider=$('input',p);
  slider.oninput=()=>{
   const t=+slider.value;
   $('output',p).textContent=t+'%';
   const counts=[COVID.baseline,COVID.vitals],coords=([a,b])=>pr?[a/129,a/(a+b)]:[b/140,a/129];
   $('.lines',p).innerHTML=axes({xlabel:pr?'Recall':'False positive rate',ylabel:pr?'Precision':'True positive rate',title:pr?'Precision versus recall':'Receiver operating characteristic',body:(x,y)=>`<path d="M52 ${y(pr?129/269:0)}L476 ${y(pr?129/269:1)}" fill="none" stroke="#99aaa9" stroke-dasharray="5 4"/>`+counts.map((a,j)=>{
    const [u,v]=coords(a[t]);
    return `<path d="M${a.map(coords).filter(z=>isFinite(z[1])).map(([u,v])=>x(u)+','+y(v)).join('L')}" stroke="${colors[j]}" stroke-width="2.5" fill="none"/>${isFinite(v)?`<circle cx="${x(u)}" cy="${y(v)}" r="5" stroke="white" fill="${colors[j]}"/>`:''}`
   }).join('')});
   $('.values',p).innerHTML=counts.map((a,j)=>{const [tp,fp]=a[t];return `<div>${j?'+ Vitals':'Baseline'} · ${tp} true positives, ${fp} false positives · ${pr?'Precision '+(tp+fp?(tp/(tp+fp)).toFixed(3):'—'):'FPR '+(fp/140).toFixed(3)} · Recall ${(tp/129).toFixed(3)}</div>`}).join('')
  };slider.oninput()
 }
 if(i===3)p.innerHTML=`<h3>Permutation importance</h3>${bars(COVID.importance.map(v=>[v.label,v.increase]),.07,4)}<p class="note">Mean increase in test Brier score across five shuffles per input in the baseline logistic model. Larger changes suggest greater reliance on the input.</p>`;
 if(i===4)p.innerHTML=vitalFigure()
 if(i===5)calibration(p)
 },mini?1:0)
}
