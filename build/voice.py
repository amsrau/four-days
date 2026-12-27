"""Make the narration. Usage: voice.py <kokoro dir> . Needs kokoro-onnx and soundfile."""
import json,re,sys,os,numpy as np,soundfile as sf
sys.path.insert(0,sys.argv[1]);os.chdir(sys.argv[1]);from say import say
here='/home/user/four-days/build/'
t=0;T=[];parts=[];sr=24000;z=lambda s:np.zeros(int(sr*s),dtype=np.float32)
for x in json.load(open(here+'video-day-1.json')):
    st=t;parts.append(z(.5));t+=.5;cues=[]
    for s in re.split(r'(?<=[.?!])\s+',x):
        a,sr=say(s);d=len(a)/sr;parts.append(a);w=s.split();n=-(-len(s)//78);k=-(-len(w)//n)
        chunks=[' '.join(w[i:i+k]) for i in range(0,len(w),k)];tot=sum(map(len,chunks));c=t
        for q in chunks:e=c+d*len(q)/tot;cues.append([round(c,2),round(e,2),q]);c=e
        t+=d
    parts.append(z(.7));t+=.7;T.append(dict(start=round(st,2),end=round(t,2),cues=cues))
parts.append(z(1.5));T[-1]['end']=round(t+1.5,2)
sf.write(here+'video.wav',np.concatenate(parts),sr);json.dump(T,open(here+'video-timing.json','w'))
f=lambda s:'%02d:%06.3f'%(s//60,s%60)
num=lambda s:s
open(here+'../docs/media/day-1.vtt','w').write('WEBVTT\n\n'+'\n'.join(f"{f(a)} --> {f(b)}\n{q}\n" for x in T for a,b,q in x['cues']));print(T[-1]['end'])
