(()=>{
'use strict';
const TAU=Math.PI*2, PI=Math.PI, {cos,sin,sqrt,hypot,atan2,abs,min,max}=Math;
const gold='#e6bc8b',ivory='#fff2de',rose='#fa2e52';
const services=[
 {name:'Giao dịch & huy động vốn',label:['Giao dịch &','huy động vốn'],note:'So sánh đề nghị đầu tư và đàm phán tỷ lệ sở hữu, quyền kiểm soát.',icon:'M3 9L12 4L21 9ZM4 20H20M2 23H22M6 11V18M10 11V18M14 11V18M18 11V18'},
 {name:'Cấu trúc quỹ & đầu tư',label:['Cấu trúc quỹ','& đầu tư'],note:'Xác định cách góp vốn, phân chia lợi nhuận và thoái vốn.',icon:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17'},
 {name:'Tư vấn chiến lược',label:['Tư vấn','chiến lược'],note:'Đánh giá thị trường và xếp hạng cơ hội đầu tư theo nguồn lực hiện có.',icon:'M12 2V5M12 19V22M2 12H5M19 12H22M16.7 7.3L13.3 13.3L7.3 16.7L10.7 10.7ZM12 3A9 9 0 1 1 11.99 3'},
 {name:'Thiết kế phương án tài chính',label:['Thiết kế phương án','tài chính'],note:'Dự báo dòng tiền và kiểm tra khả năng trả nợ khi lãi suất thay đổi.',icon:'M3 21H22M5 18V14M10 18V11M15 18V13M20 18V8M3 10L10 5L14 8L21 2M16 2H21V7'},
 {name:'Kiến trúc pháp lý',label:['Kiến trúc','pháp lý'],note:'Phân định quyền quyết định và xác định các phê duyệt cần có để hoàn tất giao dịch.',icon:'M12 2V21M7 21H17M3 6H21M5 6L1 15Q5 19 9 15ZM1 15H9M19 6L15 15Q19 19 23 15ZM15 15H23M10 4L12 2L14 4'}
];
const clamp=(v,l,h)=>min(h,max(l,v));
function seed(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}}
function sceneLayout(width,mode='auto'){
 const mobile=mode==='phone'||(mode==='auto'&&width<602),W=mobile?850:clamp(width*1.11,1060,1650);
 const tight=clamp((1400-W)/340,0,1),H=mobile?950:940+60*tight;
 const R=mobile?367:372-74*tight+clamp((W-1440)*.16,0,28);
 const layout={W,H,x:W/2,y:H/2,R,tight,mobile,areas:[]};
 if(mobile)return layout;
 const pad=63-36*tight,w=274-44*tight,h=88,top=170+2*tight,bot=H-220+15*tight;
 [[0,top],[1,top],[1,H*.5],[1,bot],[0,bot]].forEach(([side,cy],id)=>{
   let x=side?W-pad-w:pad;
   if(id===2)x=max(x,W/2+R+35);
   layout.areas.push({x,y:cy-h/2,w:id===2?W-pad-x:w,h,side,cy});
 });return layout;
}
function kit(c){
 const stops=(g,arr)=>{arr.forEach(([t,col])=>g.addColorStop(t,col));return g};
 const fill=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function path(points,stroke,weight=1,color=null,close=false){
 c.beginPath();for(let j=0;j<points.length;j++){let p=points[j];if(j)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])}
 if(close)c.closePath();if(color){c.fillStyle=color;c.fill()}if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}}
 function ellipse(x,y,a,b,tint,width=1,phi=0,lo=0,hi=TAU){c.beginPath();c.ellipse(x,y,a,b,phi,lo,hi);c.lineWidth=width;c.strokeStyle=tint;c.stroke()}
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function linear(a,b,arr){return stops(c.createLinearGradient(a[0],a[1],b[0],b[1]),arr)}
 function glow(x,y,r,col,amp=1,v=1){
 c.save();c.translate(x,y);c.scale(1,v);c.globalAlpha*=amp;
 const g=stops(c.createRadialGradient(0,0,0,0,0,r),[[0,col],[.25,col+'8d'],[.62,col+'2d'],[1,col+'00']]);fill(g,-r,-r,2*r,2*r);c.restore()}
 function spark(x,y,k,col=gold,strong=1){
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=strong;
 glow(x,y,k*5,col,.2);glow(x,y,k*2,col,.42);
 glow(x,y,k*8,col,.77,.037);glow(x,y,k*.29,col,.64,13);
 dot(x,y,k*.58,'#ffeccc');dot(x,y,k*.35,'#fff');c.restore();
 }
 function text(str,x,y,font,col,align='center',track=0){c.save();c.font=font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;if(track&&'letterSpacing' in c)c.letterSpacing=track+'px';c.fillText(str,x,y);c.restore()}
 return {fill,path,ellipse,dot,linear,glow,spark,text};
}
function backdrop(c,l){
 const {W,H,x,y,R}=l,{fill,path,dot,linear,glow}=kit(c),rnd=seed(1774);
 fill(linear([0,0],[0,H],[[0,'#09070c'],[.47,'#10090f'],[.78,'#140a10'],[1,'#09080d']]),0,0,W,H);
 glow(x,y+16,R*1.8,'#5c0c20',.42,.85);
 glow(x,y,R*1.2,'#7d0b21',.22,.9);glow(x,H*.79,R*1.8,'#4b1124',.13,.39);
 // A fine perspective plane. Its vanishing point stays below the crystal.
 c.save();c.globalAlpha=.75;
 const v=y+68,sy=H*.655;
 for(let i=-28;i<=28;i++){
 const x2=x+i*104, p=x+(x2-x)*(sy-v)/(H-v);
 path([[p,sy],[x2,H]],linear([0,sy],[0,H],[[0,'#ba6d7200'],[.45,'#ba6d721c'],[1,'#ba6d7205']]),.8)}
 for(let i=0;i<19;i++){const yy=v+14800/(113-i*4.4);
 if(yy<sy||yy>H)continue;c.globalAlpha=clamp((yy-sy)/115,0,1)*clamp((H-yy)/70,0,1);
 path([[0,yy],[W,yy]],linear([0,0],[W,0],[[0,'#be786300'],[.5,'#be78632a'],[1,'#be786300']]),.8)}
 c.restore();
 for(let j=0;j<1120;j++){
 const fx=rnd()*W,fy=rnd()*H,q=hypot((fx-x)/R,(fy-y)/R);
 c.globalAlpha=(.055+rnd()*.36)*max(.08,1-abs(q-.92)*.86);dot(fx,fy,.16+rnd()**3*.8,j%3?'#fdb791':'#fff6ea')
 }
 c.globalAlpha=1;
}
function axis(c,l){
 const {x,y,H,R,mobile}=l,{ellipse,dot,path,linear,spark,glow,text}=kit(c);
 const offset=mobile?84:92;
 c.save();c.translate(x,y);
 const dy=y-offset;
 for(const s of [-1,1]){
  c.save();c.scale(1,s);const top=dy;
  let k=mobile?1.10:1;
  glow(0,top,165,'#d95928',.085,.28);
  glow(0,top,16,'#fb964d',.14,8);
  const grad=linear([-118,top], [118,top],[[0,'#efb78430'],[.25,'#ffddab99'],[.55,'#fff1cae6'],[.74,'#ffd8a158'],[1,'#ce9c7740']]);
  for(const a of [35,74,111])ellipse(0,top,a*k,a*.207,grad,a===35?1.2:.95);
  for(let j=0;j<72;j++){
   const u=j*TAU/72,r=111*k+4,r2=r+(j%9?2.4:6);
   path([[cos(u)*r,top+sin(u)*r*.207],[cos(u)*r2,top+sin(u)*r2*.207]],j%9?'#c9996c66':'#f9c589aa',j%9?.7:1);
  }
  ellipse(0,top,111*k,22.98,'#ffce96b0',1.4,0,PI*.22,PI*.55);
  path([[0,0],[0,top+25]],linear([0,95],[0,top+25],[[0,'#fc904844'],[.53,'#ffce93ff'],[1,'#ffcd8c55']]),1.15);
  for(let h=157;h<top-9;h+=8)dot(0,h,1.1,'#ffdfa5');
  spark(0,top,7,'#ffae56',.94);dot(0,top,3.3,'#fff7dc');
  const q=(top+R*.55)*.5;
  ellipse(0,q,8,8,'#fdd19299',.8);
  spark(0,q,5.5,'#ffa553',.86);dot(0,q,4.4,'#fff4dc');
  c.restore();
  const t=s<0?'CAPITAL':'LEGAL';
  text(t,3,s*(dy+51),mobile?'600 22px "Segoe UI", Arial, sans-serif':'600 16px "Segoe UI", Arial, sans-serif','#efcc9d','center',5);
 }c.restore()
}
function planes(l,yaw=0,pitch=0){
 // Project three circular orbits from different planes in 3D. Each basis
 // vector is rotated in space before orthographic projection.
 const {R}=l;
 const specs=[
 [1.027,-.528,.535,'#ffece3','#d8cbd2','#ac7a80',1],
 [1.0,.407,.477,'#ff5c75','#d21b46','#790d30',-1],
 [.975,-.061,.319,'#ffe0a4','#db955a','#995633',1]
 ];
 return specs.map(([scale,ang,e,hi,med,lo,d],j)=>{
 if(l.topView){e=[.88,.745,.59][j];scale*=[.95,.89,.83][j]}
 const rot=([x,y,z])=>{const v=x*cos(yaw)+z*sin(yaw),t=z*cos(yaw)-x*sin(yaw);return [v,y*cos(pitch)-t*sin(pitch),y*sin(pitch)+t*cos(pitch)]};
 const a=rot([cos(ang),sin(ang),0]),b=rot([-sin(ang)*e,cos(ang)*e,d*sqrt(1-e*e)]);
 const stretch=l.topView?1:l.mobile?1:1+.28*l.tight;
 a[1]*=stretch;b[1]*=stretch;
 function at(t,dr=0){const u=(R*scale+dr)*cos(t),v=(R*scale+dr)*sin(t);return [u*a[0]+v*b[0],u*a[1]+v*b[1],(u*a[2]+v*b[2])/R]}
 const angle=t=>atan2(a[0]*sin(t)-a[1]*cos(t),b[1]*cos(t)-b[0]*sin(t));
 return {hi,med,lo,at,angle,j};
 })
}
function track(c,p,detail=1,selected=false,dim=false){
 const {path,dot,glow,spark}=kit(c),{at,hi,med,lo,j}=p;
 const rnd=seed(102+j*207),strength=(dim?.53:selected?1.19:1);
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 const len=144;
 for(let seg=0;seg<len;seg++){
  const u=seg/len*TAU,z=at(u)[2],w=.52+z*.3;
  const pts=[];for(let h=0;h<=4;h++)pts.push(at(u+TAU*(h/4+.02)/len));
  for(let [weight,opacity,col] of [[13,.046,lo],[5,.12,med],[1.12,.67,med],[.44,.65,hi]]){
   c.globalAlpha=min(1,opacity*(w+.13)*strength);path(pts,col,weight*(selected?1.28:1));
  }
  for(const k of [-1,1]){
   c.globalAlpha=(.16+.11*cos(u*4+j))*(.76+w*.3)*strength;
   path([0,1,2,3,4].map(h=>at(u+TAU*(h/4)/len,k*(5.5+2.5*sin(3*u+j)))),med,.66);
  }
 }
 // A mixture of point sizes and sparse bright grains makes near arcs feel closer.
 const total=(j===1?2430:2150)*detail;
 for(let i=0;i<total;i++){
  const u=rnd()*TAU,r=(rnd()-.5)*(rnd()**3*23+4),[x,y,z]=at(u,r);
  const h=(.3+rnd()**5*1.1)*(.84+z*.27);
  c.globalAlpha=min(1,(.25+.61*rnd())*(.86+.3*z)*strength);
  const col=i%6===0?hi:i%3?med:lo;
  const dy=(rnd()-.5)*(1+rnd()**4*11);
  if(h<.65){c.fillStyle=col;c.fillRect(x-h,y+dy-h,h*2,h*2)}else dot(x,y+dy,h,col);
 }
 c.globalAlpha=1;
 const phases=[[.13,1.07,2.72,3.34,5.26],[.54,1.39,2.44,3.84,4.89],[.36,1.91,2.88,4.19,5.7]][j];
 phases.forEach((t,i)=>{const [x,y,z]=at(t);spark(x,y,1.35+(i%3)*.5+z*.48,med,.72*strength)});
 c.restore();
}

function crystal(c,l,yaw,pitch,phase=0){
 const {path,linear,glow,dot,spark,text}=kit(c);
 c.save();const r=l.mobile?1.1:l.R/372*.35+.65;c.scale(r,r);
 const s=sin(yaw*1.55+phase),tilt=pitch;
 const top=[0,-154],base=[0,154],left=[-138,tilt*12],right=[138,-tilt*12],front=[s*88,23+tilt*72],rim=[-s*88,-23-tilt*72];
 const outer=[top,right,base,left];
 const poly=(pts,col,stroke=null,weight=1)=>path(pts,stroke,weight,col,true);
 const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
 const grad=(a,b,colors)=>linear(a,b,colors.map((q,i)=>[i/(colors.length-1),q]));
 glow(0,1,207,'#700f2a',.65,1.08);
 glow(-15,5,187,'#e32745',.25,1.23);
 // Floating pavilion facets, opaque enough for the inscription to stay legible.
 poly(outer,grad(top,base,['#c15345','#5c0c21','#200913','#450918','#a73832']));
 c.save();c.clip();
 poly([left,top,front],grad(left,[6,3],['#c8644f','#6e1d2b','#2d0c1b','#4c1022']));
 poly([front,top,right],grad(top,[100,34],['#fac785','#922132','#420a1c','#841122']));
 poly([left,base,front],grad(left,base,['#a63536','#601122','#320918','#ab3342']));
 poly([front,base,right],grad(front,right,['#480815','#460b20','#75152b','#f65b44']));
 const t=lerp(top,front,.22),b=lerp(base,front,.24);
 for(const [side,sign] of [[left,-1],[right,1]]){
  const A=lerp(side,top,.48),B=lerp(side,base,.47);
  const far=lerp(side,front,.25);
  const near=lerp(side,front,.1),T=lerp(side,top,.095),D=lerp(side,base,.095);
  const q=[A[0]*.71+s*30,A[1]*.82],z=[B[0]*.69+s*24,B[1]*.8];
  poly([top,A,t],grad(top,A,sign>0?['#ffe7a1','#ee5d42','#b52b2b']:['#ffc282','#6d0d20','#b44835']));
  poly([top,t,q],grad(top,q,['#ffd789','#f24230','#800f2a']));
  poly([top,A,q],grad(A,q,['#e5845c','#570d1c','#95152966']));
  poly([A,q,far,side],grad(A,far,sign<0?['#ff9862','#a01326','#f3382e']:['#ff5d3c','#790f21','#410c1b']));
  poly([A,T,far],grad(A,T,['#7e1120','#c82e2b','#ffa069']));
  poly([D,near,B],grad(near,B,['#ff965a','#e34d3a','#a01626']));
  poly([side,near,T],grad(side,T,['#ffeab9','#f1613a']));
  poly([B,z,far,side],grad(far,B,sign<0?['#7d0b24','#510b19','#fe552a']:['#a01d2a','#ef312c','#ff9754']));
  poly([D,far,B],grad(B,far,['#942022','#d62c27','#681221']));
  poly([B,z,base],grad(B,base,['#f44e2d','#6b0a18','#ff6535']));
  poly([B,b,base],grad(B,base,['#b2372c','#4b0b1e','#e73529']));
  poly([base,b,z],grad(base,z,['#ffa35d','#71121a','#560e1a']));
  poly([q,t,front],grad(t,q,['#db442a7a','#a22a2820','#ffdb7922']));
  poly([z,b,front],grad(b,z,['#e73a2b7a','#9e283022','#fcbc5422']));
  const ray=lerp(side,front,.52);
  poly([top,lerp(q,ray,.36),front],grad(top,front,['#ffb68544','#f3353b03']));
  poly([base,lerp(z,ray,.6),front],grad(base,front,['#ffd86833','#f3353b01']));
  for(const row of [[A,q,t,top],[side,far,q],[B,z,b,base],[side,far,z],[top,q],[base,z],[A,far,B],[T,near,D]]){
   path(row,'#ffd49f76',.8)
  }
  path([side,rim],'#f9aa8f77',.95);path([side,front],'#ffc46699',1);
 }
 path([top,front,base],'#ffd9aa99',1);
 path([top,rim,base],'#ffcca055',.75);
 glow(0,0,166,'#240613',1,.49);
 glow(0,-3,126,'#2c0715',.99,.53);
 glow(0,0,175,'#1a0713',.91,.37);
 c.restore();
 const edge=linear(left,right,[[0,'#ffa067'],[.25,'#ffd398'],[.5,'#fff4c6'],[.7,'#ffae66'],[1,'#ffe4ad']]);
 poly(outer,null,edge,1.5);
 poly(outer.map(p=>p.map(v=>v*1.043)),null,'#dd996978',.75);
 c.save();c.globalCompositeOperation='lighter';
 for(const [a,b] of [[top,right],[top,left],[base,left],[base,right]]){
   const g=linear(a,b,[[0,'#ffeaae'],[.18,'#ffbd6344'],[.6,'#ffaa5900'],[.85,'#ff8c5c77'],[1,'#fff8d5']]);
   path([a,b],g,3)
 }
 for(let i of [-1,1]){
  glow(0,148*i,36,'#ef5426',.43,1.6);
  spark(0,154*i,5.7,'#ffac58',.9);spark(138*i,-tilt*12*i,4.2,'#ffa661',.91);
 }
 c.restore();
 c.save();
 c.shadowColor='#21000c';c.shadowOffsetY=2;c.shadowBlur=9;
 text(l.title,0,-1,'normal 36.5px Georgia, "Times New Roman", serif','#fff7e9');
 c.restore();
 for(const z of [-1,1]){
 const a=z*35;
 path([[-39,a],[39,a]],linear([-39,0],[39,0],[[0,'#ffd89400'],[.44,'#ffcf89bb'],[.56,'#ffcf89bb'],[1,'#ffd89400']]),.8);
 poly([[-3.1,a],[0,a-3.1],[3.1,a],[0,a+3.1]],'#efbd84')
 }
 c.restore()
}
const anchors=[[-145,1],[-37,0],[-3.5,2],[39,1],[143,0]];
function wires(c,l,rings,selected=-1){
 const {x,y,mobile}=l,{linear,path,dot,spark,glow,ellipse}=kit(c);
 const points=[];
 for(let i=0;i<5;i++){
  const [dir,j]=anchors[i],orbit=rings[j],bias=l.mobile?0:[12,-9,0,11,-9][i]*l.tight;
  const t=orbit.angle((dir+bias)*PI/180),a=orbit.at(t),px=x+a[0],py=y+a[1];
  points.push([px,py]);
  const active=i===selected;
  if(!mobile){
   const b=l.areas[i],sg=b.side?1:-1;
   const start=b.side?b.x+b.w-2:b.x+1;
   const inner=b.side?b.x-6:b.x+b.w+5,level=b.cy+39;
   const kink=px+sg*(min(74,abs(level-py)*.85)+18);
   const elbow=b.side?min(inner,kink):max(inner,kink);
   const nearX=px+sg*min(34,abs(elbow-px)*.42);
   const pts=i===2?[[start,level],[max(inner,px+40),level],[px,py]]:[[start,level],[elbow,level],[nearX,py],[px,py]];
   const line=linear([start,level],[px,py],[[0,'#b1896690'],[.52,active?'#ffdc9c':'#c8a27cb0'],[1,'#ffe1ad']]);
   c.save();c.globalAlpha=(selected!==-1&&!active)?.38:1;path(pts,line,active?1.75:1.07);
   const base=pts[1];dot(base[0],base[1],1.75,active?ivory:'#f2ca91');
   c.restore();
  }
  const k=active?1.3:1;
  glow(px,py,31*k,'#e67535',active?.55:.31);
  dot(px,py,10*k,'#2c1014');
  ellipse(px,py,12*k,12*k,active?'#ffd597':'#e6ae79bd',1.1);
  ellipse(px,py,8.2*k,8.2*k,'#ffdc9a',1.45);
  spark(px,py,5.2*k,'#ffa85e',active?1:.67);
  dot(px,py,4.55*k,'#fff5d9');
 }
 return points
}
function labels(c,l,selected=-1){
 if(l.mobile)return;
 const {path,text,ellipse,glow,dot,linear}=kit(c),v=l.tight;
 for(let i=0;i<5;i++){
  const {x,cy,w}=l.areas[i],a=l.labels[i],d=selected===i,r=26-3.8*v;
  const center=x+r+1,xx=x+2*r+18-v*5,yy=cy-3;
  if(d){glow(center,yy,72,'#c4572c',.28);dot(center,yy,r,'#f0c18d19')}
  const g=linear([x,yy-r],[x+2*r,yy+r],[[0,'#ffdfaa'],[.5,d?'#ffe2b4':'#bf855e'],[1,'#fcd9a5']]);
  ellipse(center,yy,r,r,g,d?1.95:1.12);
  c.save();c.translate(center,yy);c.scale(r/22,r/22);c.translate(-12,-12);
  c.strokeStyle=d?'#fff7dc':'#efc899';c.lineWidth=1.25;c.lineJoin='round';c.lineCap='round';
  c.stroke(new Path2D(a.icon));c.restore();
  const fs=21+v*.7;
  a.label.forEach((s,z)=>{
   c.save();c.font='600 '+fs+'px "Segoe UI",Arial,sans-serif';
   const sz=min(fs,fs*(x+w-xx-1)/max(1,c.measureText(s).width));
   text(s,xx,yy+(z-.5)*(fs+7),'600 '+sz+'px "Segoe UI",Arial,sans-serif',d?'#ffe0ac':'#f6ebe4','left');c.restore()
  });
 }
}
function frame(c,l,yaw=0,pitch=0,choice=-1,phase=0,quality=1){
 const {x,y}=l,orbits=planes(l,yaw,pitch);
 backdrop(c,l);axis(c,l);
 c.save();c.translate(x,y);
 for(const ring of orbits){
  const lit=choice<0?-1:anchors[choice][1];
  track(c,ring,quality,lit===ring.j,choice>=0&&lit!==ring.j)
 }
 crystal(c,l,yaw,pitch,phase);c.restore();
 const pts=wires(c,l,orbits,choice);
 labels(c,l,choice);
 return {pts,orbits}
}
function movement(c,l,orbits,t,active=-1){
 const {path,spark,dot,glow}=kit(c);
 c.save();c.translate(l.x,l.y);
 for(let j=0;j<3;j++){
  const p=orbits[j],d=j===1?-1:1,u=[.31,4.5,2.73][j]+d*t*[.115,.16,.14][j];
  const k=active<0||j===anchors[active][1]?1:.37;
  const [x,y,z]=p.at(u);
  c.save();c.globalCompositeOperation='lighter';
  for(let m=0;m<25;m++){
   const f=m/25;
   c.globalAlpha=.83*(1-f)**2*k;
   path([p.at(u-d*.017*m),p.at(u-d*.017*(m+1.05))],p.hi,1.8*(1-f)+.35)
  }
  c.globalAlpha=k;
  spark(x,y,4.1+z*1.2,p.med,.76);dot(x,y,1.9+z*.5,'#fff9ed');
  for(let n=0;n<25;n++){
   const h=u+n*2.39996+d*t*.014,px=p.at(h,(n%4-1)*1.5);
   const amp=(1+sin(n*7.72+t*1.7))*.5;
   if(amp>.45){c.globalAlpha=amp**4*.83*k;dot(px[0],px[1],1.23,p.hi)}
  }
  c.restore()
 }
 c.restore()
}

const glyph=(d)=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const styleText=":host{display:block;position:relative;width:100%;color-scheme:dark;isolation:isolate}\n*{box-sizing:border-box}\nsection{--vh:650px;--fs:15px;--gold:#ecc490;position:relative;overflow:hidden;background:#09080d;color:#fdf1e5;font:normal 400 var(--fs)/1.46 \"Segoe UI\",Arial,sans-serif;text-align:left;letter-spacing:normal}\n.space{position:relative;width:100%;height:var(--vh);isolation:isolate}\ncanvas{position:absolute;display:block;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y pinch-zoom;outline-offset:-4px}\n.trail{pointer-events:none}\n.labels{position:absolute;inset:0;pointer-events:none}\n.item{position:absolute;pointer-events:auto;cursor:pointer}\nbutton{appearance:none;border:none;color:inherit;cursor:pointer;background:transparent;font:inherit;padding:0;-webkit-tap-highlight-color:transparent}\n.item button{display:block;width:100%;height:100%;border-radius:4px;transition:background .2s}\n.item button:hover,.item.selected button{background:linear-gradient(120deg,#f5bf8b0e,transparent 85%)}\n.item p{margin:7px 0 0;color:#f0d7c3;line-height:1.45;position:relative;z-index:3;padding:7px 9px;background:#110a11f5;border-left:1px solid #b18159;border-radius:0 6px 6px 0;cursor:auto;text-wrap:pretty}\n.item button>span{display:none}\n.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}\n.tools{display:flex;position:absolute;right:2.35%;top:2.9%;align-items:center;color:#e3bc92;gap:4px}\n.tools button{width:40px;height:40px;display:grid;place-content:center;border-radius:50%;opacity:.86;transition:background .2s}\n.tools button svg{width:19px;height:19px}\n.tools button:hover,.tools button:focus-visible{opacity:1;background:#ffd5b212;color:#ffe4bd}\n:focus-visible{outline:1.5px solid #ffdaa3;outline-offset:2px}\ncanvas:focus-visible{outline-offset:-3px}\n.mobile .labels{position:relative;padding:0 5.6% 20px}\n.mobile .item{width:100%;position:relative;border-top:1px solid #b2866440}\n.mobile .item button{min-height:57px;display:flex;align-items:center;gap:13px;text-align:left;padding:8px 2px;border-radius:0}\n.mobile .item button .glyph{display:grid;place-content:center;flex:none;width:33px;height:33px;border:1px solid #cda17b7a;border-radius:50%;color:var(--gold)}\n.glyph svg{width:18px;height:18px}\n.mobile .item button .name{display:block;flex:1;font-size:clamp(14px,3.8vw,17px);font-weight:600;line-height:1.35}\n.mobile .item button .plus{display:block;position:relative;width:14px;height:14px;color:var(--gold)}\n.plus:before,.plus:after{content:\"\";display:block;position:absolute;width:12px;height:1px;left:1px;top:6px;background:currentColor}\n.plus:after{transform:rotate(90deg)}\n.selected .plus:after{display:none}\n.mobile .item.selected button{color:#ffdaaa;background:none}\n.mobile .item p{margin:0 10px 17px 48px;font-size:15px;border:none;padding:0;background:none}\n.mobile .tools{gap:0;top:4px;right:4px}\n.mobile .tools button{width:34px;height:38px}\n.mobile .tools button svg{width:16px;height:16px}\n@media(max-width:370px){.mobile .tools{top:5px;right:4px;flex-direction:column}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n@media(forced-colors:active){.item button>span.name{display:block;background:Canvas;color:CanvasText}}\n@media print{.tools{display:none}}\n\n.space{margin-inline:auto;max-width:100%;mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent),linear-gradient(transparent,#000 3%,#000 97%,transparent);mask-composite:intersect}\nsection{background:transparent}\n.mobile .space{max-width:390px}\n.mobile .labels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;padding:2px 4px 0}\n.mobile .item:last-child{grid-column:1/-1}\n.mobile .item button{gap:8px;min-height:56px}\n.mobile .item button .name{font-size:13px;line-height:1.35;text-wrap:balance}\n.mobile .item button .glyph{width:29px;height:29px}\n.mobile .item button .plus,.item p{display:none}\n.mobile .preview:not(:empty){margin:3px 3px 5px;border-left:2px solid #e8b887;background:#f5b06c0b;padding:10px;color:#f7e3d3;font-size:14px}\n.bar{display:flex;align-items:center;justify-content:space-between;padding:6px 4px 0;gap:6px}\n.bar span{font-size:12px;color:#dcc6b7}\n.bar .tools{position:static;display:flex;flex-direction:row;gap:3px}\n.bar .tools button{width:44px;height:44px;min-width:44px;opacity:1}\n.bar .tools [aria-pressed=\"true\"]{background:#ffccaa18}\n.mobile .bar{border-top:1px solid #b2866440;padding-inline:0}\n.mobile .bar span{font-size:11px}\n.mobile .bar .tools{gap:0}\n@media(max-width:368px){.mobile .labels{gap:0 8px}.mobile .item button .name{font-size:12px}.mobile .item button{gap:5px}.mobile .item button .glyph{width:26px;height:26px}.mobile .bar span{font-size:10px}}\n@media print{.bar{display:none}}\n";
const ids=['banking','funds','strategy','engineering','legal'];
const english=[['Investment','banking'],['Fund','structuring'],['Strategic','advisory'],['Financial','engineering'],['Legal','architecture']];
const tool=(id,txt,d)=>'<button type="button" data-tool="'+id+'" title="'+txt+'" aria-label="'+txt+'">'+glyph(d)+'</button>';
class RedSailsOrbit extends HTMLElement{
 constructor(){
  super();
  const en=document.documentElement.lang==='en',tr=this.tr=(vi,eng)=>en?eng:vi;
  const list=this.labels=services.map((s,i)=>en?{...s,label:english[i],name:english[i].join(' ')}:s);
  this.stats={renderer:'canvas-3d',active:false,frames:0,paused:false,quality:'high',fps:0};
  const root=this.attachShadow({mode:'open'});
  root.innerHTML='<style>'+styleText+'</style>'+
    '<section lang="'+tr("vi","en")+'" aria-label="'+tr("Năm dịch vụ tư vấn của RedSails","RedSails advisory services")+'">'+
     '<div class="space"><canvas tabindex="0" role="img" aria-label="'+tr('Khách hàng ở tâm. Kéo hoặc dùng phím mũi tên để xoay, cộng trừ để thu phóng, Home để đặt lại.','The client at the centre. Drag or use arrow keys to rotate, plus or minus to zoom, Home to reset.')+'"></canvas><canvas aria-hidden="true" class="trail"></canvas></div>'+
     '<div class="labels">'+list.map((s,i)=>'<div class="item"><button type="button" data-orbit-service="'+ids[i]+'" aria-pressed="false" aria-label="'+s.name+'">'+
     '<span class="glyph">'+glyph(s.icon)+'</span><span class="name">'+s.name+'</span><span class="plus" aria-hidden="true"></span></button></div>').join('')+'</div>'+
     '<div class="preview"></div><div class="bar"><span>'+tr("Kéo để xoay · Chọn dịch vụ","Drag to rotate · Select a service")+'</span><div class="tools">'+tool('pause','Tạm dừng chuyển động','M9 5V19M15 5V19')+tool('top',tr('Nhìn từ trên','Top view'),'M2 12A10 6 0 1 0 22 12A10 6 0 1 0 2 12M12 3V21M7 12H17')+tool('reset',tr('Đặt lại góc nhìn','Reset view'),'M4 10A8 8 0 1 1 6 17M4 4V10H10')+tool('save',tr('Tải ảnh PNG','Save PNG'),'M12 3V15M7 10L12 15L17 10M4 16V20H20V16')+'</div></div>'+
     '<span class="sr" role="status"></span></section>';
 }
 connectedCallback(){
  if(this.dispose)return;
  const root=this.shadowRoot,$=q=>root.querySelector(q),box=$('section'),surface=$('canvas'),fx=$('.trail'),toolbox=$('.tools');
  const ctx=surface.getContext('2d',{alpha:false}),over=fx.getContext('2d'),pause=$('[data-tool=pause]');
  const items=Array.from(root.querySelectorAll('.item')),motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let pitch=0,yaw=0,sel=-1,last=0,time=0,pointer=null,layout,scene,raf=0,dirty=true,live=true,playing=!motion.matches&&!this.hasAttribute('paused');
  const cleanups=[],tr=this.tr,host=this,top=$('[data-tool=top]');
  let topView=false,zoom=1,widthSeen=0,frames=0,epoch=0;
  const setup=l=>{l.title=tr('Khách hàng','Client');l.labels=host.labels;l.topView=topView;l.R*=zoom;return l};
  const summary=()=>{$('.preview').textContent=layout?.mobile&&sel>=0?host.getAttribute('summary')||'':''};
  sel=ids.indexOf(this.getAttribute('selected'));
  if(typeof host.playing==='boolean')playing=host.playing;
  function on(el,name,fn){el.addEventListener(name,fn);cleanups.push(()=>el.removeEventListener(name,fn))}
  function queue(){if(!raf&&live&&!document.hidden)raf=requestAnimationFrame(draw)}
  function update(){dirty=true;queue()}
  function draw(stamp){
    raf=0;
    if(!live||document.hidden||!layout)return;
    if(!dirty&&stamp-last<32){if(playing)queue();return}
    if(playing&&last)time+=clamp(stamp-last,0,80)*.001;
    last=stamp;host.stats.frames++;frames++;if(stamp-epoch>1000){host.stats.fps=Math.round(1000*frames/(stamp-epoch));frames=0;epoch=stamp}
    if(dirty){
      scene=frame(ctx,layout,yaw,pitch,sel,0,pointer?.moved ? .31 : 1);
      dirty=false;
    }
    over.clearRect(0,0,layout.W+1,layout.H+1);
    movement(over,layout,scene.orbits,time,sel);
    if(playing)queue();
  }
  function size(force=false){
    const full=box.clientWidth;if(!full||(!force&&widthSeen===full))return;
    widthSeen=full;layout=setup(sceneLayout(full));
    const width=layout.mobile?min(full,390):full;summary();
    const {W,H,mobile,areas}=layout,h=H*width/W;
    box.classList.toggle('mobile',mobile);
    box.style.setProperty('--vh',h+'px');
    box.style.setProperty('--fs',clamp(width*.0125,13,17)+'px');
    const s=min(2.5,max(1.25,window.devicePixelRatio||1),2650/width);
    [surface,fx].forEach(cv=>{
      cv.width=Math.round(width*s);cv.height=Math.round(h*s);
      cv.getContext('2d').setTransform(cv.width/W,0,0,cv.height/H,0,0);
    });
    items.forEach((el,i)=>{
      const a=areas[i];el.querySelector('button').setAttribute('aria-pressed',String(sel===i));el.classList.toggle('selected',sel===i);
      if(mobile)el.removeAttribute('style');
      else el.style.cssText='left:'+a.x/W*100+'%;top:'+a.y/H*100+'%;width:'+a.w/W*100+'%;height:'+a.h/H*100+'%;';
    });
    update();
  }
  function pick(id){
    sel=id;items.forEach((el,i)=>{
      el.classList.toggle('selected',sel===i);
      el.querySelector('button').setAttribute('aria-pressed',String(i===sel));
    });
    $('.sr').textContent=sel<0?tr('Hiển thị năm dịch vụ','All services'):host.labels[sel].name;
    host.dispatchEvent(new CustomEvent('redsails:orbit-select',{bubbles:true,composed:true,detail:{id:ids[sel]||null}}));summary();
    update();
  }
  function toggle(i){pick(sel===i?-1:i)}
  items.forEach((el,i)=>on(el.querySelector('button'),'click',()=>toggle(i)));
  function coord(e){const r=surface.getBoundingClientRect();return [(e.clientX-r.left)*layout.W/r.width,(e.clientY-r.top)*layout.H/r.height]}
  function hit(x,y){
    if(!scene)return -1;
    const rad=max(24,21*layout.W/surface.clientWidth);
    return scene.pts.findIndex(([u,v])=>hypot(u-x,v-y)<rad)
  }
  on(surface,'pointerdown',e=>{
    if(!layout||pointer||!e.isPrimary||e.button!==0)return;
    const [x,y]=coord(e);pointer={id:e.pointerId,x,y,yaw,pitch,cx:e.clientX,cy:e.clientY,moved:false};
    surface.setPointerCapture(e.pointerId)
  });
  function turn(y,p){yaw=clamp(y,-.345,.345);pitch=clamp(p,-.114,.114);update()}
  on(surface,'pointermove',e=>{
    if(!layout)return;
    const [x,y]=coord(e);
    if(!pointer){surface.style.cursor=hit(x,y)>=0?'pointer':'grab';return}
    if(pointer.id!==e.pointerId)return;
    if(!pointer.moved&&hypot(e.clientX-pointer.cx,e.clientY-pointer.cy)<(e.pointerType==='touch'?9:4))return;
    pointer.moved=true;surface.style.cursor='grabbing';
    turn(pointer.yaw+(x-pointer.x)*.0022,pointer.pitch+(y-pointer.y)*.00135);
  });
  function release(e){
    if(pointer?.id!==e.pointerId)return;
    if(e.type==='pointerup'&&!pointer.moved){
      const id=hit(...coord(e));if(id>=0){toggle(id);if(layout.mobile&&sel>=0)items[id].scrollIntoView({block:'nearest',behavior:motion.matches?'instant':'smooth'})}else pick(-1)
    }
    pointer=null;surface.style.cursor='grab';update();
  }
  for(const name of ['pointercancel','pointerup','lostpointercapture'])on(surface,name,release);
  function zenith(value){topView=value;zoom=1;turn(0,0);top.setAttribute('aria-pressed',String(value));top.title=value?tr('Góc nhìn chính','Front view'):tr('Nhìn từ trên','Top view');top.setAttribute('aria-label',top.title);size(true)}
  on(top,'click',()=>zenith(!topView));
  function reset(){zenith(false);time=0;pick(-1)}
  function play(b){
    playing=b;last=0;const label=playing?tr('Dừng chuyển động','Pause motion'):tr('Chạy quỹ đạo','Play orbits');
    host.playing=b;host.stats.paused=!b;pause.setAttribute('aria-pressed',String(!b));
    pause.innerHTML=glyph(playing?'M9 5V19M15 5V19':'M7 5L18 12L7 19Z');
    pause.title=label;pause.setAttribute('aria-label',label);update()
  }
  on(motion,'change',()=>play(!motion.matches));
  on(pause,'click',()=>play(!playing));on($('[data-tool=reset]'),'click',reset);
  on(surface,'keydown',e=>{
    const arrows={ArrowUp:[0,-.025],ArrowDown:[0,.025],ArrowLeft:[-.065,0],ArrowRight:[.065,0]};
    if(['+','=','-'].includes(e.key)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();zoom=clamp(zoom+(e.key==='-'?-.04:.04),.86,1.04);size(true)}
    if(Object.hasOwn(arrows,e.key)){e.preventDefault();let [a,b]=arrows[e.key];turn(yaw+a,pitch+b)}
    if(e.key==='Home'){e.preventDefault();reset()}
    if(e.key===' '){e.preventDefault();play(!playing)}
    if(/^[1-5]$/.test(e.key)){toggle(Number(e.key)-1)}
  });
  on(box,'keydown',e=>{if(e.key==='Escape')pick(-1)});
  function saveImage(){
    const state=layout.mobile?setup(sceneLayout(800)):layout;
    const out=document.createElement('canvas');
    out.width=2640;out.height=Math.round(2640*state.H/state.W);
    const g=out.getContext('2d');g.scale(out.width/state.W,out.height/state.H);
    const snap=frame(g,state,yaw,pitch,sel);
    movement(g,state,snap.orbits,time,sel);
    out.toBlob(blob=>{
      if(!blob){$('.sr').textContent=tr('Không tạo được ảnh.','Could not export image.');return}
      const a=document.createElement('a'),url=URL.createObjectURL(blob);
      a.download='RedSails_Orbit.png';a.href=url;root.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
    },'image/png')
  }
  on($('[data-tool=save]'),'click',saveImage);
  on(document,'visibilitychange',()=>{last=0;if(!document.hidden)queue()});
  // WebKit can deliver another observer entry as the canvas changes height.
  // Only recompute on a width change, outside the resize delivery cycle.
  let resizeFrame=0;
  const ro=new ResizeObserver(()=>{
    if(resizeFrame||box.clientWidth===widthSeen)return;
    resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;size()});
  });
  ro.observe(box);play(playing);size();on(document,'redsails:orbit-restored',update);
  const io=new IntersectionObserver(([entry])=>{live=entry.isIntersecting;host.stats.active=live;document.body.classList.toggle('capital-orbit-visible',live);document.dispatchEvent(new Event('redsails:scene-restored'));if(live){last=0;queue()}});
  io.observe(this);
  this.dispose=()=>{live=false;host.stats.active=false;document.body.classList.remove('capital-orbit-visible');ro.disconnect();io.disconnect();if(resizeFrame)cancelAnimationFrame(resizeFrame);cancelAnimationFrame(raf);cleanups.forEach(off=>off())}
 }
 disconnectedCallback(){this.dispose?.();this.dispose=null}
}
if(!customElements.get('redsails-orbit'))customElements.define('redsails-orbit',RedSailsOrbit);

})();

// RedSails homepage: retain the existing service actions and rerender hooks.
(()=>{'use strict';
const w=(vi,en)=>document.documentElement.lang==='en'?en:vi,esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const services=[
{id:'banking',vi:'Giao dịch & huy động vốn',en:'Investment banking',descVi:'Làm rõ cấu trúc giao dịch, điều kiện đầu tư và bộ hồ sơ để phối hợp với bên cấp vốn.',descEn:'Clarify the transaction structure, investment conditions and documents for coordination with capital providers.',section:'finance',template:'ma',module:'matching',cap:'ma',lane:0,icon:'M4 9h16M5 9V7l7-4 7 4v2M6 10v8m4-8v8m4-8v8m4-8v8M4 20h16'},
{id:'funds',vi:'Cấu trúc quỹ & đầu tư',en:'Fund structuring',descVi:'Kết nối pháp nhân, quyền kiểm soát, cơ chế đầu tư và phương án phân bổ vốn trong cùng một cấu trúc.',descEn:'Connect entities, control rights, investment arrangements and capital allocation in one structure.',section:'finance',template:'restructure',module:'cap',cap:'restructure',lane:1,icon:'M3 8l9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5'},
{id:'strategy',vi:'Tư vấn chiến lược',en:'Strategic advisory',descVi:'Xác định nhiệm vụ, quyền quyết định và các mốc triển khai cho chủ sở hữu, thế hệ kế cận và đội điều hành.',descEn:'Define the mandate, decision rights and execution milestones for owners, successors and leadership teams.',section:'mandate',template:'corp',module:'crm',cap:null,lane:2,icon:'M7 21h11M8 17l1-4-2-2 4-7 3 1 3 5-3 3 2 4v4M11 6l3 1M8 17h8'},
{id:'legal',vi:'Kiến trúc pháp lý',en:'Legal architecture',descVi:'Tổ chức thẩm quyền, hồ sơ pháp nhân và căn cứ để mỗi bước thực hiện có người chịu trách nhiệm rõ ràng.',descEn:'Organise authority, entity records and supporting evidence so each execution step has clear accountability.',section:'legal',template:'ma',module:'diligence',cap:'ma',lane:3,icon:'M12 3v18M4 7h16M7 7l-4 8h8L7 7Zm10 0-4 8h8l-4-8ZM7 21h10'},
{id:'engineering',vi:'Thiết kế phương án tài chính',en:'Financial engineering',descVi:'So sánh nguồn lực, nhu cầu vốn và tác động pha loãng để ra quyết định trên các giả định được ghi nhận.',descEn:'Compare resources, capital needs and dilution effects using explicit, recorded assumptions.',section:'finance',template:'restructure',module:'cap',cap:'restructure',lane:0,icon:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2-5h4l1 3 3 1 3 3v4l-3 1-1 3-3 3h-4l-1-3-3-1-3-3v-4l3-1 1-3 3-3Z'}
];
const host=document.createElement('section');host.className='capital-orbit';host.id='redsails-capital-orbit';host.setAttribute('aria-labelledby','orbit-title');
host.dataset.design='client';host.innerHTML="<style>.capital-orbit[data-design=\"client\"]{background:radial-gradient(ellipse at 82% 50%,#35122173,transparent 60%),#0b080e}.capital-orbit[data-design=\"client\"]:before{opacity:.065}.capital-orbit[data-design=\"client\"] .orbit-visual{min-width:0}.capital-orbit[data-design=\"client\"] .orbit-layout{min-height:0}.capital-orbit[data-design=\"client\"] .orbit-shell{padding-top:14px}.capital-orbit[data-design=\"client\"] .orbit-copy{padding-top:24px}.capital-orbit[data-design=\"client\"] .orbit-detail-actions button{min-height:44px}@media(min-width:851px) and (max-width:1100px){.capital-orbit[data-design=\"client\"] .orbit-layout{grid-template-columns:minmax(0,1.7fr) minmax(308px,1fr);gap:22px}}@media(min-width:851px) and (max-width:985px){.capital-orbit[data-design=\"client\"] .orbit-shell{width:calc(100% - 50px)}}@media(max-width:850px){.capital-orbit[data-design=\"client\"] .orbit-visual{max-width:725px}.capital-orbit[data-design=\"client\"] .orbit-copy{padding-top:30px}}</style><div class=\"orbit-shell\"><div class=\"orbit-layout\"><div class=\"orbit-visual\"></div><div class=\"orbit-copy\"></div></div><div class=\"orbit-footer\"></div></div>";
const state={selected:null},media=matchMedia('(prefers-reduced-motion: reduce)');let lang='',orbit;
const selected=()=>services.find(s=>s.id===state.selected);
function updateCopy(){const s=selected();host.querySelector('.orbit-copy').innerHTML=`<p class="orbit-eyebrow">CAPITAL ORBIT / REDSAILS</p><h1 id="orbit-title">${w('Biến bài toán thành nhiệm vụ qua <em>cấu trúc pháp lý và tài chính.</em>','Turn issues into mandates through <em>legal and financial structuring.</em>')}</h1><p class="orbit-intro">${w('Kết nối giao dịch, đầu tư, quản trị và nguồn lực — cùng hướng vào mục tiêu của bạn.','Connect transactions, investment, governance and resources — organised around your objectives.')}</p><div class="orbit-actions"><button class="orbit-primary" type="button" data-orbit-brief>${w('Phác thảo nhu cầu','Try a brief')} <span aria-hidden="true">↗</span></button><a href="assets/RedSails_Profile_Updated.docx" download>${w('Hồ sơ năng lực','Firm profile')} <small>EN · DOCX ↓</small></a></div><div class="orbit-selection" aria-live="polite"><p class="orbit-selection-index">${s?String(services.indexOf(s)+1).padStart(2,'0')+' / '+w('NHÁNH DỊCH VỤ','SERVICE PERSPECTIVE'):w('MỘT MỤC TIÊU · NĂM GÓC NHÌN','ONE OBJECTIVE · FIVE PERSPECTIVES')}</p><h2>${s?esc(w(s.vi,s.en)):w('Chọn một quỹ đạo để khám phá.','Choose an orbit to explore.')}</h2><p>${s?esc(w(s.descVi,s.descEn)):w('Mỗi nhánh kết nối với một phạm vi công việc và công cụ cụ thể.','Each perspective connects to a defined scope of work and a practical tool.')}</p>${s?`<div class="orbit-detail-actions"><button type="button" data-orbit-tools>${w('Mở công cụ nhánh này','Open this workstream’s tools')} <span aria-hidden="true">↗</span></button><button type="button" data-orbit-scope>${w('Xem phạm vi','See scope')} →</button></div>`:`<a class="orbit-governance" href="governance-3d.html?lang=${document.documentElement.lang==='en'?'en':'vi'}">${w('Khám phá cấu trúc quản trị CEO/HĐQT','Explore CEO/Board governance')} ↗</a>`}</div>`;
 host.querySelector('.orbit-footer').innerHTML=`<p>${w('Thực thi pháp lý · Cấu trúc tài chính · Truyền thông chiến lược.','Legal execution · Financial structuring · Strategic communications.')}</p><small>${w('Phạm vi, vai trò và trách nhiệm được thống nhất trong hợp đồng.','Scope, roles and responsibilities are agreed in the engagement.')}</small>`;
 host.dataset.selected=state.selected||'overview';
 if(orbit){orbit.setAttribute('summary',s?w(s.descVi,s.descEn):'');orbit.setAttribute('selected',state.selected||'')}
}
host.addEventListener('redsails:orbit-select',e=>{const id=e.detail?.id;if(id!==null&&!services.some(s=>s.id===id))return;state.selected=id;updateCopy()});
host.addEventListener('click',e=>{if(e.target.closest('[data-orbit-brief]')){document.dispatchEvent(new CustomEvent('redsails:brief-open',{detail:{service:selected()?.template||'ma'}}));return}if(e.target.closest('[data-orbit-tools]')){const s=selected();if(!s)return;document.dispatchEvent(new CustomEvent('redsails:atlas-tool',{detail:{section:s.section,template:s.template}}));document.querySelector('[data-osp-open]')?.click();document.querySelector('[data-osp-module="'+s.module+'"]')?.click();document.getElementById('redsails-open-platform')?.scrollIntoView({block:'start',behavior:media.matches?'instant':'smooth'});return}if(e.target.closest('[data-orbit-scope]')){const s=selected();if(s?.cap)document.querySelector('[data-cap="'+s.cap+'"]')?.click();document.getElementById(s?.cap?'capabilities':'governance')?.scrollIntoView({block:'start',behavior:media.matches?'instant':'smooth'});return}});
function sync(){
 const target=document.getElementById('top');if(!target)return;
 const language=document.documentElement.lang||'vi';
 if(!orbit||lang!==language){
  lang=language;const wasPlaying=orbit?.playing;orbit=document.createElement('redsails-orbit');if(typeof wasPlaying==='boolean')orbit.playing=wasPlaying;
  updateCopy();host.querySelector('.orbit-visual').replaceChildren(orbit);window.__redsailsCapitalOrbitStats=orbit.stats;
 }
 if(host.parentElement!==target)target.append(host);
}
document.addEventListener('redsails:render',sync);sync();
})();
