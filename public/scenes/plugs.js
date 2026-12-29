(function(){
const A=window.AOS;
const {R,C,lp,circ,sh,box,line}=A.parts;
window.SCENES["plugs"]={still:4.4,make:({W,H,S,T,m})=>{
 const PL=[["claude","Claude","#d97757"],["openai","ChatGPT","#23262f"],["gemini","Gemini","#3d7ff0"],["grok","Grok","#4a4f5c"],["kimi","Kimi","#1f8fff"],["devin","Devin","#1fa58a"],["copilot","Copilot","#8a5cf0"],["meta","Meta AI","#0a6cf5"]];
 const N=PL.length,K=13,q=m?Math.min(25,W/15):Math.min(47*S,H*.088),sx=W/2,hw=m?214:300*S,hh=m?58:Math.min(94*S,H*.17),hy=H*(m?.5:.52),face=q*.42,slot=hy-face*.45,az=m?50:Math.min(94*S,H*.17),ay=H-az*.62,BODY=q*1.62;
 const pad=m?26:Math.max(70*S,(W-1240)/2+70*S),P=PL.map((d,i)=>{const gap=m?q*.9:Math.max(q*1.9,W*.05),hx=i<4?pad+(sx-gap-q*.8-pad)*i/3:sx+gap+q*.8+(W-pad-sx-gap-q*.8)*(i-4)/3,L=(m?[44,92]:[H*.1,H*.2])[i%2]+(R(i*5)*H*.03);return{d,hx,L0:L,L,x:hx,y:L,a:0,va:0,mode:"hang",u:0,n:Array.from({length:K},(_,k)=>({x:hx,y:-14+(L+14)*k/(K-1),px:hx,py:-14+(L+14)*k/(K-1)}))}});
 const AG=Array.from({length:5},(_,i)=>({k:[1,2,0,3,4][i],x:sx+(i-2)*(m?(W-az-16)/4:Math.min(W*.19,250*S)),e:0,w:0,vw:0,hop:0}));
 let cur=0,next=0,since=0,on=false,onT=0,sq=1,vs=0,lift=0,sparks=[];P[0].mode="wait";
 const pts=AG.map(a=>{const o=[];for(let j=0;j<=26;j++){const k=j/26,h=1-k,x0=sx+(a.x-sx)*.22,y0=hy+hh-3,x1=x0+(a.x-sx)*.1,y1=ay+az*.36,x2=a.x-(a.x-sx)*.45,y2=ay+az*.5,x3=a.x,y3=ay+az*.12;o.push([h*h*h*x0+3*h*h*k*x1+3*h*k*k*x2+k*k*k*x3,h*h*h*y0+3*h*h*k*y1+3*h*k*k*y2+k*k*k*y3])}return o});
 const swap=b=>{if(b===cur||P[cur].mode!=="in")return;P[cur].mode="pull";P[cur].u=0;cur=b;P[b].mode="wait";P[b].u=-.62;since=0};
 const seat=()=>slot-BODY;
 const wire=(c,o,col,w)=>{const n=o.n,go=()=>{c.beginPath();c.moveTo(n[0].x,n[0].y);for(let i=1;i<K-1;i++)c.quadraticCurveTo(n[i].x,n[i].y,(n[i].x+n[i+1].x)/2,(n[i].y+n[i+1].y)/2);c.lineTo(n[K-1].x,n[K-1].y);c.stroke()};c.lineCap=c.lineJoin="round";c.lineWidth=w;c.strokeStyle=col;go();c.save();c.lineWidth=w*.55;c.globalAlpha=.22;c.strokeStyle="#000";c.translate(w*.2,0);go();c.restore();c.save();c.lineWidth=w*.2;c.globalAlpha=.5;c.strokeStyle="#fff";c.translate(-w*.24,0);go();c.restore()};
 const plug=(c,o,near)=>{const[l,,col]=o.d;c.save();c.translate(o.x,o.y);c.rotate(o.a);
  c.save();if(near){c.rotate(-o.a);c.beginPath();c.rect(-W,-H,W*2,H+slot-o.y);c.clip();c.rotate(o.a)}
  for(const s of[-1,1]){const x=s*q*.36-q*.095,g=c.createLinearGradient(x,0,x+q*.19,0);g.addColorStop(0,"#8c93a5");g.addColorStop(.35,"#f3f5fa");g.addColorStop(1,"#7d8496");box(c,x,BODY-q*.1,q*.19,q*.68,q*.06,g);circ(c,x+q*.095,BODY+q*.4,q*.045,"#6a7183")}c.restore();
  for(let i=0;i<4;i++){const w=q*(.27+i*.055);box(c,-w/2-q*.04,q*(i*.125),w+q*.08,q*.1,q*.05,i%2?"#3a3f4d":"#23262f")}
  c.save();c.shadowColor="rgba(16,18,40,.28)";c.shadowBlur=q*.4;c.shadowOffsetY=q*.16;box(c,-q*.76,q*.44,q*1.52,BODY-q*.44,q*.36,col);c.restore();
  const g=c.createLinearGradient(-q*.76,0,q*.76,0);g.addColorStop(0,"rgba(255,255,255,.26)");g.addColorStop(.3,"rgba(255,255,255,0)");g.addColorStop(.72,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.24)");box(c,-q*.76,q*.44,q*1.52,BODY-q*.44,q*.36,g);box(c,-q*.76,BODY-q*.16,q*1.52,q*.16,q*.08,"rgba(0,0,0,.2)");
  circ(c,0,q*.98,q*.43,"#fff");A.logo(c,l,0,q*.98,q*.5);c.restore()};
 const step=(o,i,dt,p)=>{const n=o.n,e=n[K-1];o.u+=dt;
  if(o.mode==="wait"&&o.u>=0){o.mode="go";o.u=0;o.s=[o.x,o.y,o.a]}
  if(o.mode==="go"){const k=C(o.u/.95),z=k*k*k*(k*(k*6-15)+10),ty=seat()-q*.95;o.x=lp(o.s[0],sx,z);o.y=lp(o.s[1],ty,z)-Math.sin(z*Math.PI)*H*.045;o.a=lp(o.s[2],0,z)+Math.sin(z*Math.PI)*C((o.s[0]-sx)/W*1.2,-.45,.45);o.L=lp(o.L0,Math.hypot(sx-o.hx,ty)*1.12,z);o.L=Math.max(o.L,Math.hypot(o.x-o.hx,o.y+14)*1.03);if(k>=1){o.mode="aim";o.u=0}}
  else if(o.mode==="aim"){o.x=sx+Math.sin(o.u*26)*q*.05*(1-C(o.u/.24));o.y=seat()-q*.95+C(o.u/.26)*q*.12;o.a=Math.sin(o.u*21)*.03;if(o.u>.26){o.mode="push";o.u=0}}
  else if(o.mode==="push"){const k=C(o.u/.12);o.y=lp(seat()-q*.83,seat(),k*k);o.x=sx;o.a=0;if(k>=1){o.mode="in";o.u=0;on=true;onT=0;since=0;vs=-7;for(let j=0;j<(m?9:14);j++){const a=-Math.PI*(.08+.84*R(j*3+i)),v=(130+R(j+i)*240)*(m?.7:1);sparks.push({x:sx+(j%2?1:-1)*q*.36,y:slot,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.45+R(j)*.25})}}}
  else if(o.mode==="in"){o.x=sx;o.y=seat()+(1-sq)*hh*.4;o.a=0}
  else if(o.mode==="pull"){const k=o.u/.3;if(k<1){lift=Math.sin(k*Math.PI*.5)*q*.13;o.y=seat()-lift-k*k*q*.2;o.x=sx+Math.sin(o.u*48)*q*.04;o.a=Math.sin(o.u*36)*.045}else{on=false;onT=0;vs=5;lift=0;o.mode="free";o.u=0;const h=1/120,ux=(o.hx-sx)*.12;e.x=o.x;e.y=o.y;e.px=o.x-ux*h;e.py=o.y+260*h}}
  if(o.mode==="free"){o.L=Math.max(o.L0,o.L-(o.L-o.L0+30)*dt*2.1*C(o.u*2+.1));if(o.L<=o.L0+.5&&o.u>2.4)o.mode="hang"}
  const free=o.mode==="hang"||o.mode==="free"||o.mode==="wait",h=dt/2;if(!h)return;
  for(let s=0;s<2;s++){for(let k=1;k<(free?K:K-1);k++){const a=n[k],dr=k===K-1?.988:.98,vx=(a.x-a.px)*dr,vy=(a.y-a.py)*dr;a.px=a.x;a.py=a.y;a.x+=vx+Math.sin(performance.now()/1700+i*1.9)*7*h*h*(k/K);a.y+=vy+1500*h*h;if(p.on&&free){const d=Math.hypot(a.x-p.x,a.y-p.y);if(d<70){a.x+=C(p.vx,-24,24)*(1-d/70)*.035;a.y+=C(p.vy,-24,24)*(1-d/70)*.02}}}
   const sg=(o.L+14)/(K-1);for(let r=0;r<14;r++){n[0].x=o.hx;n[0].y=-14;if(!free){e.x=o.x;e.y=o.y}for(let k=0;k<K-1;k++){const a=n[k],b=n[k+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-sg)/d,wa=k?1:0,wb=k+1===K-1?(free?.12:0):1,z=wa+wb;if(!z)continue;a.x+=dx*f*wa/z;a.y+=dy*f*wa/z;b.x-=dx*f*wb/z;b.y-=dy*f*wb/z}}}
  if(free){o.x=e.x;o.y=e.y;const b=n[K-4],to=C(-Math.atan2(e.x-b.x,Math.max(1,e.y-b.y)),-1.1,1.1);o.va+=((to-o.a)*160-o.va*11)*dt;o.a+=o.va*dt}else o.va=0};
 return{tap(p){let b=0,d=1e9;P.forEach((o,i)=>{const k=Math.abs(o.x-p.x);if(i!==cur&&k<d){d=k;b=i}});swap(b)},
 frame(c,{t,dt,p}){since+=dt;onT+=dt;if(P[cur].mode==="in"&&since>3.6)swap((cur+3)%N);vs+=((1-sq)*420-vs*15)*dt;sq=C(sq+vs*dt*.12,.8,1.12);P.forEach((o,i)=>step(o,i,dt,p));
  const gl=on?C(onT*3):C(1-onT*3);if(gl>0){const r=Math.min(W*.5,H*.9),g=c.createRadialGradient(sx,hy+hh/2,10,sx,hy+hh/2,r);g.addColorStop(0,`rgba(255,194,75,${.3*gl})`);g.addColorStop(1,"rgba(255,194,75,0)");c.fillStyle=g;c.fillRect(0,0,W,H)}
  for(const b of P)if(b.mode==="pull"||b===P[cur])wire(c,b,b.d[2],m?5.5:9*S+1);
  P.forEach((o,i)=>{if(i===cur||o.mode==="pull")return;wire(c,o,o.d[2],m?5:8*S+1);plug(c,o);if(!m&&o.mode==="hang")A.text(c,o.d[1],o.x+Math.sin(-o.a)*q*2.2,o.y+q*2.85,T(17),{a:"center",c:"#5a5e69"})});
  AG.forEach((a,i)=>{const d=Math.abs(i-2);if(on){a.e=C(a.e+dt*(onT>.06?2.4:0)/(1+d*.35))}else a.e=C(a.e-dt*5);const was=a.w>.5,live=on&&a.e>=1;a.w=C(a.w+(live?dt*4:onT>.25+d*.16||on?-dt*1.6:0));if(!was&&a.w>.5&&live)a.hop=1;a.hop=Math.max(0,a.hop-dt*1.9);
   const w=m?5:9*S+1,o=pts[i];c.lineCap=c.lineJoin="round";line(c,o.map(b=>[b[0],b[1]+w*.45]),w,"rgba(16,18,40,.1)");line(c,o,w,"#c9cedb");line(c,o.map(b=>[b[0]-w*.12,b[1]-w*.2]),w*.24,"rgba(255,255,255,.75)");if(a.e>0){const nn=Math.max(2,Math.ceil(a.e*27));c.save();c.shadowColor="#ffb52e";c.shadowBlur=12;line(c,o.slice(0,nn),w*.5,"#ffbe45");c.restore();if(a.e>=1)for(let k=0;k<2;k++){const z=((t*.75+k/2+i*.13)%1)*26,j=Math.floor(z),f=z-j,b=o[j],e=o[Math.min(26,j+1)];circ(c,lp(b[0],e[0],f),lp(b[1],e[1],f),w*.48,"#fff6df")}}});
  AG.forEach((a,i)=>{const hp=Math.sin(a.hop*Math.PI)*az*.42,br=Math.sin(t*(a.w>.5?2.6:1.3)+i*1.4)*(a.w>.5?.018:.03),sl=1-a.w;sh(c,a.x,ay+az*.5,az*.42*(1-hp/az*.5));c.save();c.globalAlpha=lp(.5,1,a.w);A.agent(c,a.k,a.x,ay-hp+sl*az*.05,az,{t,seed:i,sx:1+br+sl*.05,sy:1-br-sl*.09,rot:sl*(i%2?.07:-.07),blink:a.w<.5?.08:null,lx:C((sx-a.x)/300,-1,1)*.8,ly:-.5});c.restore();if(a.w<.12&&onT>1.1){const f=(t*.5+i*.31)%1;A.text(c,"z",a.x+az*.4+f*12,ay-az*.34-f*az*.36,T(16)+f*7,{c:`rgba(90,94,105,${1-f})`})}});
  /* the hub: top face with two slots, the plug, then the front */
  const o=P[cur],pl=P.find(b=>b.mode==="pull"),dy=(1-sq)*hh*.4-lift;c.save();c.translate(0,dy);c.save();c.shadowColor="rgba(16,18,40,.24)";c.shadowBlur=34;c.shadowOffsetY=16;box(c,sx-hw/2+7,hy-face,hw-14,hh+face,18*S+8,"#dfe3ee");c.restore();for(const s of[-1,1])box(c,sx+s*q*.36-q*.15,slot-q*.075,q*.3,q*.15,q*.05,"#23262f");c.restore();
  for(const b of[pl,o])if(b){plug(c,b,Math.abs(b.x-sx)<q&&b.y+BODY>slot-q)}
  c.save();c.translate(0,dy);const fg=c.createLinearGradient(0,hy,0,hy+hh);fg.addColorStop(0,"#fff");fg.addColorStop(1,"#eef0f6");box(c,sx-hw/2,hy-face*.12,hw,hh,18*S+8,fg);const ix=sx-hw/2+hh*.16,iw=hw-hh*.32,ih=hh*.62,iy=hy+hh*.13;box(c,ix,iy,iw,ih,ih*.34,"#15171f");const fs=Math.max(14,Math.min(T(23),ih*.42)),lit=on?C(onT*5):0,tx=on?"Running on "+o.d[1]:"Waiting for a plan";circ(c,ix+ih*.5,iy+ih/2,ih*.13,on?"#5fe0b4":"#565c6d");if(on){c.save();c.shadowColor="#5fe0b4";c.shadowBlur=14*lit;circ(c,ix+ih*.5,iy+ih/2,ih*.13,"#5fe0b4");c.restore()}A.text(c,tx,ix+ih*.9,iy+ih/2+1,fs,{c:on?`rgba(255,255,255,${.4+.6*lit})`:"#8b91a3"});c.restore();
  for(let i=sparks.length-1;i>=0;i--){const b=sparks[i];b.l-=dt;if(b.l<=0){sparks.splice(i,1);continue}b.vy+=900*dt;const x=b.x,y=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;c.globalAlpha=C(b.l*4);line(c,[[x-b.vx*.018,y-b.vy*.018],[b.x,b.y]],m?2:3,"#ffb52e");c.globalAlpha=1}
 }}}};
})();
