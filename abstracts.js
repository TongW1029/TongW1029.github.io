/* Compact analytical figures, redrawn from the same tables as the study pages. */
function resultFigure(k){
 const ink='#23476b',sea='#087c75',ochre='#a8622e',soft='#b7cec9';
 const txt=(x,y,a,col=ink,align='start',size=13)=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" fill="${col}">${a}</text>`;
 const line=(d,c=soft,w=1,dash='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,c=sea)=>`<circle cx="${x}" cy="${y}" r="4.7" fill="${c}" stroke="white" stroke-width="1.4"/>`;
 let g='';
 const [title,note]={
  km:['Group B survival at time 5','Synthetic plot · 72.9% vs 58.3%'],
  virta:['Change in eGFR from baseline','mL/min/1.73 m² · Adjusted visits'],
  covid:['Test calibration · Baseline model','269 simulated admissions · 5 groups'],
  mediation:['Difference in percentage points','95% bootstrap intervals · 1,995 fits'],
  thyroid:['Two levels of evidence','Team analysis · Separate cohorts'],
  glottic:['Adjusted mortality hazard ratios','95% CI · Reference T1a / T1 NOS'],
  nlp:['Chinese reviews by book','1,370 reviews · 1,363 distinct texts']
 }[k];
 if(k==='km'){
  const x=t=>28+23*t,y=v=>117-89*v;
  for(const z of [1,.5,0])g+=line(`M28 ${y(z)}H260`)+txt(21,y(z)+4,z,ink,'end',11);
  const a=sample[1],b=a.map(v=>v===-5?5:v);
  for(const [row,c,d] of [[a,sea,''],[b,ochre,'4 3']]){
   const times=[...new Set(row.map(Math.abs))].sort((a,b)=>a-b);
   g+=line('M28 28'+times.map(t=>`H${x(t)}V${y(survival(row,t))}`).join(''),c,2.6,d)+dot(x(5),y(survival(row,5)),c)
  }
  g+=txt(28,137,'Censored',sea)+txt(164,137,'Misread event',ochre)
 }else if(k==='virta'){
  g=line('M30 35H250M30 75H250M30 115H250')+line('M30 115L140 49L250 56.9',sea,2.6);
  [0,6.60,5.81].forEach((v,i)=>{const x=30+110*i,y=115-10*v;g+=dot(x,y)+txt(x,y-10,i?'+'+v.toFixed(2):'0',sea,'middle')+txt(x,137,['Start','Year 1','Year 2'][i],ink,'middle',12)})
 }else if(k==='covid'){
  g=line('M46 26V120H160')+line('M46 120L140 26',ink,1.4,'4 3')+txt(44,137,'0')+txt(139,137,'1')+txt(33,32,'1');
  for(const d of followup.base.bins)g+=dot(46+94*d.expected,120-94*d.observed);
  g+=txt(165,53,'Observed ↑')+txt(165,77,'Predicted →')+txt(165,108,'– – Ideal',ink,'start',12)
 }else if(k==='mediation'||k==='glottic'){
  const med=k==='mediation',rows=med?[['Indirect',9.29,3.87,14.68],['Direct',.97,-11.76,13.68],['Total',10.26,-.95,21.81]]:[['T1b',1.49,1.15,1.94],['T2',1.96,1.65,2.33]];
  const x=v=>med?80+(v+13)*4:77+v*60;
  g=line(`M${x(med?0:1)} 29V114`,ink,1,'3 3');
  rows.forEach(([label,v,l,h],i)=>{const y=med?43+30*i:53+39*i;g+=txt(9,y+4,label)+line(`M${x(l)} ${y}H${x(h)}`,sea,2.4)+dot(x(v),y)+txt(270,y+4,v.toFixed(2),ink,'end')});
  for(const a of med?[-10,0,10,20]:[0,1,2])g+=txt(x(a),134,a,ink,'middle',11)
 }else if(k==='thyroid'){
  g=txt(10,48,'13 specimens')+txt(268,48,'111,952 cells',sea,'end')+txt(10,104,'564 TCGA samples')+txt(268,104,'505 tumors',sea,'end');
  for(const [v,y] of [[7/13,59],[505/564,115]])g+=line(`M11 ${y}H267`,'#c7dad9',11)+line(`M11 ${y}h${256*v}`,sea,11);
  g+=txt(11,79,'7 tumor  /  6 adjacent',ink,'start',11)+txt(11,135,'505 tumor  /  59 normal',ink,'start',11)
 }else{
  [461,448,461].forEach((n,i)=>{const y=44+37*i;g+=txt(10,y+4,'Book '+(i+1))+line(`M71 ${y}h${n*.33}`,i===1?ink:sea,12)+txt(266,y+4,n,ink,'end')})
 }
 return `<svg class="abstract" role="img" aria-label="${title}. ${note}" viewBox="0 0 280 168">${txt(10,16,title,ink,'start',14)}${g}${txt(10,160,note,ink,'start',12)}</svg>`
}
