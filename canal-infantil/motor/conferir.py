"""Conferência automática. uso: python3 conferir.py 01-laranjas [outros...]   (sai com código 1 se algo reprovar)
Checa formato, duração, volume, imagem parada/preta, clareza de cada fala (transcrição do vídeo final) e repetição de falas de outros episódios."""
import sys,os,re,glob,json,subprocess,unicodedata,difflib,numpy as np
A=os.path.dirname(os.path.abspath(__file__));os.environ['HF_HUB_DISABLE_XET']='1'
norm=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower().replace('-',' ')).encode('ascii','ignore').decode()).split()
falas=lambda n:json.loads(subprocess.run(['node','-e',f"const e=require({json.dumps(A+'/../episodios/'+n+'.js')});process.stdout.write(JSON.stringify(e.cenas.filter(c=>c.fala).map(c=>c.fala)))"],capture_output=True,text=True,check=True,cwd=A).stdout)
sh=lambda *a:subprocess.run(a,capture_output=True,text=True)
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('FIOS','2')),download_root=A+'/vozes/whisper')
NUM={'1':'um','2':'dois','3':'tres','4':'quatro','5':'cinco','6':'seis','7':'sete','8':'oito','9':'nove','10':'dez'};ruim=False
todos=[os.path.basename(f)[:-3] for f in sorted(glob.glob(A+'/../episodios/*.js'))]
for n in sys.argv[1:]:
    f=f'{A}/../videos/{n}.mp4';p=[]
    j=json.loads(sh('ffprobe','-v','error','-show_streams','-show_format','-of','json',f).stdout);v=j['streams'][0];d=float(j['format']['duration'])
    if (v['width'],v['height'])!=(1080,1920) or len(j['streams'])!=2:p.append('formato errado')
    if not 40<=d<=59.8 and not n.startswith('00'):p.append(f'duração {d:.1f}s')
    if os.path.getmtime(f)<os.path.getmtime(f'{A}/../episodios/{n}.js'):p.append('vídeo mais velho que o roteiro: renderize de novo')
    e=sh('ffmpeg','-nostats','-i',f,'-vf','scale=108:-1,blackdetect=d=0.4,freezedetect=n=0.0003:d=2.5','-af','ebur128=peak=true,silencedetect=n=-50dB:d=2','-f','null','-').stderr
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]);P=float(re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1])
    if not -18<=I<=-14:p.append(f'volume {I} LUFS')
    if P>-0.8:p.append(f'pico {P} dBTP')
    for k in ('black_start','freeze_start','silence_start'):
        for t in re.findall(k+r':\s*([\d.]+)',e):p.append(f'{k} em {t}s')
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    dito=' '.join(x.text for x in m.transcribe(a,language='pt',beam_size=5,condition_on_previous_text=False)[0]);w=[NUM.get(x,x) for x in norm(dito)];F=falas(n);pos=0;notas=[]
    for t in F:
        q=norm(t);alvo=''.join(q);melhor=(0,pos)
        for i in range(max(0,pos-2),min(len(w),pos+14)):
            for k in range(max(1,len(q)-2),len(q)+3):
                r=difflib.SequenceMatcher(None,alvo,''.join(w[i:i+k])).ratio()
                if r>melhor[0]:melhor=(r,i+k)
        notas.append(melhor[0])
        if melhor[0]>.5:pos=melhor[1]
        if melhor[0]<.75:p.append(f'fala pouco clara ({melhor[0]:.2f}): "{t}"')
    meu={' '.join(norm(x)) for x in F if len(norm(x))>3}
    for o in todos:
        if o!=n:
            c=meu&{' '.join(norm(x)) for x in falas(o)}
            if len(c)>=3:p.append(f'{len(c)} falas iguais às de {o}')
    ruim|=bool(p);print(f"{'REPROVADO' if p else 'OK'} {n} {d:.1f}s {I} LUFS clareza {np.mean(notas):.2f}",*['\n   - '+x for x in p],'\n   ouvido:',dito.strip(),flush=True)
sys.exit(ruim)
