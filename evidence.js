function methodSummary(study){
 const label=study.partner?'Study methods & tools':'Methods & tools';
 return `<div class="method-summary"><h3>${esc(label)}</h3><p>${esc(study.tools)}</p></div>`;
}
