(function(){
const A=window.AOS;
window.SCENES.balloon={still:4.4,make(){
let TOP=300,sp=0,sh=0,coins=[],nx=0,ph=0,pt=0,x=640,y=610,puff=[],rot=0,LIM=this.limit||50;this.setLimit=v=>{LIM=v;if(ph===1&&v>sp){ph=0;pt=0}else if(sp>v)sp=v};const pay=(px,py,n=1)=>{for(let i=0;i<n;i++)coins.push({x:px+(A.rnd(px+i*7)-.5)*50*(n>1),y:py+(A.rnd(py+i*3)-.5)*40*(n>1),k:0,d:i*.05,v:LIM/10})};this.poke=p=>{if(ph===0)pay(p.x,p.y,2)};
return(c,{t,dt,p})=>{TOP+=(330-(LIM-10)/190*110-TOP)*Math.min(1,dt*6);const GY=690;pt+=dt;c.fillStyle="#c5d8ff";c.fillRect(0,GY,1280,80);for(let i=0;i<6;i++){c.fillStyle="rgba(255,255,255,.6)";A.rr(c,((A.rnd(i)*1500+t*9*(1+i*.3))%1500)-160,310+A.rnd(i+4)*270,120+A.rnd(i*2)*80,40,20);c.fill()}
 if(ph===0){nx-=dt;if(nx<0&&coins.length+sp/(LIM/10)<10){nx=.5;pay(150+A.rnd(Math.floor(t*9))*70,GY-26)}}
 sh+=(sp-sh)*Math.min(1,dt*6);const f=A.clamp(sh/LIM),size=92+f*190,ceil=TOP+size*.49;
 if(ph===0){const gy=A.lerp(GY-46,ceil,A.smooth(f));y+=(gy-y)*Math.min(1,dt*3.4);x+=(640+Math.sin(t*1.1)*46*f-x)*Math.min(1,dt*3);rot=Math.sin(t*1.7)*.05*f;if(sp>=LIM&&f>.985&&pt>1){ph=1;pt=0}}
 let squash=0;if(ph===1){squash=.09+Math.sin(pt*9)*.02*Math.exp(-pt);y+=(ceil-3-y)*Math.min(1,dt*8);if(pt>2.8){ph=2;pt=0}}
 let S=size;if(ph===2){const q=A.clamp(pt/2.2),a=q*17;S=A.lerp(282,92,A.smooth(q));const tx=640+Math.sin(a)*470*(1-q*.55),ty=430+Math.sin(a*1.63+1)*150*(1-q)+q*q*(GY-46-430);const ox=x,oy=y;x+=(tx-x)*Math.min(1,dt*9);y+=(ty-y)*Math.min(1,dt*9);rot=Math.atan2(y-oy,x-ox)+1.57;if(q<.92)puff.push({x:x-Math.sin(rot)*S*.45,y:y+Math.cos(rot)*S*.45,l:.7,r:9+A.rnd(pt*99)*13});if(q>=1){ph=3;pt=0;sp=0;sh=0}}
 if(ph===3){S=92;y+=(GY-46-y)*Math.min(1,dt*9);x+=(640-x)*Math.min(1,dt*3);rot*=.85;if(pt>1){ph=0;pt=0}}
 for(const q of puff){q.l-=dt;c.globalAlpha=A.clamp(q.l*1.3);c.fillStyle="#fff";c.beginPath();c.arc(q.x,q.y,q.r*(1.7-q.l),0,7);c.fill()}c.globalAlpha=1;puff=puff.filter(q=>q.l>0);
 const hit=ph===1?1:0;c.save();c.strokeStyle=hit?"#c2337a":"#4f3fd9";c.lineWidth=5;c.lineCap="round";c.setLineDash([3,14]);c.beginPath();for(let i=0;i<=60;i++){const X=100+i*18,b=hit?Math.exp(-Math.pow((X-x)/150,2))*-9:0;i?c.lineTo(X,TOP+b-6):c.moveTo(X,TOP+b-6)}c.stroke();c.restore();const lt="$"+LIM+" limit",lz=this.narrow?30:20,lw=A.width(c,lt,lz)+40;A.card(c,100,TOP-28,lw,44,22,hit?"#c2337a":"#4f3fd9",.15);A.text(c,lt,100+lw/2,TOP-5,lz,{a:"center",c:"#fff"});
 /* coin pile */for(let r=0;r<4;r++)for(let i=0;i<5-r;i++){c.fillStyle="#e39a00";c.beginPath();c.ellipse(130+i*46+r*23,GY-10-r*17,25,12,0,0,7);c.fill();c.fillStyle="#ffc24b";c.beginPath();c.ellipse(130+i*46+r*23,GY-16-r*17,25,12,0,0,7);c.fill()}
 if(ph<2&&f>.05){c.strokeStyle="#8ea6dd";c.lineWidth=3;c.beginPath();c.moveTo(x,y+S*.47);c.bezierCurveTo(x+Math.sin(t*2)*26,y+S*.47+60,x-Math.sin(t*2)*26,A.lerp(y,GY,.8),640,GY);c.stroke();c.fillStyle="#7088c4";c.beginPath();c.arc(640,GY,7,0,7);c.fill()}
 c.fillStyle="rgba(30,60,140,.13)";c.beginPath();c.ellipse(x,GY+8,S*.42*(1-A.clamp((GY-y)/900)),9,0,0,7);c.fill();const last=coins[0];A.agent(c,3,x,y,S,{t,rot,sx:1+squash,sy:1-squash,lx:ph===2?0:A.clamp(last?(last.x-x)/500:p.on?(p.x-x)/500:0,-.45,.45),ly:ph===1?-.5:last?A.clamp((last.y-y)/500,-.5,.5):0,blink:ph===2?.18:null});
 for(const q of coins){q.d-=dt;if(q.d>0)continue;q.k+=dt*1.25;const e=q.k*q.k*(3-2*q.k),cx=A.lerp(q.x,x,e),cy=A.lerp(q.y,y+S*.1,e)-Math.sin(e*3.14)*110,w=Math.abs(Math.cos(q.k*12))*17+3;c.fillStyle="#e39a00";c.beginPath();c.ellipse(cx+3,cy+2,w,18,0,0,7);c.fill();c.fillStyle="#ffc24b";c.beginPath();c.ellipse(cx,cy,w,18,0,0,7);c.fill();if(w>9){c.save();c.translate(cx,cy);c.scale(w/20,1);A.text(c,"$",0,1,20,{a:"center",c:"#8a5a00"});c.restore()}if(q.k>=1){q.x=null;sp=Math.min(LIM,sp+q.v)}}coins=coins.filter(q=>q.x!=null);
 if(ph<2){const s="$"+Math.round(sh)+" spent";const Z=this.narrow?230:1130;A.text(c,s,Z,430,this.narrow?54:46,{a:"center",ls:-2});A.text(c,"this month",Z,474,this.narrow?28:19,{a:"center",w:500,c:"#3a3e48"})}
 if(ph===1){const e=A.outBack(pt/.4),s="Stopped. Want to raise it?",w=A.width(c,s,23)+56;c.save();c.translate(x,y+S*.5+52);c.scale(e,e);A.card(c,-w/2,-29,w,58,29,"#101216",.25);A.text(c,s,0,1,23,{a:"center",c:"#fff"});c.restore()}}

}};
})();
