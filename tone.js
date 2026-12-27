/* Independent portfolio experiment. Language-specific features, shared GRU, explicit abstention. */
const Tone=(()=>{
 const words=new Map(),topics=new Map();
 const add=(list,v)=>list.forEach(s=>words.set(s,v));
 add([...TextProbe.en[0],...TextProbe.zh[0]],0);add([...TextProbe.en[1],...TextProbe.zh[1]],1);
 add([...TextProbe.neg],2);
 add('very absolutely extremely incredibly especially genuinely really deeply remarkably totally thoroughly so exceptionally painfully 非常 很 特别 超 十分 格外 极其 真是 太 极为 实在 相当 真的'.split(' '),3);
 add('slightly rather somewhat barely mildly fairly almost quite occasionally little 有点 略显 稍微 稍显 略微 还算 有些 一点点 勉强'.split(' '),4);
 add('but yet however though although instead still 但 但是 不过 虽然 可是 然而 却 反而 只是 其实'.split(' '),5);
 add('🙄 呵呵'.split(' '),6);
 add('charm riveting moving witty luminous deft subtle sharp satisfying masterful empathetic haunting refreshing engrossing credible convincing believable addictive stunning superb magnificent poetic page-turner rewarding flawless brilliant delight loved gripping breathtaking original reread impressed 喜欢 好看 好评 耐读 感人 惊喜 惊艳 优秀 回味无穷 欲罢不能 意犹未尽 一气呵成 妙 精妙 推荐 不错 不赖 流连忘返'.split(' '),0);
 add('dragged drags hollow contrived implausible repetitive monotonous disappointing disliked regrettable tiresome confusing stale frustrating incoherent weak predictable lifeless irritating uneven dragging pointless forgettable forgettable underdeveloped 失望 难熬 生硬 草率 枯燥 牵强 脸谱化 败笔 烂尾 反复 跳戏 拖拉 出戏 说教 无感 头疼 糟糕 看不下去'.split(' '),1);
 add(["couldn't put it down",'could not put it down','kept me awake','kept me reading','won me over','worth reading','stayed with me','read it twice','well written','一口气读完','停不下来','舍不得读完','越读越上头','读了两遍','出乎意料地好'],0);
 add(['put me to sleep','fell asleep','fell flat','gave up','waste of time','waste of money','let me down','went nowhere','lost me','missed the mark','毫无新意','读不下去','看不下去','浪费时间','昏昏欲睡','味同嚼蜡','大失所望'],1);
 add(['not only','not just','not merely','no wonder','不只','不仅','不但','不光','并非只有','could be','要是'],7);
 add(['没想到','想不到','意想不到','出乎意料','did not expect',"didn't expect"],5);
 add(['without','far from','anything but','by no means','at all','一点也不','一点都不','谈不上','算不上'],2);words.delete('at all');
 for(const [topic,list] of Object.entries({
  Writing:'writing style prose language sentences dialogue 文笔 文字 语言 台词 对话 写作 叙述',
  Ending:'ending finale conclusion twist payoff resolution 结尾 结局 收尾 最后 反转',
  Characters:'character characters cast heroine narrator protagonist villain hero 人物 角色 主角 配角 主人公 人设',
  Pacing:'pace pacing middle tempo 节奏 中段 中间',
  Plot:'story plot premise opening mystery chapters chapter 故事 开头 情节 剧情 设定 铺垫',
  Translation:'translation translator 译文 翻译 译者',
  Recommendation:'recommend recommended 推荐 值得 回购'
 }))list.split(' ').forEach(t=>topics.set(t,topic));
 const dictionary=new Map();
 for(const key of new Set([...words.keys(),...topics.keys(),'这本书','读完','本来','居然','还是','觉得','一本','真的','令人','一点','开始','读者','作者','小说','里面','最终','原本','前半段','后半段','没有','第二次','第十次','又是','重复','第十遍','总算','感到','第一章','让我','直到','两遍','有一个','完全','因为','好像'])){
  if(!/[\p{Script=Han} ]/u.test(key))continue;
  const a=key[0];if(!dictionary.has(a))dictionary.set(a,[]);dictionary.get(a).push(key)
 }
 for(const group of dictionary.values())group.sort((a,b)=>b.length-a.length);
 function tokenize(text){
  const s=text.toLowerCase().replaceAll('’',"'"),rx=/[a-z]+(?:'[a-z]+)?|[0-9]+|[^\s]/uy;
  let out=[];
  for(let i=0;i<s.length;){
   if(/\s/.test(s[i])){i++;continue}
   rx.lastIndex=i;
   const w=dictionary.get(s[i])?.find(t=>s.startsWith(t,i)&&(!/[a-z]$/.test(t)||!/[a-z]/.test(s[i+t.length]||'')))||rx.exec(s)?.[0];
   if(!w)break;
   out.push({word:w,raw:text.slice(i,i+w.length),start:i,end:i+w.length,c:words.get(w),aspect:topics.get(w)});i+=w.length
  }return out
 }
 function recurrent(seq){
  const {width:n,weights:W,vocab}=toneNet,offset=(vocab.length+1)*n;
  let h=new Float64Array(n);
  for(const code of seq){
   const layer=(a,state,fn)=>Float64Array.from({length:n},(_,j)=>{
    let v=a[code*n+j]+a[offset-n+j];
    for(let i=0;i<n;i++)v+=state[i]*a[offset+i*n+j];
    return fn(v)
   });
   const sigmoid=x=>1/(1+Math.exp(-x));
   const z=layer(W[0],h,sigmoid),r=layer(W[1],h,sigmoid),g=layer(W[2],h.map((x,i)=>x*r[i]),Math.tanh);
   h=h.map((v,j)=>v+z[j]*(g[j]-v))
  }
  return h.reduce((v,x,i)=>v+x*W[3][i],0)
 }
 const sigmoid=x=>1/(1+Math.exp(-1.55*x));
 function classify(text){
  const all=tokenize(text),segments=[];let part=[],pivot=false;
  function finish(){
   const cues=part.filter(t=>t.c!=null&&t.c!==7);
   if(cues.some(t=>t.c<2)){
    const raw=text.slice(part[0].start,part.at(-1).end);
    const irony=cues.some(t=>t.c===6)||/^(great|wonderful|lovely|fantastic|brilliant|真棒|太棒了|真好|可真好)[!！,.，\s]+(another|more|yet another|just what|又|居然又)/i.test(text.trim())||/🙄/.test(text);
    const history=cues.filter(t=>t.c!==6).map(t=>t.c);
    if(irony)history.push(6);
    const v=recurrent(history),topic=part.find(t=>t.aspect)?.aspect||'Overall';
    segments.push({raw,topic,v,pivot,irony,z:sigmoid(v)})
   }
   part=[];pivot=false
  }
  for(const t of all){
   if(/^[,.:;!?，。！？；：]$/.test(t.word)){finish();continue}
   if(t.c===5){if(part.some(a=>a.c<2))finish();pivot=true;continue}
   if((/^(and|while|而|和|也)$/.test(t.word)||t.aspect&&part.some(a=>a.aspect)&&!['Recommendation'].includes(t.aspect))&&part.some(a=>a.c<2))finish();
   part.push(t)
  }
  finish();
  const hits=segments.length,irony=segments.some(t=>t.irony),mixed=segments.some(t=>t.v>.26)&&segments.some(t=>t.v<-.26);
  let val=0,den=0;
  segments.forEach((s,i)=>{const w=s.pivot&&i?1.85:1;val+=w*s.v;den+=w});
  const z=hits?sigmoid(val/den):.5;
  const label=!hits?'No signal':irony?'Check tone':mixed?'Mixed':z>.61?'Positive':z<.39?'Negative':'Uncertain';
  return {z,label,segments,all,hits,mixed,irony}
 }
 return {classify}
})();
const cases=[
 ['Mixed','The writing was beautiful, but the ending felt rushed.'],
 ['Negation','The story was not engaging.'],
 ['中文','故事很精彩，结尾却很拖沓。'],
 ['Sarcasm','Great, another chapter of the same thing.'],
 ['Turnaround','The opening was slow, but the characters won me over.'],
 ['Intensity','The dialogue was exceptionally witty. The ending was slightly weak.'],
 ['Understatement','The plot was not bad.'],
 ['Two negatives','The prose was not without charm. The ending was not disappointing.'],
 ['Idiom','Once the mystery began, I couldn’t put it down.'],
 ['Pacing','The characters felt believable, but the pacing put me to sleep.'],
 ['Recommendation','The story was interesting. I would not recommend the translation.'],
 ['Description','The book has twelve chapters and two narrators.'],
 ['反转','原本觉得开头无聊，没想到结局很惊艳。'],
 ['双重否定','这本书并不是不好看。'],
 ['程度','文笔稍显生硬，人物却非常真实。'],
 ['反讽','真棒，又是同一个套路。🙄'],
 ['阅读体验','本来只想看一章，结果一口气读完。'],
 ['翻译','故事很感人，翻译却让人出戏。'],
 ['保留意见','喜欢里面的角色，但不太推荐这本书。'],
 ['事实陈述','这本小说共有十二章，分为上下两册。'],
 ['中英切换','The prose was elegant, 但结尾太草率。'],
 ['Not only','Not only was the plot clever, the dialogue was hilarious.'],
 ['Contrast','The premise was brilliant but the plot went nowhere.'],
 ['Characters','人物细腻，情节引人入胜，结尾也意犹未尽。']
];
