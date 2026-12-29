(function(){
const A=window.AOS;
window.SCENES.orbit={still:4.4,make(){
const names=Object.keys(A.LOGOS).filter(n=>!["claude","openai","gemini"].includes(n)),CX=640,CY=462;
const asks={notion:"The renewal is due 14 March.",slack:"Three handover notes need you.",hubspot:"Three deals need a follow-up.",github:"Nine changes since the last release.",shopify:"Four orders wait for shipping.",stripe:"Two payments failed. Retry?",zendesk:"Six tickets are still open.",linear:"Two blockers this sprint.",gsheets:"Saturday was the best day.",figma:"The new cover is ready."};
const O=names.map((n,i)=>{const ring=i%3;return{n,ring,a:Math.floor(i/3)/Math.ceil((names.length-ring)/3)*6.283+ring*.7,r:[250,370,500][ring],sp:[.42,-.3,.22][ring],inc:[.34,.3,.36][ring],sz:[62,70,78][ring],x:0,y:0,z:0,s:1,h:0}});let grab=null,gt=0,wait=1.6,q=0,gulp=0,say=null,sayT=0,tx=0,ty=0;
const keys=names.filter(n=>asks[n]);const take=o=>{grab=o;gt=0;o.sx=o.x;o.sy=o.y;o.ss=o.s};this.poke=p=>{if(grab)return;let b=null,d=70;for(const o of O){const e=Math.hypot(o.x-p.x,o.y-p.y);if(e<d){d=e;b=o}}if(b)take(b)};
return(c,{t,dt,p})=>{tx+=((p.on?(p.x-640)/640:Math.sin(t*.4)*.35)-tx)*Math.min(1,dt*3);ty+=((p.on?(p.y-430)/380:Math.sin(t*.3)*.3)-ty)*Math.min(1,dt*3);
 for(let i=0;i<3;i++){const r=[250,370,500][i];c.save();c.translate(CX,CY);c.rotate((i-1)*.1+tx*.12);c.strokeStyle=["#bbd1ff","#d9c8ff","#ffd0e2"][i];c.lineWidth=2.5;c.setLineDash([2,12]);c.lineCap="round";c.lineDashOffset=-t*20*(i%2?-1:1);c.beginPath();c.ellipse(0,0,r,r*Math.max(.12,[.34,.3,.36][i]+ty*.16),0,0,7);c.stroke();c.restore()}
 let hov=null;for(const o of O){o.a+=o.sp*dt*(o.h>.5?.15:1);const tl=Math.max(.12,o.inc+ty*.16),x=Math.cos(o.a)*o.r,y=Math.sin(o.a)*o.r*tl,ro=(o.ring-1)*.1+tx*.12;o.z=Math.sin(o.a);const nx=CX+x*Math.cos(ro)-y*Math.sin(ro),ny=CY+x*Math.sin(ro)+y*Math.cos(ro);
  if(o===grab){}else if(o.back>0){o.back=Math.max(0,o.back-dt*1.4);const k=A.smooth(1-o.back);o.x=A.lerp(CX,nx,k);o.y=A.lerp(CY,ny,k)-Math.sin(k*3.14)*120;o.s=k*(.72+.36*(o.z*.5+.5))}else{o.x=nx;o.y=ny;o.s=.66+.42*(o.z*.5+.5)}
  const near=p.on&&Math.hypot(o.x-p.x,o.y-p.y)<48;o.h+=((near?1:0)-o.h)*Math.min(1,dt*10)}
 if(!grab){wait-=dt;if(wait<=0){const n=keys[q++%keys.length];const o=O.find(o=>o.n===n);take(o)}}
 if(grab){gt+=dt;const e=A.clamp(gt/.75),z=e*e*(3-2*e),a=z*4.2;const dx=grab.sx-CX,dy=grab.sy-CY;grab.x=CX+(dx*Math.cos(a)-dy*Math.sin(a))*(1-z);grab.y=CY+(dx*Math.sin(a)*.6+dy*Math.cos(a))*(1-z);grab.s=grab.ss*(1-z*.72);grab.z=.3;if(e>=1){gulp=1;say=asks[grab.n]||"Connected. What do you need?";grab.said=1;sayT=0;this.last=grab;grab.back=0;grab.hide=1;grab=null;wait=3.4}}
 if(this.last&&this.last.hide&&sayT>2.4){this.last.hide=0;this.last.back=1}
 gulp=Math.max(0,gulp-dt*1.3);sayT+=dt;
 const all=O.filter(o=>!o.hide).sort((a,b)=>a.z-b.z);const put=o=>{c.save();c.globalAlpha=o.z<-.2?.62+.3*(1+o.z):1;A.tile(c,o.n,o.x,o.y,o.sz*o.s*(1+o.h*.25),{rot:Math.sin(o.a*2+o.ring)*.1+(o===grab?gt*7:0)});c.restore()};all.filter(o=>o.z<0).forEach(put);
 const g=c.createRadialGradient(CX,CY,40,CX,CY,190);g.addColorStop(0,"rgba(79,63,217,.2)");g.addColorStop(1,"rgba(79,63,217,0)");c.fillStyle=g;c.fillRect(CX-200,CY-200,400,400);
 const f=grab||null,w=Math.sin(gulp*9)*gulp*.2;c.fillStyle="rgba(12,14,20,.1)";c.beginPath();c.ellipse(CX,CY+104,72,11,0,0,7);c.fill();A.agent(c,0,CX,CY+Math.sin(t*1.7)*5,178,{t,sx:1+w+gulp*.06,sy:1-w+gulp*.06,lx:f?(f.x-CX)/200:p.on?(p.x-CX)/300:Math.sin(t*.9)*.7,ly:f?(f.y-CY)/160:p.on?(p.y-CY)/200:0,blink:gulp>.8?.15:null});
 all.filter(o=>o.z>=0).forEach(put);
 if(say&&sayT<3.2){const e=A.outBack(sayT/.35)*(1-A.smooth((sayT-2.9)/.3)),wd=A.width(c,say,22)+92;c.save();c.translate(CX,CY-146);c.scale(e,e);A.card(c,-wd/2,-32,wd,64,32,"#101216",.35);c.beginPath();c.fillStyle="#101216";c.moveTo(-12,30);c.lineTo(12,30);c.lineTo(0,46);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(-wd/2+33,0,19,0,7);c.fill();if(this.last)A.logo(c,this.last.n,-wd/2+33,0,21);A.text(c,say,-wd/2+64,1,22,{c:"#fff"});c.restore()}}

}};
})();
