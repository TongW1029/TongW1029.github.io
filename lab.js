function mountExperiment(host,keys){
 const names={km:'Survival plots',nlp:'Review sentiment'};
 const first=keys.includes('nlp')?'nlp':keys[0];
 host.innerHTML=`<section class="experiment"><div class="labheading"><div class="kicker">Interactive AI lab</div><div class="switch"></div></div><div class="trial"></div>
 <div class="labfoot"><span>Illustrative demo · Synthetic training examples · Runs in your browser</span><span class="where"></span></div></section>`;
 const tab=$('.switch',host),body=$('.trial',host);
 const trials=new Map();
 function show(key){
  const study=studies[key];
  $('.where',host).innerHTML=id?'Portfolio extension':`<a href="${link(key)}">${study.short} ${icon('up')}</a>`;
  if(!trials.has(key)){
   const pane=document.createElement('div');trials.set(key,pane);body.append(pane);
   if(key==='nlp')sentimentDemo(pane);else visionDemo(pane)
  }
  for(const [name,pane] of trials)pane.hidden=name!==key
 }
 if(keys.length===1)show(first);
 else tabs(tab,keys.map(k=>names[k]),i=>show(keys[i]),keys.indexOf(first))
}
function sentimentDemo(root){
 root.innerHTML=`<h3>Can one word change a review?</h3>
 <div class="workbench"><div class="inputside">
 <div class="casebar"><select aria-label="Choose a review example"></select><button class="nextcase">Next example ${icon('arrow')}</button></div>
 <div class="samples"></div>
 <label class="fieldlabel">Book review · English or Chinese<textarea rows="3" maxlength="280" autocomplete="off" spellcheck="false" placeholder="Try a short fictional book review…"></textarea></label>
 <div class="editbar"><button class="restore">Restore example</button><span class="counter"></span></div>
 <div class="prompt">Remove a word to test its influence</div><div class="tokens"></div>
 <div class="cuelegend"><span>Positive pull</span><span>Negative pull</span></div>
 </div><div class="resultside"><span class="eyeline">Context model · GRU</span><div class="reading" aria-live="polite"></div><div class="scale"><i></i></div><div class="bipolar"><span>Negative</span><span>Positive</span></div>
 <div class="aspects"></div><div class="observation"></div><button class="undo" hidden>Undo removal</button>
 <div class="baseline"></div></div></div>
 <details class="modeldoc"><summary>How the two models work</summary>
 <p>The context model groups English and Chinese words into cues for sentiment, negation, intensity and tone. A gated recurrent unit (GRU) reads the cues in order within each clause. It learned from ${toneNet.unique} distinct synthetic cue sequences. Topic labels, contrast weighting and irony alerts use explicit rules. Opposing clauses retain a Mixed label even if the overall score leans one way.</p>
 <p>The baseline uses logistic regression on ${TextProbe.count.toLocaleString('en-US')} synthetic phrases with a short negation window. Numbers indicate the direction and strength of the model reading on a 0–1 scale. They do not measure accuracy or confidence. Removing a word reruns both models. A score near 0.50 may reflect opposing opinions or weak signals.</p>
 <p>Both experiments have limited vocabulary and can miss irony, idioms and unfamiliar wording. The original project used a separate pretrained Transformers pipeline. Use fictional reviews only. This page processes text locally without sending or saving it.</p></details>`;
 const area=$('textarea',root),tokens=$('.tokens',root),undo=$('.undo',root),select=$('.casebar select',root);
 cases.forEach(([name],i)=>select.add(new Option(`${String(i+1).padStart(2,'0')} / ${cases.length}   ·   ${name}`,i)));
 let cur=0,previous=null;
 function draw(){
  const text=area.value,r=Tone.classify(text),before=previous&&Tone.classify(previous),baseline=TextProbe.classify(text);
  const score=x=>x.hits?x.z.toFixed(2):'—';
  $('.reading',root).innerHTML=`<strong>${r.label}</strong><span>${score(r)}</span>`;
  $('.baseline',root).textContent='Logistic baseline   ·   '+baseline.label+'  '+(baseline.hits.length?baseline.z.toFixed(2):'—');
  $$('.samples button',root).forEach((b,i)=>b.setAttribute('aria-pressed',text===cases[i][1]));
  $('.counter',root).textContent=text.length+' / 280';
  $('.scale i',root).style.left=r.z*100+'%';
  $('.scale i',root).style.visibility=r.hits?'visible':'hidden';
  const aspects=$('.aspects',root);aspects.replaceChildren();
  for(const s of r.segments){
   const row=document.createElement('div');
   row.innerHTML=`<span>${s.topic}</span><b>${s.irony?'Check tone':s.z>.61?'Positive':s.z<.39?'Negative':'Uncertain'}</b><small></small>`;
   row.querySelector('small').textContent=s.raw;row.className=s.z<.39?'down':'';aspects.append(row)
  }
  tokens.replaceChildren();
  const parts=r.all.filter(t=>/[\p{L}🙄]/u.test(t.word));
  const cache=new Map();
  for(const part of parts){
   const b=document.createElement('button');
   b.type='button';b.textContent=part.raw;b.setAttribute('aria-label','Remove '+part.raw);
   const next=(text.slice(0,part.start)+text.slice(part.end)).replace(/ {2,}/g,' ').trim();
   if(parts.length<65||part.c!=null){
    if(!cache.has(next))cache.set(next,Tone.classify(next).z);
    const delta=r.z-cache.get(next);
    if(Math.abs(delta)>.005)b.className=delta>0?'positive':'negative';
    b.title='Score without this word: '+cache.get(next).toFixed(2)
   }
   b.onclick=()=>{previous=area.value;area.value=next;draw();undo.focus({preventScroll:true})};
   tokens.append(b)
  }
  if(!parts.length)tokens.textContent='Type a short fictional review above.';
  let msg=!r.hits?'No familiar sentiment cues. A factual description can have no clear opinion.':r.irony?'A possible sarcasm cue conflicts with the literal wording. The intended tone needs a human reading.':r.mixed?'The clauses point in different directions. Compare the two readings above or remove a highlighted phrase.':r.z>.61?'Positive wording dominates. Try softening a word with “slightly”.':r.z<.39?'Negative wording dominates. Try removing a highlighted word.':'The model has little evidence for either label.';
  if(text===cases[1][1])msg='“Not” reverses the meaning of “engaging.” Remove it to test the effect.';
  $('.observation',root).innerHTML=(before?`<div class="comparison">${before.label} ${score(before)} → ${r.label} ${score(r)}</div>`:'')+msg;
  undo.hidden=!previous
 }
 function restore(i){cur=i;select.value=i;previous=null;area.value=cases[i][1];draw()}
 tabs($('.samples',root),cases.slice(0,4).map(x=>x[0]),restore);
 select.onchange=()=>restore(+select.value);
 $('.nextcase',root).onclick=()=>restore((cur+1)%cases.length);
 $('.restore',root).onclick=()=>restore(cur);
 undo.onclick=()=>{area.value=previous;previous=null;draw();area.focus({preventScroll:true})};
 area.oninput=()=>{previous=null;draw()};
}

function visionDemo(root){
 const {w,h,labels,render,predict}=MarkProbe;
 root.innerHTML=`<h3>Is that a drop or a censoring mark?</h3>
 <div class="workbench"><div class="inputside"><div class="samples"></div>
 <div class="patch"><canvas width="320" height="200" role="img" aria-label="Synthetic 32 by 20 pixel survival plot detail"></canvas><span>32 × 20 px</span></div>
 <label class="noise">Image degradation <output>0%</output><input type="range" min="0" max="100" value="0" step="5" aria-label="Image degradation"></label>
 <div class="editbar"><span>Drag on the image to draw a new mark.</span><button class="restore">Reset</button></div>
 </div><div class="resultside"><span class="eyeline">Nearest-neighbor classifier</span>
 <div class="reading" aria-live="polite"></div><div class="votes"></div><div class="observation"></div>
 <div class="neighbors" aria-label="Three closest training examples"></div>
 ${id==='km'?'<button type="button" class="tryrecord" hidden></button>':''}
 </div></div>
 <details class="modeldoc"><summary>How the image check works</summary><p>Each mark is a 32 × 20 grayscale patch. A nearest-neighbor classifier compares it with 480 synthetic examples of ticks, steps, and flat lines using pixel differences. Nine neighbors vote. The three closest appear above. In the survival study, the time 5 control lets you test the effect of an event or censoring on the synthetic curve and log-rank statistic. Fewer than seven agreeing votes or a nearest root-mean-square distance above 0.22 triggers review.</p><p>The slider adds missing pixels and speckle. Its scale is illustrative. The voting threshold is a demonstration choice. This local classifier reads individual synthetic marks, whereas the original multimodal prototype takes a complete figure. No source images or patient records are used.</p></details>`;
 const canvas=$('canvas',root),slider=$('input',root);
 let cur=0,custom=null,drawing=false,prev;
 function paint(c,data){
  const ctx=c.getContext('2d'),s=c.width/w;
  ctx.fillStyle='#f4f8f6';ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle='#133856';
  data.forEach((v,i)=>{ctx.globalAlpha=v;ctx.fillRect(i%w*s,Math.floor(i/w)*s,s,s)});ctx.globalAlpha=1
 }
 function refresh(){
  const n=+slider.value,base=custom||render(cur,225,n);
  const data=custom?base.map((v,i)=>{let z=Math.abs(Math.sin((i+1)*361.11)*999);return Math.min(1,v*(z%1<n*.0068?.06:1-n*.0055)+n*.0094*((z*71)%1)**3)}):base;
  paint(canvas,data);$('.noise output',root).textContent=n+'%';
  const r=predict(data);
  $('.reading',root).innerHTML=`<strong>${r.label}</strong><span>${r.votes.length?Math.max(...r.votes)+' / 9':''}</span>`;
  $('.votes',root).innerHTML=r.votes.map((n,j)=>`<div><span>${labels[j]}</span><i style="--share:${100*n/9}%"></i><b>${n}</b></div>`).join('');
  const message=!r.votes.length?'Draw a longer horizontal line with a tick or a downward step.':r.review?'The nearest examples are too far away or disagree. A human reviewer should inspect this mark.':custom?'The vote measures resemblance to synthetic marks. An unfamiliar sketch may still be misclassified.':cur===r.top?'This matches the synthetic source. Increase degradation to see when review becomes necessary.':'The model has misread the source mark. Even agreement among neighbors can be misleading.';
  $('.observation',root).textContent=message;
  const apply=$('.tryrecord',root);
  if(apply){
   apply.hidden=r.review||r.top===2;
   if(!apply.hidden){
    apply.textContent='Test '+(r.top?'an event':'censoring')+' at time 5 in group B ↑';
    apply.onclick=()=>{
     const record=$('.lab .correction select');
     $('.lab .correction input').value='5';record.value=String(r.top);
     record.dispatchEvent(new Event('change'));
     record.focus({preventScroll:true});$('.lab .figure').scrollIntoView({block:'start'})
    }
   }
  }
  const row=$('.neighbors',root);row.replaceChildren();
  r.neighbors.slice(0,3).forEach(a=>{const c=document.createElement('canvas');c.width=96;c.height=60;c.setAttribute('aria-label',labels[a.k]);c.title=labels[a.k];paint(c,a.data);row.append(c)});
 }
 function reset(i){cur=i;custom=null;slider.value=0;refresh()}
 const set=tabs($('.samples',root),['Tick','Drop','Flat line'],reset);
 $('.restore',root).onclick=()=>set(cur);slider.oninput=refresh;
 function point(e){const box=canvas.getBoundingClientRect();return [(e.clientX-box.left)*w/box.width,(e.clientY-box.top)*h/box.height]}
 function stroke(e){
  if(!drawing)return;
  const [x,y]=point(e),[x0,y0]=prev,dx=x-x0,dy=y-y0;
  for(let i=0;i<w*h;i++){
   const u=i%w+.5-x0,v=Math.floor(i/w)+.5-y0,t=Math.min(1,Math.max(0,(u*dx+v*dy)/(dx*dx+dy*dy||1)));
   custom[i]=Math.max(custom[i],Math.min(1,1.32-Math.hypot(u-t*dx,v-t*dy)))
  }
  prev=[x,y];refresh()
 }
 canvas.onpointerdown=e=>{
  if(!custom){custom=new Float32Array(w*h);slider.value=0;$$('.samples button',root).forEach(b=>b.setAttribute('aria-pressed','false'))}
  canvas.setPointerCapture(e.pointerId);drawing=true;prev=point(e);stroke(e)
 };
 canvas.onpointermove=stroke;canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drawing=false}
}
