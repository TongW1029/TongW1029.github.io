const deck={
 virta:['Virta Health · 2026','R · Mixed-effects models · Longitudinal analysis',
 'I modeled 2,872 kidney function measurements from 1,318 adults in Virta Health’s remote diabetes care program. Adjusted eGFR rose by 6.60 mL/min/1.73 m² in year one. The estimated change in year two was −0.79, with a 95% CI spanning zero.'],
 covid:['Weill Cornell Medicine · 2026','Feature engineering · Random forests · Model validation',
 'I compared six models for predicting intubation or death across 1,345 simulated admissions. Baseline logistic regression had the lowest validation error and achieved an AUROC of 0.769 on 269 held-out admissions.'],
 mediation:['Occupational health · Observational study','Python · Mediation analysis · Bootstrap inference',
 'I helped verify ultrasound grades and model oxidative stress as a potential mediator in 309 workers. The estimated indirect difference was 9.29 percentage points, but the overall difference between shifts remained uncertain.'],
 thyroid:['Cancer genomics · Research collaboration','Single-cell analysis · Bulk expression · Survival interpretation',
 'I interpreted single-cell and tissue expression results and edited the manuscript. The study identified GAS6–AXL as a potential signaling pathway between fibroblasts and tumor cells in papillary thyroid cancer.'],
 km:['Weill Cornell Medicine · 2026','Python · Multimodal LLMs · Kaplan–Meier estimation',
 'I built a Python tool that calls a multimodal model to extract event and censoring times from published curves. Reviewers can correct each observation and see its effect on the reconstructed curves and log-rank test.'],
 glottic:['Weill Cornell Medicine · 2026','R · Cox regression · Kaplan–Meier estimation',
 'I analyzed survival in 4,285 people with glottic cancer, comparing tumor stages while adjusting for age, sex, race and treatment. The analysis examines how the stage contrast changes over follow-up.'],
 nlp:['Wenzhou University · 2023','Transformers · MySQL · Streamlit',
 'I collected and cleaned 1,370 Chinese book reviews, built a searchable interface and integrated a pretrained sentiment classifier so readers could inspect individual predictions alongside the original text.']
};
const byline=k=>esc(deck[k][0]).replace('Virta Health','<strong class="partner">Virta Health</strong>');
const pdfs=[profile.primary,profile.primary==='ml'?'bio':'ml'].map(key=>[config.cvs[key],key==='ml'?'Machine Learning':'Biostatistics']).filter(([file])=>/^[a-z0-9_-][a-z0-9_.-]*\.pdf$/i.test(file||''));
const pdfLink=([href,label],compact=false)=>`<a href="${href}" class="cvlink" target="_blank" rel="noopener" aria-label="View ${label} CV (PDF)" title="${label} CV · PDF">${compact?'CV':'CV · '+label} ${icon('up')}</a>`;
const socials=`<div class="social"><a href="https://github.com/TongW1029">GitHub ${icon('up')}</a><a href="${mail}">Email ${icon('up')}</a><a href="https://www.linkedin.com/in/tong-wu1029">LinkedIn ${icon('up')}</a></div>`;
const head=`<a class="skip" href="#main">Skip to content</a><header><div class="wrap shell"><a class="brand" href="${home}">${logo}</a><button aria-label="Menu" aria-controls="nav" aria-expanded="false" class="menu">${icon('menu')}</button><nav id="nav"><a href="${id?home:''}#about">About</a><a href="${id?home:''}#research" class="${id?'active':''}">Research</a>${pdfs.length?pdfLink(pdfs[0],true):''}<a href="#contact">Contact</a></nav></div></header>`;
const foot=`<footer id="contact"><div class="wrap"><div><h2>Education &amp; Contact</h2><p><strong>Weill Cornell Medicine</strong> · M.S. in Biostatistics and Data Science<br><strong>Wenzhou University</strong> · B.S. in Data Science and Big Data Technology</p></div><div><a class="address" href="${mail}">tow4004@med.cornell.edu</a>${socials}</div><a class="back" href="#top">Back to top ↑</a></div></footer>`;
function demoLink(k,here=false){
 return ['km','nlp'].includes(k)?`<a class="demolink" href="${here?'':link(k)}#experiments">Interactive demo ${icon(here?'down':'up')}</a>`:''
}
function gold(here=false){
 if(!order.includes('virta'))return '';
 return `<a class="medal" href="${link('virta')}" title="Virta Health · Best Capstone Presentation Award — Gold"><svg viewBox="0 0 22 26" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 15 4 24l5-2 2 3 2-3 5 2-3-9"/><circle cx="11" cy="10" r="8.5" fill="#fbf0d5"/><path d="m11 5 1.4 3 3.4.4-2.5 2.3.6 3.5-2.9-1.6-3 1.6.6-3.5-2.4-2.3 3.4-.4Z" fill="currentColor" stroke="none"/></svg><span>${here?'<span class="awardorg">Virta Health · </span>':''}Best Capstone Presentation Award <span class="prize">— <strong>Gold</strong></span></span></a>`
}
function story(k,i){
 const s=studies[k],main=i<4;
 const actions=`<div class="actions"><a href="${link(k)}">Project details ${icon('up')}</a>${s.url?`<a href="${s.url}">Code ${icon('up')}</a>`:''}${demoLink(k)}</div>`;
 return `<article class="${main?'highlight':'minor'}" data-key="${k}">
 <div class="synopsis"><div class="study-head">
 ${main?`<a class="cover" tabindex="-1" aria-hidden="true" href="${link(k)}"><img src="${k}.webp" alt="" width="160" height="100" ${i>1?'loading="lazy"':''}></a>`:''}
 <div class="study-label"><div class="publine">${byline(k)}</div>
 <h3><a href="${link(k)}">${s.title}</a></h3></div></div>
 ${k==='virta'?gold():''}
 ${main?`<p>${deck[k][2]}</p>`:''}<div class="methods">${deck[k][1]}</div></div>${actions}</article>`
}
function overview(){
 return `<main id="main"><section class="hero" id="about"><div class="wrap"><div class="bio">
 <h1>Tong Wu</h1><div class="discipline">Biostatistics · Digital Health · Machine Learning</div>
 <div class="program">M.S. in Biostatistics and Data Science<br>Weill Cornell Medicine</div>
 <p>${esc(profile.intro).replaceAll("Virta Health",'<strong class="partner">Virta Health</strong>').replaceAll("\n\n","</p><p>")}</p>
 ${gold(true)}
 <div class="biolinks"><div class="resume-links">${pdfs.map(row=>pdfLink(row)).join('')}</div>${socials}</div></div>
 <figure class="surface"><canvas aria-hidden="true"></canvas><figcaption><span>Longitudinal trajectories <i>·</i> Illustration</span><button type="button" class="motion" aria-label="Pause animation">Ⅱ</button></figcaption></figure>
 </div></section>
 <section class="wrap collection" id="research"><h2 id="selected">Selected Research</h2><div class="papers">${order.slice(0,4).map(story).join('')}</div></section>
 ${order.length>4?`<section class="wrap more"><h2>Additional Research &amp; Projects</h2>${order.slice(4).map((key,i)=>story(key,i+4)).join('')}</section>`:''}</main>`
}
start();
