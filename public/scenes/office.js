(function(){
const A=window.AOS;
window.SCENES.office={still:6.6,make(){
const cur=[["Maya","#4f3fd9"],["Tom","#c2337a"],["Ines","#0c7f5c"]];const BL=[[330,236,300,200,"chart"],[650,236,190,200,"num"],[860,236,190,200,"list"],[330,456,190,230,"face"],[540,456,300,230,"globe"],[860,456,190,230,"note"]];const from=[[-240,420],[1500,330],[1480,600],[-260,640],[640,1000],[1500,800]];let kick=0;this.poke=()=>{kick=1};
return(c,{t,dt,p})=>{const T=12,u=t%T;kick=Math.max(0,kick-dt);A.card(c,300,206,780,510,40,"#fff",.16);c.strokeStyle="#dfe3ec";c.lineWidth=2.5;c.setLineDash([7,9]);for(const b of BL){A.rr(c,b[0],b[1],b[2],b[3],26);c.stroke()}c.setLineDash([]);
 const cs=[[560,330],[950,340],[760,580]];const st=[];BL.forEach((b,i)=>{const s=.4+i*.95,k=A.clamp((u-s)/1.25),e=A.smooth(k),away=A.smooth((u-10.7-i*.07)/.8);const hx=b[0]+b[2]/2,hy=b[1]+b[3]/2,x=A.lerp(from[i][0],hx,e),y=A.lerp(from[i][1],hy,e)-Math.sin(e*3.14)*46+away*900,z=u-s-1.25,land=z>0?Math.exp(-z*6)*Math.sin(z*26):0;st.push({b,i,k,x,y,z,land,away})});
 const W=(s)=>{const{b,i,x,y,z,land,k}=s;if(k<=0)return;c.save();c.translate(x,y);c.rotate((1-A.smooth(k))*(i%2?.2:-.2)+Math.sin(t*9+i)*.03*(k<1?1:0)+(kick?Math.sin(kick*20+i)*.05*kick:0));c.scale(1+land*.09,1-land*.09);const w=b[2],h=b[3],col=["#bbd1ff","#ffc24b","#ff9fc6","#ffa767","#d5f6ea","#d9c8ff"][i];A.card(c,-w/2,-h/2,w,h,26,col,k<1?.3:.06);const gr=A.clamp((z-.1)/.8);
  if(b[4]==="chart")[60,95,70,120,140,104].forEach((v,j)=>{const q=v*A.outBack(gr*1.5-j*.1);c.fillStyle=j===4?"#ff8a4c":"#4f3fd9";A.rr(c,-w/2+28+j*42,h/2-24-q,30,Math.max(0,q),9);c.fill()});
  if(b[4]==="num"){A.text(c,String(Math.round(212*A.smooth(gr))),0,-8,76,{a:"center",ls:-4});A.text(c,"orders today",0,48,18,{a:"center",w:500})}
  if(b[4]==="list")for(let j=0;j<4;j++){const q=A.clamp(gr*4-j);c.fillStyle="#fff";A.rr(c,-w/2+20,-h/2+22+j*41,(w-40)*q,32,11);c.fill();if(q>.9)A.tick(c,-w/2+40,-h/2+38+j*41,13)}
  if(b[4]==="face")A.agent(c,4,0,4,124*Math.max(.01,A.outBack(gr*1.4)),{t});
  if(b[4]==="globe"){c.fillStyle="#0c7f5c";c.beginPath();for(let a=0;a<260;a++){const la=Math.asin(1-2*(a+.5)/260),lo=a*2.39996+t*.6,zz=Math.cos(la)*Math.cos(lo);if(zz>0){const r=(1+zz*2.2)*gr,xx=Math.cos(la)*Math.sin(lo)*92,yy=Math.sin(la)*92;c.moveTo(xx+r,yy);c.arc(xx,yy,r,0,6.3)}}c.fill()}
  if(b[4]==="note")["Launch","on Friday","9:00"].forEach((l,j)=>A.text(c,l.slice(0,Math.floor(l.length*A.clamp(gr*3-j))),-w/2+24,-46+j*42,29));c.restore()};
 st.filter(s=>s.k>=1).forEach(W);st.filter(s=>s.k<1).forEach(W);
 st.forEach(s=>{if(s.k>0&&s.k<1){const y=s.y+s.b[3]/2+28,r=Math.sin(t*16);A.agent(c,s.i%5,s.x-44,y+Math.abs(r)*6,74,{t,ly:-1,sy:.92});A.agent(c,(s.i+2)%5,s.x+44,y+Math.abs(Math.cos(t*16))*6,74,{t,ly:-1,sy:.92})}else if(s.z>0&&s.z<1.1){const q=s.z/1.1;[s.i%5,(s.i+2)%5].forEach((k,j)=>A.agent(c,k,s.x+(j?44:-44)+(j?1:-1)*q*150,s.y+s.b[3]/2+28-Math.sin(q*3.14)*90+q*q*300,74,{t,ly:-.3,alpha:1-A.clamp(q*3-2)}))}});
 cur.forEach((q,i)=>{const n=st[Math.min(5,Math.max(0,Math.floor((u-.4)/.95)))],busy=n&&n.i%3===i;const a=cs[i],w=[a[0]+Math.sin(t*(.7+i*.2)+i*2)*150,a[1]+Math.cos(t*(.9+i*.15)+i)*86],g=busy?[n.b[0]+n.b[2]*.8,n.b[1]+n.b[3]*.75]:w;q.x=q.x==null?w[0]:q.x+(g[0]-q.x)*Math.min(1,dt*6);q.y=q.y==null?w[1]:q.y+(g[1]-q.y)*Math.min(1,dt*6);if(i===0&&p.on){q.x=p.x;q.y=p.y}c.save();c.translate(q.x,q.y);c.fillStyle=q[1];c.strokeStyle="#fff";c.lineWidth=4;c.lineJoin="round";c.beginPath();c.moveTo(0,0);c.lineTo(7,27);c.lineTo(13,16);c.lineTo(26,14);c.closePath();c.stroke();c.fill();const nm=i===0&&p.on?"You":q[0],wd=A.width(c,nm,17)+24;A.rr(c,18,24,wd,32,12);c.fill();A.text(c,nm,30,41,17,{c:"#fff"});c.restore()})}

}};
})();
