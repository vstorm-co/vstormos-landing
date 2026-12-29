(function(){
const A=window.AOS;
window.SCENES.eye={still:2.2,make(){
const ease=t=>t*t*t*(t*(t*6-15)+10);let pr=null,lk=0;
const W=[{bg:"#bbd1ff",k:0,h:"Look closer.",s:"Scroll into the eye."},{bg:"#171c42",k:3,h:"You log off. They don’t.",s:"Night shift, same team."},{bg:"#ffa767",k:4,h:"Meet your next colleague.",s:"One sentence is enough."}];
/* The scroll is shared out: a rest in every world, a dive between them. */
const D=W.length-1,REST=.06,GAP=.09,DIVE=(1-REST*2-GAP*(D-1))/D;
const E=[640+430*(14.9/68),505-430*(5.6/68)];
return(c,{t,dt,p,still})=>{const sp=this.progress??A.clamp((t%14)/11);pr=pr==null||still||Math.abs(sp-pr)>.5?sp:pr+(sp-pr)*(1-Math.exp(-dt*10));
 let n=0,f=0;for(let i=0;i<D;i++){const at=REST+i*(DIVE+GAP);if(pr>=at){n=i;f=A.clamp((pr-at)/DIVE)}}if(f>.9995){n++;f=0}const z=ease(f),a=W[n],b=W[n+1],dark=q=>q.bg==="#171c42";
 const world=(w,al)=>{c.fillStyle=w.bg;c.fillRect(-2000,-2000,5280,4760);const ink=dark(w)?"#fff":"#101216";if(dark(w)){for(let i=0;i<80;i++){c.globalAlpha=al*(.4+.6*Math.abs(Math.sin(t*1.3+i)));c.fillStyle="#fff";c.beginPath();c.arc(A.rnd(i)*1280,A.rnd(i+44)*760,1+A.rnd(i*3)*2,0,7);c.fill()}}else{c.globalAlpha=al*.35;c.fillStyle="#fff";for(let i=0;i<9;i++){const x=(A.rnd(i)*1500+t*18)%1500-110,y=130+A.rnd(i+7)*520;A.rr(c,x,y,120+A.rnd(i*3)*90,44,22);c.fill()}}c.globalAlpha=al;A.text(c,w.h,640,132,74,{a:"center",c:ink,ls:-3.6});A.text(c,w.s,640,200,24,{a:"center",c:ink,w:400,ls:-.2});c.globalAlpha=1;
  c.fillStyle="rgba(12,14,20,.14)";c.beginPath();c.ellipse(640,724,190,18,0,0,7);c.fill()};
 const s=Math.pow(46,z),lx=0;c.save();c.translate(640,380);const cx=A.lerp(640,E[0],A.smooth(Math.min(1,f*1.7))),cy=A.lerp(380,E[1],A.smooth(Math.min(1,f*1.7)));c.scale(s,s);c.translate(-cx,-cy);world(a,1-A.clamp(z*3));const br=Math.sin(t*2)*.012*(1-A.clamp(f*6));lk+=((p.on?A.clamp((p.x-640)/500,-1,1):0)-lk)*(1-Math.exp(-dt*8));const look=lk*(1-A.clamp(f*14));A.agent(c,a.k,640,a.k===4?531:505,a.k===4?375:430,{t,blink:f>0?1:null,sx:1+br,sy:1-br,lx:look,bare:0});
 /* next world, seen through the pupil */const k=430/68,ew=7.4*k,eh=19*k;if(f>0){c.save();A.rr(c,E[0]-ew/2,E[1]-eh/2,ew,eh,3.6*k);c.clip();const open=A.smooth(f*4);c.globalAlpha=open;c.translate(E[0],E[1]);const inv=1/46;c.scale(inv*A.lerp(3.2,1,z),inv*A.lerp(3.2,1,z));c.translate(-640,-380);c.fillStyle=b.bg;world(b,A.clamp(z*2.2-1));A.agent(c,b.k,640,b.k===4?531:505,b.k===4?375:430,{t,blink:1});c.restore()}c.restore()}

}};
})();
