(function(){
const A=window.AOS;
window.SCENES.crowd={still:2.5,make(){
const list=[];for(let r=0;r<11;r++){const k=r/10,s=44+k*k*92+k*22,y=262+Math.pow(k,1.35)*462,gap=s*1.16,n=Math.ceil(1360/gap)+1;for(let i=0;i<n;i++)list.push({x:(i-(n-1)/2)*gap+640+(r%2?gap/2:0),y,s,k:Math.floor(A.rnd(r*37+i*5+2)*5),d:r,o:A.rnd(r*11+i),j:0,lx:0,ly:0})}
let waves=[],star=null,st=0,mx=640,my=300,auto=2.2,tries=0;this.poke=(p)=>{let b=null;for(const a of list)if(Math.hypot(a.x-p.x,(a.y-p.y))<a.s*.5)b=a;if(!b)b=list.reduce((m,a)=>Math.hypot(a.x-p.x,a.y-p.y)<Math.hypot(m.x-p.x,m.y-p.y)?a:m);star=b;st=0;waves.push({x:b.x,y:b.y,r:0})};
return(c,{t,dt,p})=>{const gx=p.on?p.x:640+Math.sin(t*.9)*(this.narrow?230:520),gy=p.on?p.y:420+Math.sin(t*1.7)*230;mx+=(gx-mx)*Math.min(1,dt*7);my+=(gy-my)*Math.min(1,dt*7);
 if(!star){auto-=dt;if(auto<0){auto=6.5;const a=list[Math.floor(A.rnd(++tries*3.3)*list.length)];if(a.d>4&&a.d<9&&Math.abs(a.x-640)<(this.narrow?170:440))this.poke({x:a.x,y:a.y});else auto=.001}}
 st+=dt;if(star&&st>3.4)star=null;for(const w of waves)w.r+=dt*760;waves=waves.filter(w=>w.r<1700);
 const S=star?A.smooth(st/.35)*(1-A.smooth((st-3)/.4)):0;
 const drawOne=(a,big)=>{let hop=0;for(const w of waves){const d=Math.hypot(a.x-w.x,(a.y-w.y)*1.7)-w.r;if(d<0&&d>-230)hop=Math.max(hop,Math.sin(-d/230*3.14))}const fx=big?640:mx,fy=big?320:my,dx=(star&&!big?A.lerp(mx,star.x,S):fx)-a.x,dy=(star&&!big?A.lerp(my,star.y,S):fy)-a.y,l=Math.hypot(dx,dy)+40;a.lx=dx/l*1.15;a.ly=dy/l*1.15;const br=Math.sin(t*2.2+a.o*9)*.02;
  A.agent(c,a.k,a.x,a.y-hop*a.s*.55-Math.abs(Math.sin(t*1.6+a.o*20))*a.s*.03,a.s*(big?1+.55*S:1),{t,seed:a.o*9,lx:a.lx,ly:a.ly,sx:1+br-hop*.05,sy:1-br+hop*.08,rot:hop*Math.sin(a.o*50)*.15})};
 let row=-1;for(const a of list){if(a.d!==row){row=a.d;c.fillStyle="rgba(246,247,249,"+(.2-.017*row)+")";c.fillRect(0,170,1280,590)}if(a!==star)drawOne(a)}
 if(star){c.fillStyle="rgba(16,18,22,"+.62*S+")";c.fillRect(0,0,1280,760);c.save();const g=c.createLinearGradient(0,0,0,star.y);g.addColorStop(0,"rgba(255,244,200,"+.55*S+")");g.addColorStop(1,"rgba(255,244,200,"+.12*S+")");c.fillStyle=g;c.beginPath();c.moveTo(star.x-26,0);c.lineTo(star.x+26,0);c.lineTo(star.x+star.s*1.25,star.y+star.s*.6);c.lineTo(star.x-star.s*1.25,star.y+star.s*.6);c.fill();c.fillStyle="rgba(255,244,200,"+.35*S+")";c.beginPath();c.ellipse(star.x,star.y+star.s*.6,star.s*1.25,star.s*.26,0,0,7);c.fill();c.restore();drawOne(star,1);
  const nm=A.AGENTS[star.k].name+". Ready when you are.",w=A.width(c,nm,23)+52,e=A.outBack(st/.4)*(1-A.smooth((st-3)/.3)),x=A.clamp(star.x,w/2+20,1260-w/2),y=star.y-star.s*.98-34;c.save();c.translate(x,y);c.scale(e,e);A.card(c,-w/2,-27,w,54,27,"#fff",.3);A.text(c,nm,0,1,23,{a:"center"});c.restore()}
}

}};
})();
