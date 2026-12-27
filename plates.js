const fields={
 ai:{title:'From figures to evidence',img:'neuron',
 focus:'Human review and model evaluation',
 text:'A tick on a survival curve can be mistaken for an event. A risk score can look convincing even when it overstates the probability of illness. These projects make both kinds of error easier to inspect.',
 lines:[
 ['km','Multimodal extraction','Convert estimated event and censoring times into editable JSON, then compare corrected Kaplan–Meier curves.'],
 ['covid','Prediction and calibration','Compare six model specifications on simulated admissions. Examine test errors, calibration, and the effect of adding vital signs.'],
 ['nlp','Natural language processing','Pair Chinese reviews with pretrained sentiment predictions for inspection in their original context.']],
 tools:'Python · R · JSON Schema · Transformers'},
 bio:{title:'Clinical outcomes over time',img:'virta',focus:'Survival and longitudinal methods',
 text:'An average slope can obscure two distinct periods of follow-up. A single hazard ratio can do the same. These studies examine how the choice of time scale shapes interpretation.',
 lines:[
 ['virta','Longitudinal modeling','Contrast a random-intercept annual slope with visit-specific changes in kidney function.'],
 ['glottic','Survival analysis','Estimate adjusted mortality hazards, test proportionality, and examine stage contrasts across follow-up.'],
 ['mediation','Causal mediation methods','Separate proposed direct and indirect pathways, then evaluate overlap and bootstrap uncertainty.'],
 ['thyroid','Cancer genomics','Interpret evidence from single-cell profiles, bulk expression, and exploratory survival comparisons.']],
 tools:'R · survival · lme4 · SAS · statsmodels'},
 data:{title:'Defining a clinical cohort',img:'scope',focus:'Clinical records and data quality',
 text:'A missing reading, a measured zero, and an observation outside the analysis window have different meanings. Distinguishing them changes which patients and measurements enter a model.',
 lines:[
 ['virta','Exposure construction','Anchor each 180-day window at the first ketone reading and check how the cohort changes.'],
 ['covid','Longitudinal record linkage','Link simulated time-stamped results to admissions, check join cardinality, and quantify measurement coverage.'],
 ['mediation','Outcome reconciliation','Check an inverted binary field against ultrasound grades before modeling.']],
 tools:'SQL · pandas · dplyr · R Markdown'}
};
function expertise(){
 return `<section id="expertise" class="wrap expertise"><h2>Research expertise</h2>
 <div class="fieldtabs">${profile.expertise.map((key,i)=>`<button data-field="${key}" aria-controls="fieldpanel"><span>0${i+1}</span>${skills[key][0]}</button>`).join('')}</div>
 <div id="fieldpanel"></div><div id="experiments"></div></section>`
}
function openField(k){
 const f=fields[k],root=$('#fieldpanel');
 const demo=$('#experiments'),available=['km','nlp'].filter(key=>order.includes(key));
 demo.hidden=k!=='ai'||!available.length;
 if(!demo.hidden&&!demo.childElementCount)mountExperiment(demo,available);
 $$('.fieldtabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.field===k));
 const more={ai:['Model evaluation','In the simulated hospital cohort, baseline logistic regression had the lowest validation Brier score. An independent test split then allowed assessment of calibration and discrimination.'],
 bio:['Oncology in SAS','For primary central nervous system lymphoma, PROC LIFETEST compared overall survival by EBER status. Risk tables accompanied the Kaplan–Meier curves.'],
 data:['Hospital data in SQL','Two LEFT JOINs and a common table expression preserved physicians with no lab orders in a hospital database exercise. Counting the order ID kept those physicians in the denominator with a count of zero.']}[k];
 const figKey=f.lines.find(([key])=>order.includes(key))?.[0];
 root.innerHTML=`<div class="frontispiece">${figKey?`<a class="fieldfig" href="${link(figKey)}">${resultFigure(figKey)}<span>${studies[figKey].short} ${icon('up')}</span></a>`:''}<div class="platefoot"><span>${f.focus}</span><small>${f.tools}</small></div></div>
 <div class="fieldtext"><h3>${f.title}</h3><p>${f.text}</p>
 ${f.lines.filter(([key])=>order.includes(key)).map(([key,name,detail])=>`<a href="${link(key)}"><strong>${name} ${icon('up')}</strong><span>${detail}</span></a>`).join('')}
 <details class="method"><summary>${more[0]}</summary><p>${more[1]}</p></details></div>`
}
const routes={
 km:[
 ['Read the plot','2 study groups','The image prompt asks the model to identify the time scale, name each group, and distinguish vertical drops from censoring ticks. Available risk counts help constrain the reconstruction.','lens'],
 ['Structure the output','Time + indicator','A strict schema requires a time and an event indicator for each observation. Valid JSON can still contain a visual error.','record'],
 ['Review a mark','Time 5 · Group B','The synthetic example deliberately labels a censoring mark as an event. Correcting the indicator removes an artificial drop while retaining the time at which follow-up ends.','tick'],
 ['Check the result','2 survival curves','Recompute the product of conditional survival probabilities and the log-rank test. The largest vertical difference from the reference checks reconstruction in this example.','kmplot']],
 virta:[
 ['Define eligibility','1,365 eligible','Of 1,567 source participants, 1,365 met the criteria for diabetes, kidney disease stage, and baseline eGFR. The trajectory and exposure analyses then used overlapping groups.','virta'],
 ['Anchor the window','1,323 with BHB','The first reading starts the 180-day clock. This retained 40 later starters beyond the 1,283 identifiable under a fixed enrollment window. Days without measurements do not count as zero.','window'],
 ['Model follow-up','2,872 measurements','The fully adjusted mixed model used 1,318 participants with complete covariates. A participant-specific intercept accounts for repeated measures within a person.','visit'],
 ['Test sensitivity','869 with ≥90 days','Requiring at least 90 days of BHB readings reduced the adjusted sample to 869. The estimated annual slope was 3.52 mL/min/1.73 m², compared with 3.38 in the main model.','slope']],
 covid:[
 ['Link records','708,106 source rows','A left join preserved all 1,345 simulated baseline records after aggregation. Checks verified unique identifiers in the baseline and combined tables, unchanged row order, and disjoint evaluation sets.','covid'],
 ['Define features','32 added variables','Five vital signs contributed six summaries each. Two additional variables captured the shares of readings with low oxygen saturation or rapid breathing. Admission and outcome times were unavailable.','window'],
 ['Separate patients','807 / 269 / 269','Stratified sampling separated training, validation, and test patients. Median imputation used only the corresponding training or development sample.','split'],
 ['Assess probabilities','129 test events','The held-out evaluation compares the Brier score, ranking, and calibration. Paired resampling keeps both predictions for each patient together so uncertainty reflects their dependence.','cal']],
 mediation:[
 ['Define shifts','309 workers','The comparison includes 110 night workers and 199 day workers. The exposure is the observed shift schedule.','mediation'],
 ['Verify the outcome','116 higher grades','Ultrasound grades II and III form the higher-grade group. Reconciliation confirmed the original result field had the opposite direction to the analytic indicator.','ultrasound'],
 ['Assess overlap','33 of 110','Thirty-three night workers had oxidative stress values outside the range seen among day workers. Counterfactual comparisons in this region require extrapolation.','overlap'],
 ['Quantify uncertainty','1,995 successful fits','Each bootstrap draw resampled workers once and used the same draw for the mediator and outcome models. Five adjusted fits failed out of 2,000 attempts.','indirect']],
 thyroid:[
 ['Profile cells','13 specimens','Seven tumor and six adjacent specimens contributed 111,952 cells after quality control. The team annotated seven cell populations, including fibroblasts and malignant cells.','thyroid'],
 ['Identify signals','GAS6 and AXL','CellPhoneDB analysis highlighted candidate ligand–receptor interactions. Expression in neighboring cell populations supports a hypothesis about communication.','scope'],
 ['Compare tissues','564 TCGA samples','A separate dataset supplied 505 tumor and 59 normal samples for tissue-level differential expression analysis. Its denominator is tissue specimens, not individual cells.','tissue'],
 ['Relate to survival','8 candidate genes','The team divided expression at each gene’s median and compared survival with log-rank tests. The exploratory AXL association requires validation in independent samples.','genes']],
 glottic:[
 ['Define survival','4,422 records','Follow-up runs from diagnosis to death or last contact. Both cancer and other causes of death count as events in the overall survival endpoint.','glottic'],
 ['Handle missingness','4,285 complete cases','The fitted model excluded 137 incomplete records. Its 619 deaths provide the event information for estimating hazard ratios.','complete'],
 ['Fit the model','5 adjustment terms','The comparison groups T1a with T1 not otherwise specified. The model also includes sex, age at diagnosis, race, and treatment.','stage'],
 ['Examine time','405 / 214 deaths','A follow-up fit allowed distinct baseline hazards by treatment and separate stage contrasts through month 24 and thereafter. There were 405 deaths in the earlier interval and 214 later.','timehr']],
 nlp:[
 ['Collect reviews','3 books','Beautiful Soup and pandas supported collection and cleaning. Counts refer to nonempty review rows across the three collections.','nlp'],
 ['Audit the text','1,363 distinct texts','Trimming whitespace reduced 1,370 entries to 1,363 distinct strings. Repeated text alone does not establish duplicate reviewers.','books'],
 ['Retrieve a review','Single text input','MySQL supports filters and pagination for browsing. The classifier reads one review from a separate CSV by row number.','recordtext'],
 ['Inspect inference','Label and score','Streamlit presents the original review alongside the pretrained model output. The score describes this prediction. Assessing accuracy requires independently labeled reviews.','label']]
};
function miniFigure(kind){
 if(kind==='lens')return miniFigure('kmplot');
 const t=(x,y,str,size=13,fill='#204360')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="middle">${str}</text>`;
 const path=(d,color='#127c79',width=2,other='')=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${other}/>`;
 const dot=(x,y,r=4,color='#087974')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
 const multi=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 let g='';
 const ink='#25476a',gold='#ad6a2a',teal='#107b77';
 const ratios={split:[807,269,269],overlap:[33,77],complete:[4285,137],tissue:[505,59],books:[461,448,461]};
 const intervals={stage:[[1.49,1.15,1.94],[1.96,1.65,2.33]],slope:[[3.38,2.96,3.81],[3.39,2.97,3.81],[3.42,2.98,3.86],[3.52,3.02,4.02]],indirect:[[9.29,3.87,14.68],[.97,-11.76,13.68],[10.26,-.95,21.81]],timehr:followup.hr.slice(0,2)};
 const linesByType={virta:['1,567 screened','1,365 eligible'],covid:['708,106 rows','1,345 admissions'],mediation:['110 night shifts','199 day shifts'],ultrasound:['193 lower grades','116 higher grades'],thyroid:['7 tumor · 6 adjacent','111,952 cells'],scope:['Fibroblasts · GAS6','Tumor cells · AXL'],glottic:['4,422 records','137 incomplete'],nlp:['3 books','1,370 reviews']};
 if(linesByType[kind]){
  const [a,b]=linesByType[kind];g=path('M12 52H168','#9abcb9',1)+t(90,36,a,15)+t(90,78,b,16,teal)
 }else if(ratios[kind]){
  const v=ratios[kind],total=v.reduce((s,n)=>s+n,0);let cum=0;
  g=v.map((n,i)=>{const a=2*Math.PI*cum/total-Math.PI/2,b=a+2*Math.PI*n/total;cum+=n;
   return path(`M${90+37*Math.cos(a)} ${53+37*Math.sin(a)} A37 37 0 ${n>total/2?1:0} 1 ${90+37*Math.cos(b)} ${53+37*Math.sin(b)}`,[teal,gold,ink][i],11)
  }).join('')+t(90,59,total.toLocaleString('en-US'),18)
 }else if(intervals[kind]){
  const v=intervals[kind],left=Math.min(...v.map(r=>r[1]))-.2,right=Math.max(...v.map(r=>r[2]))+.2;
  const x=n=>14+152*(n-left)/(right-left);
  g=v.map(([pt,l,h],i)=>{const y=(i+1)*106/(v.length+1);return path(`M${x(l)} ${y}H${x(h)}`,i%2?ink:teal,2.5)+dot(x(pt),y,5,i%2?ink:teal)}).join('');
 }else if(kind==='window'){
  const end=id==='virta'?179:24;
  g=path('M16 46H164',ink,1)+path('M16 46H164',teal,6,'stroke-dasharray="2 4"')+dot(16,46,6)+dot(164,46,6,gold)+t(20,72,0)+t(155,72,end)+t(90,28,end===24?'Hours':'Days',14)
 }else if(kind==='visit'){
  g=path('M20 81H160',ink,1)+path('M20 81L90 20L160 27',teal,2.5)+dot(20,81)+dot(90,20)+dot(160,27)+t(90,98,'Years 0, 1, 2')
 }else if(kind==='cal'){
  g=path('M46 94L134 6',ink,1,'stroke-dasharray="3 3"')+followup.base.bins.map(d=>dot(46+88*d.expected,94-88*d.observed,5)).join('')
 }else if(kind==='genes'){
  g=['ADGRG1','AGRN','ANXA1','AXL','CDH6','COL3A1','GAS6','NRP2'].map((s,i)=>t(i%2?128:52,24+Math.floor(i/2)*22,s,14,s==='AXL'?gold:ink)).join('')
 }else if(kind==='tick'||kind==='kmplot'){
  const x=a=>18+a*16,y=s=>87-s*69;
  g=sample.map((arr,i)=>path('M18 18'+arr.map(v=>`H${x(Math.abs(v))}V${y(survival(arr,Math.abs(v)))}`).join(''),i?ink:teal)).join('');
  if(kind==='tick'){const h=y(survival(sample[1],5));g+=path(`M98 ${h-6}v12`,ink)+`<circle cx="98" cy="${h}" r="15" stroke="${gold}" stroke-width="2" fill="none"/>`}
 }else{
  const lines={record:['{','"time": 5,','"event": 0','}'],recordtext:['SELECT','review text','by row ID'],label:['Review text','Sentiment','Model score']}[kind];
  g=lines.map((s,i)=>t(90,(i+1)*106/(lines.length+1)+4,s,15,i===1?teal:ink)).join('')
 }
 return `<svg viewBox="0 0 180 106" aria-hidden="true">${g}</svg>`
}
function workflow(k){
 const r=routes[k];
 return `<section class="workflow"><div class="kicker">Research workflow</div><h2>${({km:'From plot to reconstructed record',covid:'From first measurement to test set',glottic:'Checking a survival model',virta:'From irregular readings to a trajectory',mediation:'Testing a proposed pathway',thyroid:'From cell populations to survival',nlp:'From reviews to model output'})[k]}</h2>
 <div class="stages">${r.map(([name,value,explain,kind],i)=>`<button aria-controls="decision" aria-pressed="${i===0}"><span class="mini">${miniFigure(kind)}</span><span class="stepno">0${i+1}</span><strong>${name}</strong><small>${value}</small></button>`).join('')}</div>
 <div id="decision" aria-live="polite"></div></section>`
}
function initPlates(){
 if(!id){
  $$('.fieldtabs button').forEach(b=>b.onclick=()=>openField(b.dataset.field));
  openField(profile.expertise[0]);
 }else if($('.stages')){
  const btns=$$('.stages button');
  btns.forEach((b,i)=>b.onclick=()=>{
   btns.forEach(x=>x.setAttribute('aria-pressed',x===b));
   $('#decision').innerHTML=`<strong>${routes[id][i][0]}</strong><p>${routes[id][i][2]}</p>`;
  });btns[0].click()
 }
}
