const config=window.PORTFOLIO;
const param=new URLSearchParams(location.search).get("focus");
const aliases={ai:'ml',biostatistics:'biostats',clinical:'digital-health',digital:'digital-health',digitalhealth:'digital-health',cancer:'oncology',biostat:'biostats'};
const target=Object.hasOwn(aliases,param)?aliases[param]:param;
const focusKey=Object.hasOwn(config.profiles,target)?target:'default';
const profile=config.profiles[focusKey],query=focusKey==='default'?'':'?focus='+encodeURIComponent(param);
const order=profile.order.filter(id=>config.projects[id].visible);
const id=document.body.dataset.page||'';
const home='index.html'+query,link=k=>studies[k].slug+'.html'+query;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mail='mailto:tow4004@med.cornell.edu';
const icons={
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 up:'<path d="M6 18 18 6M7 6h11v11"/>',
 down:'<path d="m5 9 7 7 7-7"/>',
 email:'<rect x="2.5" y="5" width="19" height="14" rx="2.2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.31-1.25-1.66-1.25-1.66-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.73 2.64 1.23 3.28.95.1-.73.4-1.23.72-1.51-2.49-.28-5.1-1.25-5.1-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.31 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.14-1.46 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.73.79 1.16 1.8 1.16 3.03 0 4.31-2.62 5.26-5.12 5.54.41.36.77 1.04.77 2.1v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 1Z"/>',
 linkedin:'<rect x="2" y="2" width="20" height="20" fill="currentColor" stroke="none" rx="2"/><path stroke="white" stroke-width="2.5" stroke-linecap="butt" d="M7 10v8m0-12v2m4.4 2v8m0-4.4c0-4.4 6-4.6 6 0V18"/>',
 cv:'<path d="M5 2h10l4 4v16H5ZM9 11h6m-6 4h6"/>',
 menu:'<path d="M3 8h18M3 16h18"/>'
};
const icon=(name)=>`<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const logo=`<svg class="mark" viewBox="0 0 44 36" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true">${Array.from({length:5},(_,i)=>`<path d="M1 ${14+i*4}C15 ${-16+i*5} 27 ${48+i*4} 43 ${4+i*4}"/>`).join('')}</svg>Tong Wu`;
function project(k){
 if(!order.includes(k))return `<main id="main" class="wrap"><h1>Study unavailable</h1><p><a href="${home}">View research</a></p></main>`;
 const s=studies[k],next=order[(order.indexOf(k)+1)%order.length];
 return `<main id="main" class="wrap detail"><a class="crumb" href="${home}#selected">← &nbsp; All research</a>
 <div class="studytitle"><div><div class="studyline">${byline(k)}</div><h1>${projectTitle(s)}</h1>
 <div class="meta">${s.affiliation?esc([s.authorship,s.affiliation].join(' · '))+' · <span class="keep-word">'+esc(s.date)+'</span>':s.field}</div></div></div>
 <div class="layout"><div class="narrative"><h2>${s.question}</h2><p>${s.why}</p>
 <h3>My contribution</h3><p>${s.role}</p>${s.award?`<div class="award">${s.award}</div>`:''}
 ${skillRow(k,'detail')}${demoLink(k,true)}${k==='km'?'<div class="pipeline"><h3>From pixels to a test</h3><div class="tabs"></div><p></p></div>':''}${s.url?`<a class="source" href="${s.url}">View code on GitHub ${icon('up')}</a>`:''}</div>
 <section class="lab"><div class="labtitle"><h2>${s.lab}</h2><div class="meta">${s.caption}</div></div><div class="figure" data-chart="${k}"></div></section></div>
 ${workflow(k)}
 ${(k==='km'||k==='nlp')?'<div id="experiments" class="detail-demo"></div>':''}
 <div class="bodytext"><section><div class="kicker">Study design</div><h2>Data and methods</h2><p>${s.data}</p><p>${s.method}</p><h3>${k==='thyroid'?'Survival analysis':'Technical implementation'}</h3><p>${s.build}</p></section>
 <section><div class="kicker">Interpretation</div><h2>Key findings</h2><p>${s.finding}</p><h3>Limitations</h3><p>${s.limit}</p><h3>Next steps</h3><p>${s.next}</p></section></div>
 ${extension(k)}
 <div class="materials"><h3>Research materials</h3><p>${s.source}${s.url?` · <a class="source" href="${s.url}">Source code ${icon('up')}</a>`:''}</p></div>
 ${next!==k?`<a class="next" href="${link(next)}"><span>Next project</span>${studies[next].short} ${icon('arrow')}</a>`:''}</main>`
}
function start(){
 $('#app').innerHTML=head+(id?project(id):overview())+foot;
 initPlates();initSkills();
 if($('.detail-demo'))mountExperiment($('.detail-demo'),[id]);
 const locate=$('.locate');
 if(locate)locate.onclick=()=>{
  const b=$$('.lab .tabs button')[Number(locate.dataset.tab)];
  b.click();b.focus({preventScroll:true});$('.lab').scrollIntoView()
 };
 const menu=$('.menu');
 menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
 $('nav').onclick=()=>{menu.setAttribute('aria-expanded',false);$('nav').classList.remove('open')};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')$('nav').click()});
 $$('[data-chart]').forEach(el=>charts[el.dataset.chart](el,!id));
 if($('.pipeline')){
   tabs($('.pipeline .tabs'),['1 · Image','2 · LLM','3 · JSON','4 · Review'],i=>{
    $('.pipeline p').textContent=['Start with a two-arm plot. Follow group B to time 5. The small vertical mark indicates a censored observation.','The Python app sends the image and reading instructions to a multimodal model. This offline walkthrough simulates a single reading error without invoking an API.','The schema stores each group as a list of observations. The initial proposal miscodes the censoring mark as event = 1. Open the JSON below the chart to inspect it.','Set the indicator to censored (event = 0). Compare the reconstructed trace with the original and check the log-rank statistic again.'][i];
    $$('.lab .figtop button')[[0,1,1,2][i]].click();
    $('.lab details').open=i===2;
   },0)
  }
 if(!id){
  initSurface();
  function active(){
   const region=scrollY+innerHeight>=document.documentElement.scrollHeight-3?'contact':scrollY+145>=$('#research').offsetTop?'research':'about';
   $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+region))
  }
  window.addEventListener('scroll',active,{passive:true});active();
 }
 if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
}
