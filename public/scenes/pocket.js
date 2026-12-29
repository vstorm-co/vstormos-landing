(function(){
const A=window.AOS;
window.SCENES.pocket={still:3.4,make(){
let tx=0,ty=0,u=0,ok=0;this.poke=p=>{if(Math.hypot(p.x-958,p.y-330)<130&&u>2){ok=1.8;return}u=.35};const OUT=[[-226,-30,1,118,150],[206,56,2,126,170],[-236,164,3,104,110],[158,-236,4,88,150],[-116,-226,0,96,190]];
return(c,{t,dt,p})=>{A.dots(c,1280,760,"rgba(12,127,92,.13)");u+=dt;ok=Math.max(0,ok-dt);const gx=p.on?(p.x-640)/640:Math.sin(t*.8)*.55,gy=p.on?(p.y-440)/380:Math.sin(t*.55)*.4;tx+=(gx-tx)*Math.min(1,dt*5);ty+=(gy-ty)*Math.min(1,dt*5);
 const X=640,Y=494,w=262,h=520,sx=1-Math.abs(tx)*.09,sk=tx*.1,sky=ty*.03+tx*.05,shake=u<.35?Math.sin(u*60)*8:0;const lay=z=>{c.translate(X+shake+tx*z*.42,Y+ty*z*.34)};const M=()=>c.transform(sx,sky,-sk*.6,1-Math.abs(ty)*.03,0,0);
 c.fillStyle="rgba(8,80,58,.16)";c.beginPath();c.ellipse(X-tx*46,Y+h/2+4,190,20,0,0,7);c.fill();
 for(let i=14;i>=0;i--){c.save();lay(-i*3.4);M();c.fillStyle=i?i>12?"#8d95a8":"#5b6274":"#101216";A.rr(c,-w/2,-h/2,w,h,48);c.fill();c.restore()}
 c.save();lay(0);M();c.beginPath();c.roundRect(-w/2+10,-h/2+10,w-20,h-20,39);c.clip();const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,"#8fb2ff");g.addColorStop(.55,"#d9c8ff");g.addColorStop(1,"#ffc6dd");c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);c.fillStyle="#101216";A.rr(c,-40,-h/2+22,80,24,12);c.fill();A.text(c,"9:41",0,-h/2+104,68,{a:"center",c:"#fff",ls:-3});A.text(c,"5 agents at work",0,-h/2+152,16,{a:"center",c:"#fff",w:500});
 /* glowing hatch the agents come out of */const op=A.smooth((u-.35)/.3)*(1-A.smooth((u-1.7)/.5));c.fillStyle="rgba(16,18,40,"+.32*op+")";c.beginPath();c.ellipse(0,60,96*op,96*op,0,0,7);c.fill();c.fillStyle="rgba(255,255,255,.35)";A.rr(c,-52,h/2-26,104,5,3);c.fill();c.restore();
 const J=OUT.map((o,i)=>{const q=A.clamp((u-.55-i*.17)/.75),e=A.outBack(q);const bob=q>=1?Math.sin(t*1.8+i*1.3)*9:0;return{o,i,q,x:o[0]*e,y:A.lerp(60,o[1],e)-Math.sin(q*3.14)*70+bob,z:o[4]*A.clamp(e),s:o[3]*(.25+.75*A.clamp(e,0,1.2))}}).sort((a,b)=>a.z-b.z);
 for(const j of J){if(j.q<=0)continue;c.save();lay(0);c.fillStyle="rgba(8,30,60,"+.13*A.clamp(j.q*2)+")";c.beginPath();c.ellipse(j.x*.8,j.y+j.s*.72,j.s*.4,j.s*.1,0,0,7);c.fill();c.restore();c.save();lay(j.z);A.agent(c,j.o[2],j.x,j.y,j.s,{t,seed:j.i,rot:(1-j.q)*(j.i%2?5:-5),lx:p.on?(p.x-X-j.x)/260:tx*1.4,ly:p.on?(p.y-Y-j.y)/260:ty});c.restore()}
 const note=(x,y,z,d,head,sub,k,btn)=>{const e=A.outBack((u-d)/.5);if(e<.02)return;c.save();lay(z);c.translate(x-X,y-Y+Math.sin(t*1.3+d)*5);c.scale(e,e);A.card(c,-154,-52,308,btn?136:104,28,"#fff",.2);A.agent(c,k,-112,0,50,{t});A.text(c,head,-74,-13,20);A.text(c,sub,-74,15,17,{w:400,c:"#3a3e48"});if(btn){const y1=ok>0;A.card(c,-74,34,y1?122:112,38,19,y1?"#5fe0b4":"#101216",0);A.text(c,y1?"Approved":"Approve",-74+(y1?61:56),54,16,{a:"center",c:y1?"#101216":"#fff"})}c.restore()};
 if(this.narrow){note(640,470,60,1.7,"Refund order 214?","Support needs your yes",1,1);note(640,620,60,2,"Report is ready","Four pages, two charts",0)}else{note(1020,316,130,1.7,"Refund order 214?","Support needs your yes",1,1);note(250,290,150,2,"Report is ready","Four pages, two charts",0);note(1050,690,170,2.3,"Deploy finished","No errors since 9:12",2)}}

}};
})();
