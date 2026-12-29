const routes={
 km:[
 ['Read the plot','2 study groups','The image prompt asks the model to identify the time scale, name each group, and distinguish vertical drops from censoring ticks. Available risk counts help constrain the reconstruction.','lens'],
 ['Validate the output','Time + indicator','The app checks for a numeric time and a binary event indicator. Open the records below the plot to see how a tick can pass validation even when it is coded as a death.','record'],
 ['Review a mark','Time 5 · Group B','In the plot above, change the group B record at time 5 from an event to censoring. The estimated survival curve should no longer drop at that time.','tick'],
 ['Check the result','2 survival curves','Recompute the product of conditional survival probabilities and the log-rank test. Use the overlay to check the largest gap between the reconstructed and reference curves.','kmplot']],
 virta:[
 ['Define eligibility','1,365 eligible','Of 1,567 source participants, 1,365 met the criteria for diabetes, kidney disease stage, and baseline eGFR. The trajectory and exposure analyses then used overlapping groups.','virta'],
 ['Anchor the window','1,323 with BHB','The first beta-hydroxybutyrate (BHB) reading starts the 180-day window. This retained 40 later starters beyond the 1,283 identifiable under a fixed enrollment window. Days without measurements do not count as zero.','window'],
 ['Model follow-up','2,872 measurements','The fully adjusted mixed model used 1,318 participants with complete covariates. A separate intercept for each person accounts for repeated measurements. Modeling time by visit allowed the two annual changes to differ.','visit'],
 ['Test sensitivity','869 with ≥90 days','Requiring at least 90 days of BHB readings reduced the adjusted sample to 869. The estimated annual slope was 3.52 mL/min/1.73 m², compared with 3.38 in the main model.','slope']],
 covid:[
 ['Link records','708,106 source rows','I summarized simultaneous readings by their median. A left join preserved all 1,345 simulated hospitalizations, with one row per patient and no overlap between evaluation sets.','covid'],
 ['Define features','32 added variables','Five vital signs contributed six summaries each. Two additional variables captured the shares of readings with low oxygen saturation or rapid breathing. Each window began with the first recorded measurement.','features'],
 ['Separate patients','807 / 269 / 269','Stratified sampling separated training, validation, and test patients. Median imputation used only the corresponding training or development sample.','split'],
 ['Assess probabilities','129 test events','The held-out evaluation compares the Brier score, ranking, and calibration. Paired resampling keeps both predictions for each patient together so uncertainty reflects their dependence.','cal']],
 mediation:[
 ['Outcome harmonization','116 higher grades','The original indicator ran in the opposite direction to the ultrasound grades. We checked it against the source records and coded grades II–III as the higher-grade outcome.','ultrasound'],
 ['Mediation modeling','309 workers','We estimated how night work related to the oxidative stress index (OSI), then modeled the probability of a higher nodule grade using both shift and OSI.','mediator'],
 ['Overlap assessment','33 of 110 outside range','For 33 night workers, no day worker had an OSI value that high or low. The comparison for these workers depends on extrapolation.','overlap'],
 ['Robustness checks','1,995 of 2,000 fits','We resampled workers jointly for both models. The adjusted bootstrap interval used 1,995 successful fits. We also varied the covariates and tested a shift-by-OSI interaction.','indirect']],
 thyroid:[
 ['Profile cells','13 specimens','Seven tumor and six adjacent specimens contributed 111,952 cells after quality control. The team annotated seven cell populations, including fibroblasts and malignant cells.','thyroid'],
 ['Identify signals','GAS6 and AXL','CellPhoneDB identified GAS6 in fibroblasts and its receptor AXL in malignant cells as a candidate signaling pair. Expression alone cannot establish that signaling occurred.','scope'],
 ['Compare tissues','564 TCGA samples','The team compared 505 tumors with 59 normal samples in TCGA. Eight genes, including GAS6 and AXL, appeared both in the cell communication analysis and among genes with higher expression in tumors.','tissue'],
 ['Relate to survival','8 candidate genes','For each of the eight genes, a log-rank test compared survival above and below the median expression level. Higher AXL expression was associated with poorer overall survival. Eight comparisons make this an exploratory finding.','genes']],
 glottic:[
 ['Define survival','4,422 records','Follow-up runs from diagnosis to death or last contact. Both cancer and other causes of death count as events in the overall survival endpoint.','glottic'],
 ['Handle missingness','4,285 complete cases','The fitted model excluded 137 incomplete records. Its 619 deaths provide the event information for estimating hazard ratios.','complete'],
 ['Fit the model','5 adjustment terms','The comparison groups T1a with T1 not otherwise specified. The model also includes sex, age at diagnosis, race, and treatment.','stage'],
 ['Examine time','405 / 214 deaths','A follow-up fit allowed distinct baseline hazards by treatment and separate stage contrasts through month 24 and thereafter. There were 405 deaths in the earlier interval and 214 later.','timehr']],
 nlp:[
 ['Collect reviews','3 books','Beautiful Soup and pandas supported collection and cleaning. Counts refer to nonempty review rows across the three collections.','nlp'],
 ['Audit the text','1,363 distinct texts','Trimming whitespace reduced 1,370 entries to 1,363 distinct strings. Repeated text alone does not establish duplicate reviewers.','books'],
 ['Retrieve a review','Single text input','MySQL supports filters and pagination for browsing. For inference, the original app retrieved the selected text from a separate CSV.','recordtext'],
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
 const linesByType={virta:['1,567 screened','1,365 eligible'],covid:['708,106 rows','1,345 admissions'],ultrasound:['193 lower grades','116 higher grades'],thyroid:['7 tumor · 6 adjacent','111,952 cells'],scope:['Fibroblasts · GAS6','Tumor cells · AXL'],glottic:['4,422 records','137 incomplete'],nlp:['3 books','1,370 reviews']};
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
 }else if(kind==='mediator'){
  g=path('M23 76L90 25L157 76',teal,2)+path('M23 76H157',ink,1.5,'stroke-dasharray="4 3"')+
    dot(23,76,6,ink)+dot(90,25,6,teal)+dot(157,76,6,ink)+t(90,13,'OSI',13,teal)+t(23,97,'Shift')+t(156,97,'Grade')
 }else if(kind==='window'){
  const end=179;
  g=path('M16 46H164',ink,1)+path('M16 46H164',teal,6,'stroke-dasharray="2 4"')+dot(16,46,6)+dot(164,46,6,gold)+t(20,72,0)+t(155,72,end)+t(90,28,'Days',14)
 }else if(kind==='features'){
  g=Array.from({length:30},(_,i)=>dot(33+19*(i%6),14+13*Math.floor(i/6),3.6,teal)).join('')+dot(152,33,5,gold)+dot(152,47,5,gold)+t(90,94,'5 × 6 + 2 features',13)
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
 if($('.stages')){
  const btns=$$('.stages button');
  btns.forEach((b,i)=>b.onclick=()=>{
   btns.forEach(x=>x.setAttribute('aria-pressed',x===b));
   $('#decision').innerHTML=`<strong>${routes[id][i][0]}</strong><p>${routes[id][i][2]}</p>`;
  });btns[0].click()
 }
}
