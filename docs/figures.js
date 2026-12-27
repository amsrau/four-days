/* Shared drawings. Every function is pure: give it a time in seconds, get SVG text back.
   The page plays them live and the video renderer steps through them frame by frame. */
const C={ink:'#141413',mut:'#5e5d59',rule:'#dedcd1',panel:'#f0eee6',bg:'#faf9f5',clay:'#c6613f',clayt:'#f3d9cc',sky:'#3f73a8',grey:'#8b897f'};
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const mix=(a,b,x)=>a+(b-a)*x;
/* Half-width of the pipe along its length s (0 to 1000). */
function girth(s){
  if(s>240&&s<420){const u=s<330?ease((s-240)/62):ease((420-s)/62);return mix(15,76,u)}
  if(s>672&&s<728)return mix(15,5.5,ease((28-Math.abs(s-700))/16));
  return 15;
}
const PACK=(()=>{const o=[];let r=0;for(let y=-66;y<=66;y+=13.2){for(let s=262+(r%2)*7.5;s<400;s+=15)if(Math.abs(y)<girth(s)-7)o.push([s,y]);r++}return o})();
function pipe(t,tall){
  const W=tall?360:1120,H=tall?640:452,k=tall?.46:.82,q=tall?.8:1;
  const P=tall?(s,o)=>[96+o*q,58+s*k]:(s,o)=>[84+s*k,146+o];
  const dot=(s,o,c,r=4.6,a=1)=>{const[x,y]=P(s,o);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"${a<1?` opacity="${a.toFixed(2)}"`:''}/>`};
  let up='',dn='';for(let s=0;s<=1000;s+=5){const a=P(s,-girth(s)),b=P(s,girth(s));up+=(s?'L':'M')+a.map(n=>n.toFixed(1));dn=`L${b.map(n=>n.toFixed(1))}`+dn}
  let g=`<path d="${up}${dn}Z" fill="#fff"/><path d="${up}" fill="none" stroke="${C.ink}" stroke-width="1.6"/><path d="M${dn.slice(1)}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;
  /* ideas streaming in */
  for(let i=0;i<4;i++){const s=((t*70+i*66)%264);g+=dot(s,[-5,4,-2,6][(i+Math.floor((t*70+i*66)/264))%4],C.mut,3.8)}
  /* the research pile */
  PACK.forEach(([s,o],i)=>{g+=dot(s+Math.sin(t*1.3+i*2.1)*1.3,o+Math.cos(t*1.1+i*1.7)*1.3,C.clay)});
  /* ideas set aside */
  if(!tall){g+=`<path d="M352 221v36M370 221v36" stroke="${C.ink}" stroke-width="1.6"/><rect x="353" y="216" width="16" height="9" fill="#fff"/>`;
    for(let i=0;i<3;i++){const u=((t/2.4+i/3)%1);g+=`<circle cx="361" cy="${(222+u*56).toFixed(1)}" r="3.8" fill="${C.grey}" opacity="${(u>.65?(1-u)/.35:1).toFixed(2)}"/>`}}
  /* the wait, the narrow gate, the punch */
  const u=(t%8)/8,c=Math.floor(t/8)%4,qp=i=>[668-i*13,i%2?6:-6];
  for(let i=1;i<9;i++){const a=qp(i),b=qp(i-1),e=ease(u/.25);g+=dot(mix(a[0],b[0],e),mix(a[1],b[1],e),C.clay)}
  {const e=ease(u/.45),b=qp(8);g+=dot(mix(400,b[0],e),mix(0,b[1],e),C.clay)}
  /* punch card */
  const cw=tall?170:150,ch=tall?92:176,cols=tall?5:4,x0=tall?11:950,y0=tall?536:58,gx=cw/(cols+.4),gy=(ch-(tall?8:22))/(20/cols);
  const hole=i=>[x0+gx*(i%cols+.7),y0+(tall?4:18)+gy*(Math.floor(i/cols)+.5)];
  g+=`<path d="M${x0+14} ${y0}H${x0+cw}V${y0+ch}H${x0}V${y0+14}Z" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`;
  const full=4+c+(u>.6?1:0);
  for(let i=0;i<20;i++){const[x,y]=hole(i);g+=i<full?`<circle cx="${x}" cy="${y}" r="7.5" fill="${C.clay}"/>`:`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${C.grey}" stroke-width="1.2"/>`}
  if(u<.6){const s=u<.45?mix(668,1000,u/.45):1000,[ax,ay]=P(s,u<.45?mix(-6,0,ease(u/.05)):0),[bx,by]=hole(4+c),e=ease((u-.45)/.15);g+=`<circle cx="${mix(ax,bx,e).toFixed(1)}" cy="${mix(ay,by,e).toFixed(1)}" r="${mix(4.6,7.5,e)}" fill="${C.clay}"/>`}
  /* the source: a phone */
  g+=tall?`<rect x="70" y="8" width="52" height="50" rx="8" fill="${C.ink}"/><circle cx="96" cy="17" r="2" fill="#fff"/><path d="M80 28h32M80 36h22" stroke="#fff" stroke-width="2"/>`
         :`<rect x="26" y="102" width="58" height="88" rx="10" fill="${C.ink}"/><circle cx="55" cy="112" r="2.4" fill="#fff"/><path d="M37 128h36M37 140h26M37 152h32" stroke="#fff" stroke-width="2.4"/>`;
  const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||15}" font-weight="${o.w||400}" fill="${o.c||C.mut}" text-anchor="${o.a||'middle'}">${s}</text>`;
  if(tall){
    g+=T(140,36,'News, tips, friends',{a:'start',c:C.ink,w:600});
    g+=T(172,196,'Minutes',{a:'start',z:21,w:600,c:'#a94c2d'})+T(172,216,'to hear an idea',{a:'start'})+T(172,240,'Research: most',{a:'start'})+T(172,259,'ideas are set aside',{a:'start'});
    g+=T(130,374,'Years',{a:'start',z:21,w:600,c:C.ink})+T(130,394,'waiting for the right price',{a:'start'});
    g+=T(194,574,'Twenty punches',{a:'start',c:C.ink,w:600})+T(194,594,'for a lifetime',{a:'start'});
  }else{
    g+=T(230,58,'Minutes',{a:'end',z:22,w:600,c:'#a94c2d'})+T(230,79,'to hear an idea',{a:'end'})+T(658,58,'Years',{z:22,w:600,c:C.ink})+T(658,79,'waiting for the right price');
    g+=`<path d="M238 72H300M658 90V136" stroke="${C.grey}" stroke-dasharray="2 3" fill="none"/>`;
    g+=T(160,286,'Ideas')+T(355,300,'Research',{w:600,c:'#a94c2d'})+T(355,320,'Most are set aside',{z:14})+T(560,286,'Wait')+T(840,286,'Own')+T(1025,258,'Twenty punches',{w:600,c:C.ink})+T(1025,278,'for a lifetime',{z:14});
    g+=`<rect x="624" y="266" width="68" height="29" rx="14" fill="${C.clayt}"/>`+T(658,286,'Price',{w:600,c:'#8f3f22'});
    g+=`<path d="M658 372V303M652 310l6-7 6 7M470 384V350H846V384" fill="none" stroke="${C.clay}" stroke-width="1.6"/>`;
    g+=T(562,342,'All three, or I wait',{z:14,w:600,c:'#a94c2d'});
    [[470,'I understand it','How it makes money'],[658,'I trust the manager','Honest and able'],[846,'It is cheap enough','Price below value']].forEach(([x,a,b])=>{g+=`<circle cx="${x}" cy="390" r="6" fill="${C.clay}"/>`+T(x,420,a,{w:600,c:C.ink})+T(x,440,b,{z:14})});
  }
  return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Stock ideas stream out of a phone into a wide research chamber where most are set aside. The few that remain queue at a narrow opening marked Price, and one at a time they become holes in a 20-hole punch card.">${g}</svg>`;
}
