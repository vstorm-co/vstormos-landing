(function(){
const A=window.AOS;
const {R,C,lp,sm,ob,INK,circ,box}=A.parts;
window.SCENES["eye-tall"]={still:0,make:({W,H,L})=>{const WD=[{bg:"#b9cffd",k:0,h:["Look closer."],s:"Scroll into the eye."},{bg:"#171c42",k:3,h:["You log off.","They don’t."],s:"Night shift, same team.",dark:1},{bg:"#ffa767",k:4,h:["Meet your","next colleague."],s:"One sentence is enough."}],D=WD.length-1,REST=.06,GAP=.09,DIVE=(1-REST*2-GAP*(D-1))/D,X=W/2,Y=H*.58,q=Math.min(W*.74,H*.46),ex=X+14.9*q/68,ey=Y-5.6*q/68;let pr=null;
const ground=w=>{c0.fillStyle=w.bg;c0.fillRect(0,0,W,H)},sky=w=>{if(w.dark)for(let i=0;i<60;i++)circ(c0,R(i)*W,R(i*3)*H,.8+R(i*5)*1.3,"#fff");else{const a=c0.globalAlpha;c0.globalAlpha=a*.4;for(let i=0;i<5;i++)box(c0,(R(i)*1.1-.1)*W,H*(.2+i*.15),W*.3,H*.04,H*.02,"#fff");c0.globalAlpha=a}},words=w=>{const col=w.dark?"#fff":INK,z=W*.112;w.h.forEach((s,i)=>A.text(c0,s,X,H*.17+i*W*.118,z,{a:"center",c:col}));A.text(c0,w.s,X,H*.17+w.h.length*W*.118,17,{a:"center",w:400,c:w.dark?"#d5d9e6":INK})};let c0;
return{frame(c,{t,dt}){c0=c;const sp=L.progress||0;pr=pr==null||Math.abs(sp-pr)>.5?sp:pr+(sp-pr)*(1-Math.exp(-dt*12));let n=0,f=0;for(let i=0;i<D;i++){const at=REST+i*(DIVE+GAP);if(pr>=at){n=i;f=C((pr-at)/DIVE)}}if(f>.9995){n++;f=0}const a=WD[n],b=WD[n+1],z=Math.pow(26,sm(f));
ground(a);c.save();c.translate(lp(ex,X,sm(f)),lp(ey,H*.5,sm(f)));c.scale(z,z);c.translate(-ex,-ey);sky(a);A.agent(c,a.k,X,Y+(a.k===4?q*.12:0),q*(a.k===4?.78:1),{t,blink:f>.02?1:null});c.restore();c.globalAlpha=1-sm(f*5);words(a);c.globalAlpha=1;
const m=sm((f-.56)/.24);if(m>0&&b){c.globalAlpha=m;ground(b);sky(b);words(b);A.agent(c,b.k,X,Y+(b.k===4?q*.12:0),q*(b.k===4?.78:1)*lp(.3,1,ob((f-.6)/.36)),{t,blink:1});c.globalAlpha=1}}}}};
})();
