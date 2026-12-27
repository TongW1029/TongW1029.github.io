/* Schematic, deterministic longitudinal curves. No measurements or patient records. */
function initSurface(){
 const root=document.querySelector('.surface'),canvas=root.querySelector('canvas'),toggle=root.querySelector('.motion');
 const T=window.THREE,media=matchMedia('(prefers-reduced-motion: reduce)');
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-3.42,3.42,2.42,-2.42,.01,50);
 cam.position.z=10;
 const group=new T.Group();scene.add(group);
 let seed=729;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const navy=new T.Color(0x123553),teal=new T.Color(0x087f7a),mint=new T.Color(0x8bcdbc);
 const rows=65,cols=133,pts=[],lines=[],cros=[],color=[],lc=[],cc=[],stops=[],stream=[];
 const xyz=(u,v)=>{
  const x=5.86*(u-.5),z=3.22*(v-.5),a=u-.13*Math.sin(v*4.4);
  const ridge=Math.exp(-((a-.68)**2)*23),valley=Math.exp(-((a-.37)**2)*34);
  const y=.16*x+1.32*ridge-.65*valley+.5*Math.sin(v*5.3+u*7.4)+.19*Math.cos(v*9+u*5)-.25;
  return [x,y,z]
 };
 for(let j=0;j<rows;j++){
  const v=j/(rows-1),prev=pts.length/3;
  for(let i=0;i<cols;i++){
   const u=i/(cols-1),p=xyz(u,v),c=navy.clone().lerp(teal,.12+.8*(1-v)).lerp(mint,Math.max(0,.44-.35*Math.sin(u*9+v*5)-v*.24));
   pts.push(...p);color.push(c.r,c.g,c.b);
   if(i){lines.push(...xyz((i-1)/(cols-1),v),...p);lc.push(c.r,c.g,c.b,c.r,c.g,c.b)}
   if(j&&i%6===0){cros.push(...xyz(u,(j-1)/(rows-1)),...p);cc.push(c.r,c.g,c.b,c.r,c.g,c.b)}
   if(j%8===0&&i%12===0&&rand()>.28)stops.push(...p);
  }
 }
 const dust=[],dustcolor=[];
 for(let i=0;i<1400;i++){
  const u=rand(),v=rand(),p=xyz(u,v),c=navy.clone().lerp(teal,rand());
  p[1]+=(rand()-.5)*rand()**2*1.8;p[2]+=(rand()-.5)*.7;
  dust.push(...p);dustcolor.push(c.r,c.g,c.b)
 }
 function layer(vertices,colors,opacity,size=0,hex=0x127d78){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const opt={transparent:true,depthWrite:false,vertexColors:!!colors,opacity,color:colors?0xffffff:hex};
  const mat=size?new T.PointsMaterial({...opt,size,sizeAttenuation:false}):new T.LineBasicMaterial(opt);
  const obj=size?new T.Points(g,mat):new T.LineSegments(g,mat);
  group.add(obj);obj.frustumCulled=false;return obj
 }
 layer(lines,lc,.32);layer(cros,cc,.11);layer(pts,color,.88,1.55);layer(dust,dustcolor,.42,1.7);layer(stops,null,.83,3.35,0x164260);
 for(let j=0;j<13;j++)stream.push(...xyz(j/13,j/13));
 const moving=layer(stream,null,.91,3.7,0x12847b);
 let renderer,ctx;
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
 if(gl){renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});renderer.setClearColor(0x000000,0)}
 else ctx=canvas.getContext('2d');
 // Use the same Three.js camera and model in browsers without a WebGL2 context.
 function project(){
  const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
  cam.updateMatrixWorld();group.updateMatrixWorld();
  const m=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(group.matrixWorld).elements;
  for(const obj of group.children){
   const arr=obj.geometry.attributes.position.array;
   const grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#75bbaa');grad.addColorStop(.48,'#087e78');grad.addColorStop(1,'#102c51');
   ctx.globalAlpha=obj.material.opacity;ctx.strokeStyle=ctx.fillStyle=grad;ctx.lineWidth=1;ctx.beginPath();
   for(let i=0;i<arr.length;i+=3){
    const x=arr[i],y=arr[i+1],z=arr[i+2],a=(1+x*m[0]+y*m[4]+z*m[8]+m[12])*w/2,b=(1-x*m[1]-y*m[5]-z*m[9]-m[13])*h/2;
    if(obj.isPoints){const r=obj.material.size*w/1100;ctx.rect(a-r,b-r,2*r,2*r)}
    else if(i%6)ctx.lineTo(a,b);else ctx.moveTo(a,b)
   }
   if(obj.isPoints)ctx.fill();else ctx.stroke()
  }
 }
 let paused=media.matches,shown=true,frame=0,last=0,t=0,dx=0,dy=0,mx=0,my=0;
 function draw(){
  mx+=(dx-mx)*.055;my+=(dy-my)*.055;
  group.rotation.set(.45+.045*Math.sin(.44*t)+my*.07,-.33+.14*Math.sin(.23*t)+mx*.13,.058+.02*Math.sin(t*.33));
  group.scale.y=1+.036*Math.sin(.72*t);
  const pos=moving.geometry.attributes.position;
  for(let i=0;i<13;i++)pos.setXYZ(i,...xyz((t*(.035+.003*(i%4))+i*.381)%1,((i*5+1)%13)/13));
  pos.needsUpdate=true;
  if(renderer)renderer.render(scene,cam);else project()
 }
 function loop(now){
  if(!shown||paused||document.hidden)return;
  if(now-last>33){t+=Math.min((now-last)/1000,.07);last=now;draw()}
  frame=requestAnimationFrame(loop)
 }
 function sync(){
  cancelAnimationFrame(frame);toggle.textContent=paused?'▷':'Ⅱ';
  toggle.setAttribute('aria-label',paused?'Play animation':'Pause animation');
  if(!paused&&shown&&!document.hidden)frame=requestAnimationFrame(loop)
 }
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=Math.min(2,window.devicePixelRatio||1);
  if(renderer){renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)}
  else{canvas.width=w*ratio;canvas.height=h*ratio}
  draw()
 }
 root.onpointermove=e=>{const box=canvas.getBoundingClientRect();dx=(e.clientX-box.left)/box.width-.5;dy=(e.clientY-box.top)/box.height-.5};
 root.onpointerleave=()=>{dx=dy=0};
 toggle.onclick=()=>{paused=!paused;sync()};
 media.onchange=e=>{paused=e.matches;sync()};
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;sync()}).observe(root);
 document.addEventListener('visibilitychange',sync);
 resize();sync()
}
