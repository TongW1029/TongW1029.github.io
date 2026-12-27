/* Research areas come from the editable profile. Each skill has its own evidence. */
function studyLine(k,selected){
 const study=studies[k],tags=config.projects[k].tags;
 const area=tags.includes(selected)?selected:profile.expertise.find(t=>tags.includes(t));
 const short={ai:'ML & AI',bio:'Biostatistics',data:'Clinical data'}[area];
 return `<span class="full-line"><b>${skills[area][0]}</b><span>${study.type}</span></span><span class="compact-line" title="${esc(skills[area][0]+' · '+study.type)}"><b>${short}</b><span>${study.compact}</span></span><span class="tiny-line"><b>${short}</b><span>${study.tiny}</span></span>`
}
function skillRow(k,position){
 const uid=position+'-'+k;
 return `<div class="skillset" data-study="${k}"><div class="skillstrip" role="group" aria-label="Skills used in ${studies[k].short}">
 <span class="skilltitle"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 3h12l3 5-9 9-9-9zM1 8h18M7 3 5.5 8 10 17 14.5 8 13 3"/></svg>Skills</span>
 ${Object.keys(studies[k].skills).map(name=>`<button type="button" aria-controls="${uid}" aria-expanded="false">${esc(name)}</button>`).join('')}</div><div id="${uid}" hidden class="skillnote" aria-live="polite"></div></div>`
}
function initSkills(){
 for(const box of $$('.skillset')){
  const k=box.dataset.study,buttons=$$('button',box),panel=$('.skillnote',box);
  const clear=()=>{buttons.forEach(x=>x.setAttribute('aria-expanded','false'));panel.hidden=true;panel.replaceChildren()};
  box.onkeydown=e=>{if(e.key==='Escape'){const active=$('button[aria-expanded=true]',box);clear();active?.focus()}};
  buttons.forEach(b=>b.onclick=()=>{
   const name=b.textContent,open=b.getAttribute('aria-expanded')==='true';clear();
   if(open)return;
   b.setAttribute('aria-expanded','true');
   const related=order.filter(key=>key!==k&&Object.hasOwn(studies[key].skills,name));
   panel.hidden=false;
   panel.innerHTML=`<span>${esc(studies[k].skills[name])}</span>${related.length?`<div>Also used in ${related.map(key=>`<a href="${link(key)}">${studies[key].short} ${icon('up')}</a>`).join(' · ')}</div>`:''}`
  })
 }
}
