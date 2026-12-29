(function(){
const A=window.AOS;
window.SCENES.letters={still:3,make(){
const L="AgenticOS".split(""),SZ=230;let M=null,fw=0,wave=null,tm=0,au=1,n=0;const ag=[0,1,2,3,4,1,2,null,3];this.poke=p=>{wave={x:p.x,t:0}};
return(c,{t,dt,p})=>{if(!M||(document.fonts.check("700 200px "+A.FONT)&&!fw)){fw=document.fonts.check("700 200px "+A.FONT)?1:0;c.font="700 "+SZ+"px "+A.FONT;c.letterSpacing="-8px";let x=0;M=L.map((s,i)=>{const m=c.measureText(s),q={s,x,w:m.width,a:m.actualBoundingBoxAscent,up:0,want:0,b:0,bv:0,l:0};x+=m.width;return q});c.letterSpacing="0px";const o=640-(x+8)/2;M.forEach(q=>q.x+=o)}
 const Y=560,g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,"#6a55ff");g.addColorStop(1,"#3a2bb4");
 if(!p.on){au-=dt;if(au<0){au=.62;const q=M[[1,4,8,2,6,0,5,3][n++%8]];q.l=1.5}}if(wave){wave.t+=dt;if(wave.t>1.6)wave=null}
 M.forEach((q,i)=>{const cx=q.x+q.w/2+4,near=p.on&&Math.abs(p.x-cx)<74&&p.y>200;q.l-=dt;let w=near||q.l>0?1:0;if(wave){const d=wave.t*1100-Math.abs(cx-wave.x);if(d>0&&d<620){w=1.5;if(!q.k){q.k=1;q.bv=-560}}}else q.k=0;if(w&&!q.on){q.bv-=130}q.on=w>0;q.up+=(w-q.up)*Math.min(1,dt*(w?11:6));q.bv+=(-q.b*190-q.bv*9)*dt;q.b+=q.bv*dt;
  if(ag[i]!=null){const s=Math.min(124,q.w*.98),top=Y-q.a,y=top+s*.5-q.up*s*.8+q.b;if(q.up>.02)A.agent(c,ag[i],cx,y+6,s,{t,seed:i,rot:Math.sin(i*9)*.12*q.up,lx:p.on?(p.x-cx)/150:Math.sin(t*2+i),ly:p.on?(p.y-y)/200:-.2,sy:1+q.bv*-.0002})}});
 c.font="700 "+SZ+"px "+A.FONT;c.textAlign="left";c.textBaseline="alphabetic";M.forEach((q,i)=>{c.save();c.shadowColor="rgba(20,10,90,.35)";c.shadowBlur=26;c.shadowOffsetY=12;c.fillStyle="#fff";c.translate(q.x+q.w/2,Y+q.b);c.scale(1-q.b*.0016,1+q.b*.0016);c.fillText(q.s,-q.w/2,0);c.restore();if(i===7){/* the O looks back */const cx=q.x+q.w/2+4,cy=Y-q.a*.49+q.b,lx=p.on?A.clamp((p.x-cx)/260,-1,1):Math.sin(t*1.3),ly=p.on?A.clamp((p.y-cy)/260,-1,1):0,b=(t%4.1<.14)?.1:1;c.fillStyle="#ffc24b";c.beginPath();c.ellipse(cx,cy,q.w*.27,q.a*.35,0,0,7);c.fill();c.fillStyle="#101216";[[-13,13,34],[14,14,38]].forEach(e=>{A.rr(c,cx+e[0]-e[1]/2+lx*11,cy-e[2]*b/2+ly*16,e[1],e[2]*b,7);c.fill()})}});
 }

}};
})();
