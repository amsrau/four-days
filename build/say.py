import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
def fix(s):
    return s.replace('Mohnish','Mo-neesh').replace('Pabrai','Pub-rye').replace('Kaspi','Kaspee').replace('S and P 500','S and P five hundred').replace('Gimat','Ghee-maht')
def say(text,voice='am_michael',speed=.98):
    out=[]
    for s in re.split(r'(?<=[.?!:])\s+',text):
        a,sr=k.create(fix(s),voice=voice,speed=speed,lang='en-us'); out+= [a,np.zeros(int(sr*(.32 if s[-1]!=':' else .22)),dtype=np.float32)]
    return np.concatenate(out),sr
if __name__=='__main__':
    d=json.load(open('/home/user/four-days/script.json')); parts=[];ch=[];t=0
    for id,title,x in d:
        a,sr=say(x); ch.append([id,title,round(t,1)]); parts+=[a,np.zeros(int(sr*.7),dtype=np.float32)]; t+=len(a)/sr+.7
    sf.write('day1.wav',np.concatenate(parts),sr); json.dump(ch,open('ch.json','w')); print(t,ch)
