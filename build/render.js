// Steps the scenes frame by frame. Usage: node render.js <outdir> [sample]
const {chromium}=require('playwright'),fs=require('fs');const T=JSON.parse(fs.readFileSync(__dirname+'/video-timing.json')),out=process.argv[2],sample=process.argv[3];
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),N=Math.ceil(T[T.length-1].end*24),L=sample?T.flatMap(x=>[Math.round((x.start+(x.end-x.start)*.45)*24),Math.round((x.end-.5)*24)]):[...Array(N).keys()],W=sample?1:4;
await Promise.all([...Array(W).keys()].map(async w=>{const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(T=>{setup(T);frame(3)},T);await p.waitForTimeout(500);
for(let i=w;i<L.length;i+=W){await p.evaluate(t=>frame(t),L[i]/24);await p.screenshot({path:`${out}/${String(sample?i:L[i]).padStart(5,'0')}.jpg`,type:'jpeg',quality:93})}}));await b.close();console.log(L.length)})()
