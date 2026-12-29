(function(){
const A=window.AOS;
window.SCENES.headline={still:4.2,make(){
const str="Put an agent on ",SIZE=132,BASE=440;let L=null,agents=[],next=0,lastT=0,cyc=0;
const seats=[0,5,8,11,13];
const layout=c=>{c.font="600 "+SIZE+"px "+A.FONT;c.letterSpacing=-SIZE*.055+"px";const full=c.measureText(str).width,pill=SIZE*1.6;let x0=640-(full+pill)/2;L=[...str].map((ch,i)=>{const a=c.measureText(str.slice(0,i)).width,w=c.measureText(str.slice(0,i+1)).width-a;return{ch,x:x0+a,w,y:0,vy:0,s:1,vs:0,r:0,vr:0}});L.pill={x:x0+full,w:pill,y:0,vy:0,s:1,vs:0,r:0,vr:0};c.letterSpacing="0px"};
const hit=(i,pow)=>{L.forEach((l,j)=>{const d=Math.abs(j-i);if(d===0){l.vs-=9*pow;l.vy+=250*pow}else if(d<5){l.vy-=430*pow/d;l.vr+=(j-i>0?1:-1)*2.6*pow/d}});if(i>9){L.pill.vy-=260*pow;L.pill.vr+=1.2*pow}};
const topOf=ch=>"tdf".includes(ch)?.7:"P".includes(ch)?.715:.53;
this.poke=(p)=>{if(!L)return;let b=0,bd=1e9;L.forEach((l,i)=>{const d=Math.abs(l.x+l.w/2-p.x);if(l.ch!==" "&&d<bd){bd=d;b=i}});agents.push({k:(agents.length*2+1)%5,seat:b,y:-90,vy:0,st:0,x:0,sq:1,vq:0,seed:agents.length})};
return(c,{t,dt,p})=>{if(!L||t<.2)layout(c);
 const C=8.6,n=Math.floor(t/C),u=t%C;if(n!==cyc){cyc=n;next=0;agents.forEach(a=>{a.st=2;a.vy=-620-A.rnd(a.seed+n)*240;a.vx=(A.rnd(a.seed*7+n)-.5)*420})}
 while(next<5&&u>.5+next*.62){agents.push({k:next,seat:seats[next],y:-90,vy:300,st:0,sq:1,vq:0,seed:next+n*9});next++}
 const g=2600;
 for(const l of [...L,L.pill]){l.vy+=(-l.y*260-l.vy*11)*dt;l.y+=l.vy*dt;l.vs+=((1-l.s)*300-l.vs*9)*dt;l.s=A.clamp(l.s+l.vs*dt,.45,1.35);l.vr+=(-l.r*220-l.vr*9)*dt;l.r+=l.vr*dt;if(p.on&&Math.abs(p.y-(BASE-50))<95){const d=l.x+l.w/2-p.x;if(Math.abs(d)<120)l.vy-=(1-Math.abs(d)/120)*1500*dt}}
 for(const a of agents){const l=L[a.seat];const top=()=>BASE+l.y-SIZE*topOf(l.ch)*l.s-38;
  if(a.st===0){a.x=l.x+l.w/2;a.vy+=g*dt;a.y+=a.vy*dt;if(a.y>=top()){a.st=1;a.y=top();a.vq=-13;hit(a.seat,1);a.vy=0}}
  else if(a.st===1){a.x=l.x+l.w/2;a.y=top()}
  else{a.vy+=1700*dt;a.y+=a.vy*dt;a.x+=a.vx*dt;a.rot=(a.rot||0)+a.vx*.012*dt}
  a.vq+=((1-a.sq)*330-a.vq*10)*dt;a.sq=A.clamp(a.sq+a.vq*dt,.5,1.4)}
 agents=agents.filter(a=>a.y<900);
 c.save();for(const l of L){c.save();c.translate(l.x+l.w/2,BASE+l.y);c.rotate(l.r*.09);c.scale(1/Math.sqrt(l.s),l.s);A.text(c,l.ch,0,0,SIZE,{a:"center",b:"alphabetic",ls:0});c.restore()}
 const b=L.pill;c.translate(b.x+b.w/2,BASE+b.y-SIZE*.31);c.rotate(b.r*.05);c.scale(1/b.s,b.s);const live=agents.filter(a=>a.st===1),col=live.length?A.AGENTS[live[live.length-1].k].color:"#bbd1ff";c.fillStyle=col;A.rr(c,-b.w/2,-SIZE*.52,b.w,SIZE*1.02,SIZE*.33);c.fill();
 const lx=p.on?A.clamp((p.x-b.x-60)/300,-1,1)*5:Math.sin(t)*4,ly=p.on?A.clamp((p.y-380)/300,-1,1)*5:0,bl=t%4.1<.12?.12:1;c.fillStyle="#0b0f18";for(const x of [-66,-36]){A.rr(c,x+lx,-23*bl+ly+4,14,46*bl,7);c.fill()}A.text(c,"it",6,45,SIZE,{b:"alphabetic"});c.restore();
 for(const a of agents)A.agent(c,a.k,a.x,a.y+38*(1-a.sq),80,{sx:1/Math.sqrt(a.sq),sy:a.sq,rot:a.rot||0,t,seed:a.seed,lx:p.on?(p.x-a.x)/300:Math.sin(t*.8+a.seed)*.6,ly:p.on?(p.y-a.y)/300:a.st===0?1:.2})}

}};
})();
