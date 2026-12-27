function calibration(p){
 p.innerHTML=`<h3>Calibration on the test set</h3><label>Logistic model <select><option>Baseline</option><option>Baseline + vitals</option></select></label><div class="calview"></div>`;
 const s=$('select',p);
 s.onchange=()=>{
  const d=s.selectedIndex?followup.vitals:followup.base;
  const bins=d.bins,pc=x=>(100*x).toFixed(1)+'%';
  $('.calview',p).innerHTML=axes({xlabel:'Mean predicted probability',ylabel:'Observed fraction',title:'Five risk groups compared with perfect calibration',body:(x,y)=>`<path d="M52 188L476 22" stroke="#947553" stroke-dasharray="5 4" fill="none"/>`+bins.map(b=>`<g><path stroke="#22857f" stroke-width="2" d="M${x(b.expected)} ${y(b.expected)}V${y(b.observed)}"/><circle cx="${x(b.expected)}" cy="${y(b.observed)}" r="6" fill="#107b77" stroke="white" stroke-width="2"/><text x="${x(b.expected)+10}" y="${y(b.observed)-5}">Q${b.group}</text></g>`).join('')})+
  `<div class="stats"><div>Predicted mean<strong>${pc(d.mean)}</strong></div><div>Observed<strong>48.0%</strong></div><div>Calibration slope<strong>${d.slope.toFixed(3)}</strong></div><div>Intercept¹<strong>${d.intercept.toFixed(3)}</strong></div></div>
  <p class="note">The dashed line shows exact agreement. Points group 269 simulated cases into five risk bands for each model. A slope below 1 suggests predictions may be too extreme. ¹Intercept estimated with slope fixed at 1.</p>
  <details><summary>Risk groups and event counts</summary><table><thead><tr><th>Band</th><th>Events</th><th>Predicted</th><th>Observed</th></tr></thead><tbody>${bins.map(b=>`<tr><th>Q${b.group}</th><td>${b.events}/${b.n}</td><td>${pc(b.expected)}</td><td>${pc(b.observed)}</td></tr>`).join('')}</tbody></table></details>`
 };s.onchange()
}
function cohortFigure(){
 return `<h3>Two overlapping analyses</h3><div class="cohortfig">
 <div class="trunk"><strong>1,567</strong><span>Source participants</span></div>
 <div class="exclusion">202 did not meet baseline criteria</div>
 <div class="trunk retained"><strong>1,365</strong><span>Eligible adults</span></div>
 <svg aria-hidden="true" viewBox="0 0 460 66" preserveAspectRatio="none"><path d="M230 0V10C230 48 115 17 115 65" stroke="#21837e"/><path d="M230 0V10C230 48 345 17 345 65" stroke="#325170"/></svg>
 <div class="branch"><div><b>1,318</b>Overall model<small>Complete covariates<br>2,872 eGFR measures</small></div><div><b>1,323</b>BHB cohort<small>At least one reading<br>180-day window</small></div></div></div><p class="note">The overall model did not require a BHB reading. The paired exposure analyses included 921 participants at year one and 633 at year two.</p>`
}
function vitalFigure(){
 return `<h3>First recorded observation to hour 24</h3>
 <div class="clockline"><strong>0 h</strong><i></i><strong>24 h</strong></div>
 <p class="note">Share of 1,345 simulated admissions with a usable reading before hour 24. Actual admission and event times were unavailable.</p>
 ${bars(followup.coverage.map(({vital,n})=>[({dbp:'Diastolic BP',hr:'Heart rate',rr:'Respiratory rate',sbp:'Systolic BP',spo2:'Oxygen saturation'})[vital],100*n/1345]),100,1)}
 <div class="formula"><span><b>5 × 6</b>Vital summaries</span>+<span><b>2</b>Threshold shares</span>=<span><b>32</b>Features</span></div>
 <p class="note">Each vital contributed availability, mean, minimum, maximum, standard deviation, and change. Two shares captured oxygen saturation below 90% and respiratory rates of at least 30 per minute.</p>`;
}
function phFigure(p){
 const names=['Tumor stage','Sex','Age','Race','Treatment','Global'];
 p.innerHTML=`<h3>Do hazard ratios stay constant?</h3>
 <table><thead><tr><th>Term</th><th>χ²</th><th>df</th><th>p</th></tr></thead><tbody>${followup.ph.map(([x,df,v],i)=>`<tr><th>${names[i]}</th><td>${x.toFixed(2)}</td><td>${df}</td><td>${v<.001?'&lt;0.001':v.toFixed(3)}</td></tr>`).join('')}</tbody></table>
 <p class="note">Follow-up analysis · Scaled Schoenfeld residuals with Kaplan–Meier transformed time. The global test and the stage and treatment terms show evidence against proportional hazards.</p>`
}
function intervalFigure(p){
 p.innerHTML=`<h3>Stage contrasts over time</h3><label>Stage <select><option>T2</option><option>T1b</option></select></label><div class="contrast"></div><p class="note">Exploratory extension · Both contrasts use T1a/T1NOS as reference. The model stratifies by treatment and adjusts for age, sex, and race. The 24-month split was chosen for exploration. The contrasts alone do not establish a difference between intervals.</p>`;
 const s=$('select',p);s.onchange=()=>{let j=2*s.selectedIndex;
 $('.contrast',p).innerHTML=forest([['≤24 months',...followup.hr[j]],['>24 months',...followup.hr[j+1]]],.4,2.9,1)+`<p class="note">405 deaths through month 24 · 214 deaths after month 24</p>`};s.onchange();
}
function kmVerification(){
 return `<details class="benchmark"><summary>Numerical checks by censoring level</summary><table><thead><tr><th>Censored</th><th>Pairs passed</th><th>Max |Δp|</th></tr></thead><tbody>${kmChecks.map(d=>`<tr><th>${d.censored}%</th><td>${d.passed} / ${d.pairs}</td><td>${d.max_abs[2].toExponential(2)}</td></tr>`).join('')}</tbody></table><p class="note">Two groups at 12 fixed times yielded 2,880 survival comparisons. Absolute tolerance was 10⁻¹⁰ for survival. Test statistics and p-values were checked within half a unit of the Python output’s last reported decimal, allowing for floating-point error.</p></details>`
}
function extension(k){
 const details={
 covid:['How reliable were the predicted probabilities?', 'In the lowest fifth of baseline predictions, the mean estimated risk was 12.8% and the observed event rate was 24.1% (13 of 54). The overall mean prediction of 47.4% was much closer to the test event rate of 48.0%. The overall average obscured the discrepancy at the low end.',
 'Adding vital signs increased the test Brier score by 0.0120. A paired bootstrap of 5,000 draws gave a 95% interval of −0.0025 to 0.0269. The interval includes zero. This comparison holds the fitted models fixed and measures uncertainty within the simulated test sample.','Calibration',5],
 glottic:['What changes when stage effects vary over time?', 'The original Cox model assumes a constant hazard ratio. Schoenfeld residual tests flagged both stage (p = 0.015) and treatment (p < 0.001). A follow-up model therefore allowed treatment-specific baseline hazards and separate stage effects across two intervals.',
 'For T2 versus T1a/T1NOS, the adjusted hazard ratio was 2.11 (95% CI 1.71 to 2.61) through month 24 and 1.64 (1.21 to 2.22) thereafter. The estimates describe different risk sets. They do not by themselves demonstrate a decline in effect.','Time intervals',4],
 km:['How closely do the survival estimates agree with R?', 'The original Python routines were checked against the R survival package on 120 synthetic two-group datasets. Each contained 24 and 36 observations, with censoring set to 0%, 25%, or 50%. All 120 comparisons met the numerical tolerances for survival probabilities, log-rank statistics, and p-values.','The comparison starts from known event records. It tests the computation after extraction. Image-reading accuracy remains an open question and would require a separate benchmark using annotated figures.','Overlay',2]
 }[k];
 if(!details)return '';
 return `<section class="extension"><div><div class="kicker">Follow-up analysis</div><h2>${details[0]}</h2><button class="locate" data-tab="${details[4]}">Open ${details[3]} ${icon('up')}</button></div><div><p>${details[1]}</p>${k==="km"?kmVerification():""}<p>${details[2]}</p></div></section>`
}
function illustratedDag(){
 return `<div class="pathmap"><svg viewBox="0 0 500 236" role="img" aria-label="Hypothesized direct path from night shift to nodule grade and indirect path through oxidative stress.">
 <g class="via" fill="none" stroke="#157972" stroke-width="2.5">
 <path d="M82 145Q97 52 194 52M304 52Q402 52 418 145"/>
 <path fill="#157972" d="M185 47L194 52L185 57ZM412 136L418 145L423 135Z"/></g>
 <g class="direct" stroke="#25476a" fill="#25476a"><path d="M122 173H378" stroke-width="2.5"/><path d="M368 167L378 173L368 179Z"/></g>
 <g fill="#116a67"><circle cx="251" cy="43" r="16"/><circle cx="229" cy="64" r="9"/><circle cx="280" cy="62" r="9"/><path stroke="#116a67" stroke-width="3" d="M229 64L251 43L280 62"/></g>
 <g text-anchor="middle" font-size="18" fill="#213e5b"><g font-size="17" font-weight="600" fill="#116a67"><text x="79" y="177">110 / 309</text><text x="421" y="177">116 / 309</text></g><text x="250" y="100">Oxidative stress</text><text x="76" y="230">Night shift</text><text x="424" y="230">Higher grade</text><text x="250" y="163" class="direct" font-size="15">Direct path</text></g></svg>
 </div>`
}
