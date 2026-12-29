const cornell='Weill Cornell Medicine, Cornell University';
const projectTitle=s=>esc(s.title).replace(/COVID-19|GAS6–AXL/g,'<span class="keep-word">$&</span>');
const deck={
 virta:['Virta Health · 2026','Real-World Data · Linear Mixed-Effects Models · Sensitivity Analysis · R',
 'I led a two-person team and fitted linear mixed-effects models to 2,872 kidney function measurements from 1,318 adults in Virta Health’s digital diabetes care program. Adjusted eGFR increased by 6.60 mL/min/1.73 m² in the first year, with no clear evidence of further change in the second year.'],
 covid:[cornell+' · 2026','Feature Engineering · Supervised Learning · Model Selection · Brier Score & AUROC',
 'In a retrospective classification study of 1,345 simulated COVID-19 hospitalizations, I engineered 32 features from vital signs and compared six models for intubation or death. Baseline logistic regression had the lowest validation Brier score. On 269 held-out cases, its Brier score was 0.194 and its AUROC was 0.769.'],
 mediation:['First author · Manuscript in preparation','Causal Mediation · Bootstrap Inference · Overlap Assessment · Python',
 'I verified ultrasound grades and helped build Python models to assess whether oxidative stress mediated the association between night work and thyroid nodule grade in 309 workers. The estimated indirect difference was 9.29 percentage points. The overall difference between shifts remained uncertain.'],
 thyroid:[studies.thyroid.type,'Single-Cell RNA-seq · Tumor Microenvironment · Gene Expression · Survival Analysis',
 'The study combined 111,952 single-cell profiles with bulk RNA-seq data from 564 TCGA samples. As third author, I contributed to the computational analysis, helped interpret the link between higher AXL expression and poorer overall survival, and revised the manuscript.'],
 km:[cornell+' · 2026','Multimodal LLMs · Prompt Engineering · Structured Outputs · Human-in-the-Loop',
 'A Python tool uses a multimodal model to estimate event and censoring times from published curves. Reviewers can correct each observation and see its effect on the reconstructed curves and log-rank test.'],
 glottic:[cornell+' · 2026','Kaplan–Meier Estimation · Cox Regression · Survival Analysis · R',
 'I analyzed survival in 4,285 people with glottic cancer, comparing tumor stages while adjusting for age, sex, race and treatment. The analysis examines how the stage contrast changes over follow-up.'],
 nlp:['Wenzhou University · 2023','Transformers · NLP · Text Classification · Streamlit',
 'I collected and cleaned 1,370 Chinese book reviews, built a searchable interface and integrated a pretrained sentiment classifier so readers could inspect individual predictions alongside the original text.']
};
function byline(k){
 const s=studies[k];
 if(s.partner) return id
   ? `In collaboration with <strong class="partner institution">${esc(s.partner)}</strong>`
   : `<strong class="partner institution">${esc(s.type)}</strong>`;
 const by=deck[k][0];
 if(id && k==='virta')return `<strong class="partner">Virta Health</strong> · Project Manager · ${esc(s.date)}`;
 if(id && (by.startsWith(cornell)||k==='nlp'))return esc(by.split(' · ')[0]+' · '+s.date);
 return esc(by).replace('Virta Health','<strong class="partner">Virta Health</strong>');
}
const pdfs=[profile.primary,profile.primary==='ml'?'bio':'ml'].map(key=>[config.cvs[key],key==='ml'?'Machine Learning':'Biostatistics']).filter(([file])=>/^[a-z0-9_-][a-z0-9_.-]*\.pdf$/i.test(file||''));
const pdfLink=([href,label],compact=false)=>`<a href="${href}${config.pdfVersions?.[href]?'?v='+config.pdfVersions[href]:''}" class="cvlink" target="_blank" rel="noopener" aria-label="View ${label} CV (PDF)" title="${label} CV · PDF">${compact?'CV':'CV · '+label} ${icon('up')}</a>`;
const socials=(showEmail=true)=>`<div class="social"><a href="https://github.com/TongW1029">GitHub ${icon('up')}</a>${showEmail?`<a href="${mail}">Email ${icon('up')}</a>`:''}<a href="https://www.linkedin.com/in/tong-wu1029">LinkedIn ${icon('up')}</a></div>`;
const head=`<a class="skip" href="#main">Skip to content</a><header><div class="wrap shell"><a class="brand" href="${home}">${logo}</a><button aria-label="Menu" aria-controls="nav" aria-expanded="false" class="menu">${icon('menu')}</button><nav id="nav"><a href="${id?home:''}#about">About</a><a href="${id?home:''}#research" class="${id?'active':''}">Research</a>${pdfs.length?pdfLink(pdfs[0],true):''}<a href="#contact">Contact</a></nav></div></header>`;
const foot=`<footer id="contact"><div class="wrap"><div><h2>Education &amp; Contact</h2><p><strong>${cornell}</strong> · M.S. in Biostatistics and Data Science<br><strong>Wenzhou University</strong> · B.S. in Data Science and Big Data Technology</p></div><div><a class="address" href="${mail}">tow4004@med.cornell.edu</a>${socials(false)}</div><a class="back" href="#top">Back to top ↑</a></div></footer>`;
function demoLink(k,here=false){
 return ['km','nlp'].includes(k)?`<a class="demolink" href="${here?'':link(k)}#experiments">Interactive demo ${icon(here?'down':'up')}</a>`:''
}
function gold(here=false){
 if(!order.includes('virta'))return '';
 return `<a class="medal" href="${link('virta')}" title="Virta Health · Best Capstone Presentation Award — Gold"><svg viewBox="0 0 22 26" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 15 4 24l5-2 2 3 2-3 5 2-3-9"/><circle cx="11" cy="10" r="8.5" fill="#fbf0d5"/><path d="m11 5 1.4 3 3.4.4-2.5 2.3.6 3.5-2.9-1.6-3 1.6.6-3.5-2.4-2.3 3.4-.4Z" fill="currentColor" stroke="none"/></svg><span>${here?'<span class="awardorg">Virta Health · </span>':''}Best Capstone Presentation Award <span class="prize">— <strong>Gold</strong></span></span></a>`
}
function methodLine(k){
 const terms=deck[k][1].split(' · ');
 const pair=items=>items.map(term=>`<span>${esc(term)}</span>`).join(' · ');
 return `<div class="methods"><span class="method-pair">${pair(terms.slice(0,2))}</span><span class="method-pair"><span class="method-separator" aria-hidden="true"> · </span>${pair(terms.slice(2))}</span></div>`;
}
function story(k,i){
 const s=studies[k],main=i<4,wideByline=s.partner||deck[k][0].startsWith(cornell);
 const actions=`<div class="actions"><a href="${link(k)}">Project details ${icon('up')}</a>${s.url?`<a href="${s.url}">Code ${icon('up')}</a>`:''}${demoLink(k)}</div>`;
 return `<article class="${main?'highlight':'minor'}" data-key="${k}">
 <div class="synopsis">${wideByline?`<div class="publine">${byline(k)}</div>`:""}<div class="study-head">
 ${main?`<a class="cover" tabindex="-1" aria-hidden="true" href="${link(k)}"><img src="${k}.webp" alt="" width="160" height="100" ${i>1?'loading="lazy"':''}></a>`:''}
 <div class="study-label">${wideByline?"":`<div class="publine">${byline(k)}</div>`}
 <h3><a href="${link(k)}">${projectTitle(s)}</a></h3></div></div>
 ${k==='virta'?gold():''}
 ${main?`<p>${deck[k][2]}</p>`:''}${methodLine(k)}</div>${actions}</article>`
}
function overview(){
 return `<main id="main"><section class="hero" id="about"><div class="wrap"><div class="bio">
 <h1>Tong Wu</h1><div class="discipline">Biostatistics · Digital Health · Machine Learning</div>
 <div class="program">M.S. in Biostatistics and Data Science<br>${cornell}</div>
 <p>${esc(profile.intro).replaceAll("Virta Health",'<strong class="partner">Virta Health</strong>').replaceAll("\n\n","</p><p>")}</p>
 ${gold(true)}
 <div class="biolinks"><div class="resume-links">${pdfs.map(row=>pdfLink(row)).join('')}</div>${socials()}</div></div>
 <figure class="surface" aria-label="Illustration of longitudinal trajectories"><canvas aria-hidden="true"></canvas><button type="button" class="motion" aria-label="Pause animation">Ⅱ</button></figure>
 </div></section>
 <section class="wrap collection" id="research"><h2 id="selected">Selected Research</h2><div class="papers">${order.slice(0,4).map(story).join('')}</div></section>
 ${order.length>4?`<section class="wrap more"><h2>Additional Research &amp; Projects</h2>${order.slice(4).map((key,i)=>story(key,i+4)).join('')}</section>`:''}</main>`
}
start();
