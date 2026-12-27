/* Offline extensions. Both training sets are synthetic and independent of research records. */
const TextProbe=(()=>{
 // Labeled English and Chinese review phrases form balanced positive/negative examples.
 const examples=[
  'good great excellent wonderful brilliant lovely fantastic amazing perfect enjoyable delightful powerful interesting fascinating engaging gripping captivating compelling beautiful moving thoughtful insightful clear clever vivid elegant original satisfying warm funny hilarious inspiring immersive touching memorable outstanding superb impressive entertaining effective charming strong sweet realistic relatable complex rich readable tender addictive meaningful smart fresh smooth nuanced exciting pleasant honest helpful emotional solid happy worth favorite best fun masterpiece beautifully love loved loving like liked adore adored enjoy enjoyed recommend recommended praise appreciate appreciated works surprised surprised',
  'bad poor boring dull awful terrible horrible disappointing confusing tedious slow weak predictable flat frustrating messy annoying shallow bland blandly pointless clumsy thin repetitive rushed offensive awkward forgettable confusing unconvincing unrealistic uneven tedious dry tiresome lifeless uninteresting ridiculous amateurish painful cheap forced underwhelming overrated tedious useless absurd sloppy dullest hard difficult worst waste garbage mess flaw flaws cliche cliché disappointed hate hated dislike disliked abandon abandoned bored confused regret regretted fails failed avoid skip tedious'],
 chinese=[
  '好 好看 好读 很好 精彩 喜欢 喜爱 热爱 爱 赞 赞美 优秀 出色 棒 惊喜 惊艳 绝妙 感动 感人 动人 温暖 温柔 治愈 温馨 深刻 有趣 有意思 细腻 生动 清晰 流畅 真实 细致 值得 推荐 值得一读 完美 满意 精妙 新颖 独特 优美 引人入胜 迷人 上瘾 吸引人 好评 过瘾 精辟 有用 有价值 厉害 期待 深入 丰富 幽默 严谨 紧凑 舒服 佩服 震撼 浪漫 精彩绝伦 经典 难忘 优雅 成功 佳作 杰作 轻松 开心 快乐 漂亮 不错 不赖 爱不释手 精彩纷呈 欣赏 优点 喜悦 可爱 自然 共鸣 真挚 诚恳',
  '坏 差 糟糕 烂 难看 枯燥 无聊 乏味 失望 浅薄 老套 俗套 乱 混乱 冗长 拖沓 无趣 讨厌 厌恶 痛苦 难读 费解 生硬 牵强 厌烦 反感 浪费 后悔 平庸 平淡 无语 无力 差劲 尴尬 无用 粗糙 失败 漏洞 敷衍 冗余 做作 空洞 难受 说教 恶心 讨人厌 夸张 煎熬 糟 低劣 费劲 重复 啰嗦 崩坏 无味 离谱 烦人 烂尾 无意义 生气 拙劣 无法理解 蹩脚 别扭 冷漠 虚假 无感 愚蠢 生气 可惜 槽糕 垃圾 无厘头 缺点 后悔 无聊透顶 令人失望 失落 拖拉'];
 const lex=arr=>arr.map(s=>[...new Set(s.split(' '))]);
 const en=lex(examples),zh=lex(chinese);
 const neg=new Set("not never hardly no didn't wasn't isn't don't wouldn't couldn't can't cannot weren't won't doesn't 不 没 没有 并非 并不 不是 毫无 未 不太 不够".split(' '));
 const known=new Set([...en.flat(),...zh.flat(),...neg]);
 const chineseWords=[...known].filter(w=>/\p{Script=Han}/u.test(w)).sort((a,b)=>b.length-a.length);
 const initials=new Map();
 for(const term of chineseWords){
  if(!initials.has(term[0]))initials.set(term[0],[]);
  initials.get(term[0]).push(term)
 }
 const breaks=/^(but|yet|however|although|但|但是|可是|却|不过|[。！？，,.!?;；])$/u;
 function tokens(text){
  const out=[];
  for(const match of text.matchAll(/[a-zA-Z]+(?:['’][a-zA-Z]+)?|[\p{Script=Han}]+|[。！？，,.!?;；]/gu)){
   let word=match[0].toLowerCase().replaceAll('’',"'"),i=match.index;
   while(word){
    const part=/^\p{Script=Han}/u.test(word)?initials.get(word[0])?.find(s=>word.startsWith(s))||String.fromCodePoint(word.codePointAt(0)):word;
    out.push({word:part,raw:text.slice(i,i+part.length),start:i,end:i+part.length});
    word=word.slice(part.length);i+=part.length
   }
  }
  return out
 }
 function features(text){
  const toks=tokens(text),out=[];let until=-1,flip=false;
  toks.forEach((tok,i)=>{
   if(breaks.test(tok.word)){until=-1;flip=false;return}
   if(neg.has(tok.word)){flip=i<=until?!flip:true;until=i+3;return}
   if(!known.has(tok.word))return;
   out.push({...tok,key:(flip&&i<=until?'!':'')+tok.word});
   flip=false;until=-1
  });
  return out
 }
 const corpus=[];
 for(const [lang,classes] of [[0,en],[1,zh]])classes.forEach((words,label)=>{
  words.forEach((word,j)=>{
   for(const prefix of (lang?['这本书','这段文字']:['The book was ','The ending felt ']))corpus.push([prefix+word,1-label]);
   if(!['不错','不赖','爱不释手'].includes(word)){
    for(const prefix of (lang?['并不','不太']:['not ','never ']))corpus.push([prefix+word,label]);
   }
   const other=words[(j+1)%words.length];corpus.push([lang?word+'而且'+other:word+' and '+other,1-label])
  })
 });
 const train=corpus.map(([x,y])=>[features(x).map(t=>t.key),y]);
 const weights=new Map(),sigmoid=z=>1/(1+Math.exp(-z));
 function score(keys){return sigmoid(keys.reduce((z,k)=>z+(weights.get(k)||0),0))}
 // Full-batch gradient descent, L2-regularized binary logistic regression, fixed zero intercept.
 for(let step=0;step<55;step++){
  const grad=new Map();
  for(const [keys,target] of train){
   const err=target-score(keys);
   for(const key of keys)grad.set(key,(grad.get(key)||0)+err)
  }
  for(const [key,g] of grad)weights.set(key,.966*(weights.get(key)||0)+.105*g)
 }
 function classify(text){
  const hits=features(text),z=score(hits.map(h=>h.key)),mixed=hits.some(h=>weights.get(h.key)>0)&&hits.some(h=>weights.get(h.key)<0);
  return {hits,z,mixed,label:!hits.length?'No signal':z>=.35&&z<=.65?'Uncertain':z>.5?'Positive':'Negative'}
 }
 return {classify,count:train.length,tokens,en,zh,neg}
})();
const MarkProbe=(()=>{
 // Nearest-neighbor classifier on 32 × 20 grayscale patches. No patient images.
 const w=32,h=20,labels=['Censoring tick','Event drop','Flat line'];
 function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
 function render(kind,seed,noise=0,training=false){
  const rng=random(seed),cx=training?14.5+3*rng():16,cy=training?8.5+3*rng():10,dist=training?2.5+rng()*4:5,thick=.55+rng()*.6;
  let data=new Float32Array(w*h);
  const amp=noise/100;
  for(let i=0;i<data.length;i++){
   const x=i%w+.5,y=Math.floor(i/w)+.5;
   const vertical=Math.max(Math.abs(x-cx),Math.abs(y-cy)-dist);
   const horizontal=Math.abs(y-(kind===1?cy+(x<cx?-dist:dist):cy));
   const d=kind===2?horizontal:Math.min(vertical,horizontal);
   const ink=Math.min(1,Math.max(0,thick+.5-d));
   const lost=rng()<amp*.68;
   const speck=rng();
   data[i]=Math.min(1,ink*(lost?.06:1-amp*.55)+amp*speck**3*.94)
  }
  return data
 }
 const training=[];
 for(let k=0;k<3;k++)for(let i=0;i<160;i++)training.push({data:render(k,41923+123457*i+1024*k,i%27,true),k});
 function predict(data){
  const mass=data.reduce((s,v)=>s+v*v,0);
  if(mass<6)return {label:'Draw a line',neighbors:[],votes:[],review:true};
  const neighbors=training.map(row=>{
   let diff=0;
   for(let i=0;i<data.length;i++)diff+=(data[i]-row.data[i])**2;
   return {...row,dist:Math.sqrt(diff/data.length)}
  }).sort((a,b)=>a.dist-b.dist).slice(0,9);
  const votes=labels.map((_,k)=>neighbors.filter(r=>r.k===k).length);
  const top=votes.indexOf(Math.max(...votes)),review=votes[top]<7||neighbors[0].dist>.22;
  return {neighbors,votes,top,review,label:review?'Review needed':labels[top]}
 }
 return {w,h,render,predict,labels}
})();
