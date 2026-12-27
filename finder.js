/* Controlled matches distinguish work performed from methods used by collaborators.
   Only visible studies participate. Free text is never inserted as HTML. */
const researchTopics={
 km:'Curve extraction',virta:'Kidney outcomes',covid:'COVID-19 risk',glottic:'Cancer survival',mediation:'Night shifts',thyroid:'Tumor signaling',nlp:'Book reviews'
};
function mapView(){
 const colors={ai:'#097c75',bio:'#234d78',data:'#aa6336'},names={ai:'ML & AI',bio:'Biostatistics',data:'Clinical data'};
 const rows=profile.expertise, y=i=>32+i*43,mid=(order.length-1)*21.5+32,source=i=>mid+(i-1)*Math.min(92,mid-12);
 const anchors=order.map((key,i)=>{
  const tags=rows.filter(t=>config.projects[key].tags.includes(t));
  const paths=tags.map(t=>`<path d="M123 ${source(rows.indexOf(t))}C189 ${source(rows.indexOf(t))} 185 ${y(i)} 248 ${y(i)}" fill="none" stroke="${colors[t]}" stroke-width="3"/>`).join('');
  return `<a href="${link(key)}" aria-label="${studies[key].title}">${paths}<rect x="239" y="${y(i)-18}" width="210" height="36" fill="transparent"/><circle cx="248" cy="${y(i)}" r="5.4" fill="${colors[tags[0]]}" stroke="#fff" stroke-width="1.5"/><text x="265" y="${y(i)+6}">${researchTopics[key]}</text></a>`
 }).join('');
 return `<div class="mapcolumn"><div class="mapview"><div class="maphead"><span class="kicker">Research map</span><small>${order.length} studies</small></div>
 <svg viewBox="0 0 445 ${2*mid}" aria-label="Research areas and linked projects" role="group">${anchors}${rows.map((t,i)=>`<g fill="${colors[t]}"><circle cx="123" cy="${source(i)}" r="6"/><text x="0" y="${source(i)+6}">${names[t]}</text></g>`).join('')}</svg>
 <div class="maplinks"><a href="#research">Find a skill ${icon('down')}</a>${order.some(q=>['km','nlp'].includes(q))?`<button class="demoJump">Try the AI lab ${icon('down')}</button>`:''}</div></div>
 ${focusKey==='default'?`<div class="coretools" role="group" aria-label="Find research by technical expertise"><div class="kicker">Technical expertise</div>${['R','Python','SAS','SQL','Survival Analysis','Mixed-Effects Models','Machine Learning','Multimodal LLMs'].map(name=>`<button type="button">${name}</button>`).join('')}</div>`:''}</div>`
}
function finder(){
 return `<div class="finder"><label class="searchbox"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg><input type="search" id="keyword" aria-label="Search research by skill, topic or organization" placeholder="Search by skill, topic or organization" spellcheck="false" autocomplete="off" maxlength="120"></label><button class="clearquery" hidden>Clear</button></div>
 <div class="suggest"><span>Try</span>${['Survival analysis','Python','Virta Health','NLP','Longitudinal data','EHR'].map(x=>`<button>${x}</button>`).join('')}</div><div class="filters"></div><div role="status" class="matchstatus"></div>`
}
function initFinder(){
 const items=$$('article[data-key]'),input=$('#keyword'),status=$('.matchstatus'),clear=$('.clearquery');
 const modes=['all',...profile.expertise],norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const aliases=[
 ['survival analysis|time to event|生存分析|生存','Kaplan–Meier'],
 ['km|km curves|kaplan meier curves|km曲线','Kaplan–Meier'],
 ['cox|cox model|cox proportional hazards|cox回归|风险比|hazard ratio','Cox regression'],
 ['log rank|logrank','Log-rank test'],['llm|llms|大模型|多模态|large language models','Multimodal LLMs'],
 ['json|结构化输出','JSON Schema'],['sql|数据库','MySQL'],['nlp|transformers|自然语言处理|hugging face','Hugging Face Transformers'],
 ['情感分析|sentiment','Sentiment analysis'],['ai|ml ai|machine learning ai|人工智能','@ai'],['生物统计|biostatistics|biostats','@bio'],['临床数据|clinical data','@data'],
 ['random forest|随机森林','Random forests'],['logistic|逻辑回归','Logistic regression'],['中介分析|mediation|causal mediation','Mediation analysis'],
 ['lme4|mixed models|linear mixed models|mixed model|mixed effects|longitudinal|longitudinal data|longitudinal analysis|纵向分析|混合效应模型|重复测量|repeated measures','Mixed-effects models'],
 ['data analysis|data analytics|数据分析','@data'],['mixed effects modeling|mixed effects model|mixed effects regression|mixed effect model|lmm|longitudinal modeling|longitudinal studies|纵向数据','Mixed-effects models'],
 ['regression analysis|regression models','regression'],['clinical prediction|risk prediction|prediction models|predictive modeling|risk modeling|预测模型|风险预测|模型验证|model evaluation|validation|auroc|brier score','Model validation'],
 ['hospital data|数据质控|data quality|data linkage|record linkage','admissions'],['data management|project coordination|research coordination','Project management'],
 ['biostatistics clinical research','@bio'],['clinical research|clinical data analytics','@data'],['oncology research|oncology|肿瘤学','cancer'],
 ['data science|machine learning models|机器学习模型','clinical machine learning'],['python programming','Python'],['r programming|r language|r语言','R'],
 ['队列|cohort','Cohort design'],['bootstrap|自助法','Bootstrapping'],['sensitivity|敏感性分析','Sensitivity analysis'],
 ['论文|写作','Manuscript editing'],['肿瘤|癌症|oncology','cancer'],['甲状腺','thyroid'],['肾病|肾脏|肾功能','kidney'],['糖尿病','diabetes'],['wcm|cornell|康奈尔','Weill Cornell Medicine'],['virta','Virta Health'],
 ['rwe|rwd|真实世界数据|真实世界研究|real world data','real world evidence'],['machine learning|ml|机器学习','clinical machine learning'],
 ['scRNA-seq|scrnaseq|单细胞|single cell rna sequencing','single cell'],
 ['genomics|基因组学','Genomic data interpretation'],['covid|新冠','covid 19'],['数据清洗|data cleaning','cleaning']
 ];
 const alias=new Map(aliases.flatMap(([terms,key])=>terms.split('|').map(t=>[norm(t),key])));
 const related=[
 ['ehr|emr|electronic health records|epic|fhir|hl7|omop|电子病历|hospital records','covid','Linking time-stamped observations to admissions, checking joins and preventing leakage are directly relevant to clinical record analysis. This study used simulated hospital data.','Feature engineering'],
 ['redcap|edc|clinical trials|clinical trial|crc|clinical research coordinator|gcp|临床试验|clinical data management','virta','A close parallel is defining eligibility, documenting follow-up windows and checking incomplete records with a clinical research partner.','Cohort design'],
 ['sas|proc lifetest|sas programming','glottic','The same survival-analysis concepts apply here in R. Separate SAS work used PROC LIFETEST to compare survival by EBER status in primary CNS lymphoma.','Kaplan–Meier'],
 ['stata|spss|r studio|rstudio|spss statistics','mediation','The regression and resampling design translates across statistics packages. Here the models ran in Python and the methods were documented in R Markdown.','Bootstrapping'],
 ['causal inference|propensity score|ipw|matching|causal analysis|instrumental variables|因果推断|倾向评分','mediation','The mediation study examined adjustment, overlap and sensitivity to modeling assumptions, all important when interpreting observational comparisons.','Mediation analysis'],
 ['deep learning|fine tuning|bert|pytorch|tensorflow|深度学习|微调','nlp','This project integrated a pretrained Transformer and made its output inspectable alongside the input text. The contribution was inference and integration.','Hugging Face Transformers'],
 ['gpt|rag|retrieval augmented generation|langchain|computer vision|ocr|medical imaging|image segmentation|imaging|prompt engineering|chatgpt|计算机视觉|医学影像','km','A related workflow turns a published figure into structured observations and lets a reviewer verify each estimate against the plot.','Multimodal LLMs'],
 ['tableau|power bi|powerbi|shiny|dashboards|dashboard|可视化|data visualization','nlp','The Streamlit interface demonstrates a transferable design skill, connecting searchable records to an inspectable model result.','Streamlit'],
 ['xgboost|lightgbm|boosting|cross validation|predictive modeling|shap|machine learning engineering','covid','The prediction study shows how to compare candidate models on fixed data splits and assess performance on held-out admissions.','Model validation'],
 ['meta analysis|systematic review|evidence synthesis|系统综述|荟萃分析','km','A relevant step in evidence synthesis is extracting survival estimates from published figures and checking the resulting records.','Kaplan–Meier'],
 ['bioinformatics|spatial transcriptomics|proteomics|multi omics|rna seq|sequencing|生信|生物信息学','thyroid','A relevant collaboration connected single-cell profiles with tissue expression and survival. Tong contributed interpretation and manuscript editing.','Genomic data interpretation'],
 ['claims|claims data|pharmacoepidemiology|epidemiology|public health|population health|流行病学|missing data|multiple imputation','virta','The longitudinal cohort illustrates eligibility rules, irregular measurement and sensitivity to data completeness.','Sensitivity analysis']
 ];
 const contains=(s,t)=>(' '+norm(s)+' ').includes(' '+norm(t)+' ');
 function lookup(k,q){
  const s=studies[k],key=alias.get(q)||q,tag=config.projects[k].tags;
  if(['fine tuning','clinical transfer','clinical deployment','clinical trials','clinical trial','real patient data','direct patient care'].includes(q))return;
  if(k==='nlp'&&['clinical','clinical data'].includes(q))return;
  if(k==='thyroid'&&['genomics','single cell','rna seq','seurat','deseq2','cellphonedb','tcga','survival analysis','kaplan meier','log rank test','scRNA-seq'].includes(norm(key)))return [2,'Team method',s.role,'Genomic data interpretation'];
  const term=Object.keys(s.skills).find(x=>norm(x)===norm(key));
  if(term)return [3,term,s.skills[term],term];
  if(q==='calibration'&&k==='covid')return [2,'Portfolio follow-up','A separate analysis for this website compared mean predicted risk with observed event rates in five groups of simulated admissions.','Model validation'];
  if(key.startsWith('@')&&tag.includes(key.slice(1)))return [2,skills[key.slice(1)][0],s.role];
  if(q.length<2||['in','to','no','on','and','or','of','it','by','the','an','from','with','as','for'].includes(q))return;
  
  for(const [name,line] of Object.entries(s.skills))if(contains(line.split('neither')[0],key))return [2,name,line,name];
  if([s.title,s.type,s.field,s.summary,s.data,s.method,s.role,s.build].some(x=>x&&contains(x,key))){
   const evidence=[s.role,s.method,s.build,s.data,s.summary].find(x=>x&&contains(x,key));
   return [2,k==='thyroid'?'Research collaboration':'Project evidence',k==='thyroid'?s.role:evidence||s.role]
  }
 }
 let mode=0;
 function update(){
  const raw=input.value.trim(),q=norm(raw),pool=items.filter(el=>!mode||config.projects[el.dataset.key].tags.includes(modes[mode]));
  const terms=raw.split(/[,，;；+\n]+|\s+and\s+/i).map(x=>x.trim()).filter(Boolean);
  const parts=[...new Set(terms.map(norm).filter(Boolean))].slice(0,5);
  const showWord=word=>terms.find(x=>norm(x)===word)||word;
  clear.hidden=!raw;status.replaceChildren();
  const matches=new Map(),missing=[],near=[];
  const add=(k,row,word)=>{if(!matches.has(k))matches.set(k,[]);matches.get(k).push([...row,word])};
  const visible=pool.map(el=>el.dataset.key);
  for(const word of parts){
   const hits=visible.map(k=>[k,lookup(k,word)]).filter(([,r])=>r);
   if(hits.length){for(const [k,row] of hits)add(k,row,word);continue}
   const bridge=related.find(([keys,k])=>visible.includes(k)&&keys.split('|').some(x=>norm(x)===word));
   if(bridge){add(bridge[1],[1,'Related experience',bridge[2],bridge[3]],word);near.push(showWord(word))}
   else missing.push(showWord(word))
  }
  if(raw&&!matches.size){
   for(const k of visible.slice(0,2))add(k,[0,'Explore a strength',studies[k].role],q)
  }
  const top=Array.from(matches).sort((a,b)=>b[1].length-a[1].length||Math.max(...b[1].map(x=>x[0]))-Math.max(...a[1].map(x=>x[0]))).map(([k])=>k);
  const text=[];
  if(raw&&matches.size&&!near.length&&!missing.length&&parts.length)text.push(matches.size+' matching '+(matches.size===1?'study':'studies')+'.');
  if(terms.length>5)text.push('Showing the first five search terms.');
  if(near.length)text.push('For “'+near.join('”, “')+'”, the closest parallels are in the methods highlighted below.');
  if(missing.length||raw&&!parts.length)text.push('“'+(missing.join('”, “')||raw)+'” isn’t documented in this selection. '+(mode?'Try All or a broader term. ':'' )+(top.length&&matches.get(top[0])[0][0]===0?'Explore the contributions below or try a related method.':''));
  status.textContent=text.join(' ');
  for(const el of items){
   const k=el.dataset.key,rows=matches.get(k)||[],panel=$('.matchnote',el);
   el.hidden=!visible.includes(k)||!!raw&&!rows.length;
   el.style.order=raw?top.indexOf(k):order.indexOf(k);
   $('.studyline',el).innerHTML=studyLine(k,modes[mode]);
   $$('.skillstrip button',el).forEach(b=>b.classList.toggle('hit',rows.some(r=>r[3]===b.textContent)));
   panel.replaceChildren();panel.hidden=!rows.length;
   for(const [level,title,explanation,skill,word] of rows){
    const line=document.createElement('div'),mark=document.createElement('mark');
    const original=showWord(word);
    mark.textContent=level===0?title:word===norm(title)?title+' · Skill applied':original+' · '+title;
    line.className=level<2?'bridge':'direct';line.append(mark,document.createTextNode(' '+explanation));panel.append(line)
   }
  }
  $('.empty').hidden=!!$('article:not([hidden])')
 }
 $('.maplinks a').onclick=()=>input.focus({preventScroll:true});
 const set=tabs($('.filters'),['All',...profile.expertise.map(s=>skills[s][0])],i=>{mode=i;update()});
 input.oninput=update;input.onkeydown=e=>{if(e.key==='Enter'){$('#research').scrollIntoView()}if(e.key==='Escape'){input.value='';update()}};
 clear.onclick=()=>{input.value='';update();input.focus({preventScroll:true})};
 $$('.suggest button,.coretools button').forEach(b=>b.onclick=()=>{input.value=b.textContent;set(0);input.focus({preventScroll:true});if(b.closest('.coretools'))$('#research').scrollIntoView()})
}
