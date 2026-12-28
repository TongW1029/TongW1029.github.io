function mediation(el){
 const data=[
 [['Indirect',9.29,3.87,14.68],['Direct',.97,-11.76,13.68],['Total',10.26,-.95,21.81]],
 [['Indirect',9.53,3.97,14.84],['Direct',.30,-12.53,13.19],['Total',9.83,-1.51,21.32]],
 [['Indirect',11.02,5.85,16.14],['Direct',-1.75,-14.13,10.27],['Total',9.27,-1.74,20.04]]
 ];
 el.innerHTML=`<div class="tabs"></div>${illustratedDag()}
 <div class="explain" aria-live="polite"></div><label>Adjustment <select><option>Main model</option><option>Extended model</option><option>Shift × OSI interaction</option></select></label><p class="modelnote note"></p><div class="effects"></div><p class="note">Differences in predicted probability of grade II–III, in percentage points. Bootstrap percentile intervals use 1,995 of 2,000 resamples. Covariates omitted from the diagram.</p>`;
 const s=$('select',el);let mode=0;
 function draw(){
  $$('.via',el).forEach(p=>p.style.opacity=mode===2?.13:1);
  $$('.direct',el).forEach(p=>p.style.opacity=mode===1?.13:1);
  $('.explain',el).textContent=['The model separates the overall contrast into two proposed pathways.','The indirect pathway runs through the oxidative stress index (OSI).','The direct contrast holds the mediator distribution fixed.'][mode];
  $('.modelnote',el).textContent=['Adjusted for age, sex, BMI, marital status, and drinking.','Adds glucose, total cholesterol, triglycerides, LDL, HDL, and TSH.','Allows the OSI association to vary by shift. The indirect estimate averages the two shift conditions.'][s.selectedIndex];
  const rows=data[s.selectedIndex];
  $('.effects',el).innerHTML=forest(mode?[rows[mode-1]]:rows,-16,24);
 }
 s.onchange=draw;tabs($('.tabs',el),['Both paths','Indirect','Direct'],i=>{mode=i;draw()})
}
function glottic(el){
 el.innerHTML='<div class="tabs"></div><div class="panel"></div>';
 tabs($('.tabs',el),['Tumor stage','Demographics','Treatment','PH test','Time intervals'],i=>{
  if(i===3)return phFigure($('.panel',el))
  if(i===4)return intervalFigure($('.panel',el))
  $('.panel',el).innerHTML=`<h3>Adjusted hazard ratio</h3>${forest([[['T1b',1.49,1.15,1.94],['T2',1.96,1.65,2.33]],[['Male',1.14,.88,1.48],['Age · per year',1.05,1.04,1.06],['White',1.33,.83,2.13],['Black',1.55,.92,2.59]],[['Surgery only',.38,.27,.55],['Radiation only',.46,.35,.61],['Both',.37,.28,.50]]][i],0,2.5)}<p>${['Reference group includes T1a and T1 not otherwise specified.','Sex reference is female. Both race contrasts use the remaining race categories as the reference.','Reference group received neither treatment. The contrasts may reflect selection into treatment.'][i]}</p>`
 })
}
function thyroid(el){
 el.innerHTML='<div class="tabs"></div><div class="panel"></div>';
 tabs($('.tabs',el),['Single-cell','Bulk tissue','Survival'],i=>{
  $('.panel',el).innerHTML=[
   `<h3>13 tissue specimens</h3>${bars([['Tumor',7],['Adjacent',6]],13)}<p>After quality control, 111,952 cells remained across seven cell types. GAS6 expression in fibroblasts and AXL expression in malignant cells suggested a potential interaction.</p>`,
   `<h3>564 TCGA samples</h3>${bars([['Tumor',505],['Normal',59]],564)}<p>Eight genes implicated in cell communication also showed higher expression in tumors than in normal tissue. These included both GAS6 and AXL.</p>`,
   `<h3>Exploratory screen</h3><div class="inset">${miniFigure('genes')}<span>Eight candidates<br>Median expression split<br>Log-rank test per gene</span></div><p>The group with higher AXL expression had poorer overall survival. This comparison was one of eight exploratory tests.</p>`
  ][i]
 })
}
function nlp(el){
 el.innerHTML='<div class="tabs"></div><div class="panel"></div>';
 tabs($('.tabs',el),['Collection','Text quality','Inference'],i=>{
  $('.panel',el).innerHTML=[`<h3>Reviews by book</h3>${bars([['Book 1',461],['Book 2',448],['Book 3',461]],500)}<p>1,370 nonempty reviews across the three collections.</p>`,
  `<h3>Whitespace check</h3>${bars([['Nonempty rows',1370],['Distinct texts',1363]],1370)}<p>Seven rows repeated text after trimming. This count does not identify duplicate reviewers.</p>`,
  `<div class="inset">${miniFigure('recordtext')}<span>One selected review<br>Pretrained classifier<br>Predicted label and score</span></div><p>The original application ran one selected example at a time. A confidence score is not an accuracy estimate.</p>`][i]
 })
}
const charts={km,virta,covid,mediation,glottic,thyroid,nlp};
