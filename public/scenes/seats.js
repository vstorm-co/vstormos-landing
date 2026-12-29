(function(){
const A=window.AOS;
window.SCENES.seats={still:7,make(){
const L=330,R=950,F=690,TOP=250,MAX=12,H=1/240,TINT=["#4f3fd9","#c2337a","#0c7f5c","#b4500f"],IN="MTILASRKNEBO";
let B=[],Q=[],people=0,now=0,acc=0,wait=.3,up=true,id=0,back=null;
const tell=()=>{if(this.onPeople)this.onPeople(people)};
/* One person drops in, then their three agents, one after another. */
const join=x=>{people++;const w=people,at=Math.max(now,Q.length?Q[Q.length-1].at+.05:0);for(let i=0;i<4;i++){const o=id++;Q.push({at:at+i*.13,w,b:{x:A.clamp(x+(i?(A.rnd(o)-.5)*260:0),L+60,R-60),y:110-(i?0:20),vx:(A.rnd(o+9)-.5)*60,vy:160,full:i?27+A.rnd(o*3)*10:44,r:0,p:i?0:w,k:Math.floor(A.rnd(o*7)*5),o,w,s:1,q:0,qv:0,tilt:0,lx:0,ly:0}})}};
const leave=()=>{if(!people)return;Q=Q.filter(q=>q.w!==people);for(const b of B)if(b.w===people)b.out=true;people--};
this.set=n=>{n=Math.min(MAX,n);while(people<n)join(L+90+A.rnd(people*5+1)*440);while(people>n)leave()};
this.poke=p=>{this.auto=false;if(people<MAX){join(A.clamp(p.x,L+70,R-70));tell()}else for(const b of B){b.vy=-520-A.rnd(b.o)*260;b.vx+=(A.rnd(b.o+3)-.5)*260}};
const step=p=>{for(const b of B){b.px=b.x;b.py=b.y;b.vy=Math.min(820,b.vy+1250*H);b.vx*=1-.9*H;if(p.on){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1,z=b.r+52;if(d<z){const k=(1-d/z)*4200*H;b.vx+=dx/d*k;b.vy+=dy/d*k}}b.x+=b.vx*H;b.y+=b.vy*H}
 for(let n=0;n<3;n++){for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,z=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=z*z||!d2)continue;const d=Math.sqrt(d2),x=dx/d,y=dy/d,ma=a.r*a.r,mb=b.r*b.r,ka=mb/(ma+mb),kb=1-ka,over=Math.max(0,z-d-.4)*.35;a.x-=x*over*ka;a.y-=y*over*ka;b.x+=x*over*kb;b.y+=y*over*kb;
   const v=(b.vx-a.vx)*x+(b.vy-a.vy)*y;if(v<0){const e=v<-260?1.22:1;a.vx+=x*v*e*ka;a.vy+=y*v*e*ka;b.vx-=x*v*e*kb;b.vy-=y*v*e*kb;if(v<-160){a.qv+=-v*.0032;b.qv+=-v*.0032}}
   const s=((b.vx-a.vx)*-y+(b.vy-a.vy)*x)*.012;a.vx-=y*s*ka;a.vy+=x*s*ka;b.vx+=y*s*kb;b.vy-=x*s*kb}
  for(const b of B){const l=L+b.r+8,r=R-b.r-8,f=F-b.r-6;if(b.x<l){b.x=l;if(b.vx<0)b.vx*=-.2}else if(b.x>r){b.x=r;if(b.vx>0)b.vx*=-.2}if(b.y>f){b.y=f;if(b.vy>0){if(b.vy>160)b.qv+=b.vy*.0032;b.vy*=b.vy>260?-.22:0}b.vx*=.996}}}};
/* The box and its dots never change, so they are painted once. */
const backdrop=()=>{const g=document.createElement("canvas");g.width=2240;g.height=1330;const c=g.getContext("2d");c.scale(1.75,1.75);A.dots(c,1280,760,"rgba(150,95,0,.16)");c.fillStyle="rgba(255,255,255,.62)";c.shadowColor="rgba(150,95,0,.2)";c.shadowBlur=88;c.shadowOffsetY=42;c.beginPath();c.roundRect(L,TOP,R-L,F-TOP,[14,14,48,48]);c.fill();return g};
return(c,{t,dt,p})=>{now+=dt;
 if(this.auto!==false&&!p.on){wait-=dt;if(wait<0){if(up){if(people<8){join(L+90+A.rnd(people*5+1)*440);tell();wait=1.25}else{up=false;wait=2.4}}else if(people>2){leave();tell();wait=.5}else{up=true;wait=1}}}
 while(Q.length&&Q[0].at<=now){const b=Q.shift().b;b.r=b.full;b.px=b.x;b.py=b.y;B.push(b)}
 for(const b of B)if(b.out){b.s=Math.max(0,b.s-dt*2.6);b.r=b.full*A.smooth(b.s)}B=B.filter(b=>b.s>0);
 acc=Math.min(acc+dt,.05);while(acc>=H){step(p);acc-=H}const f=acc/H,ease=k=>1-Math.exp(-dt*k);
 back||=backdrop();c.drawImage(back,0,0,1280,760);
 for(const b of B){const x=A.lerp(b.px,b.x,f),y=A.lerp(b.py,b.y,f);b.qv+=(-b.q*420-b.qv*19)*dt;b.q=A.clamp(b.q+b.qv*dt,-.16,.16);b.tilt+=(A.clamp(b.vx/320,-.4,.4)-b.tilt)*ease(7);
  const calm=Math.hypot(b.vx,b.vy)<60;b.lx+=((p.on?(p.x-x)/200:calm?Math.sin(t*.7+b.o)*.5:b.vx/260)-b.lx)*ease(6);b.ly+=((p.on?(p.y-y)/200:calm?0:b.vy/600)-b.ly)*ease(6);
  if(b.p){c.save();c.translate(x,y+b.q*b.r);c.rotate(b.tilt);c.scale(1+b.q,1-b.q);c.fillStyle="#fff";c.beginPath();c.arc(0,0,b.r,0,7);c.fill();c.fillStyle=TINT[b.p%4];c.beginPath();c.arc(0,0,b.r*.886,0,7);c.fill();A.text(c,IN[(b.p-1)%12],0,2,Math.max(1,b.r*.86),{a:"center",c:"#fff"});c.restore()}
  else A.agent(c,b.k,x,y+b.q*b.r,b.r*2.02,{t,seed:b.o,rot:b.tilt,sx:1+b.q,sy:1-b.q,lx:b.lx,ly:b.ly})}
 c.strokeStyle="#fff";c.lineWidth=12;c.lineJoin=c.lineCap="round";c.beginPath();c.moveTo(L,TOP);c.lineTo(L,F-42);c.quadraticCurveTo(L,F,L+42,F);c.lineTo(R-42,F);c.quadraticCurveTo(R,F,R,F-42);c.lineTo(R,TOP);c.stroke()}

}};
})();
