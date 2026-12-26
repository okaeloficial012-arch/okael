"""Gera a fala em WAV 44,1 kHz mono. Usa voz neural (Piper) se houver modelo em vozes/, senão espeak-ng."""
import sys,json,glob,os,subprocess,wave,hashlib,shutil
aqui=os.path.dirname(os.path.abspath(__file__));TOM={'fuba':1.0,'narrador':1.06,'jaja':1.13,'pipa':1.23}
itens=json.load(open(sys.argv[1]));VOZ={}  # só a voz cadu (dados CC0): no teste de clareza a jeff embolava as palavras
modelos=glob.glob(aqui+'/vozes/pt_BR-cadu-medium.onnx');vozes={}
if modelos:
    from piper_tts import PiperVoice,SynthesisConfig
    vozes={n:PiperVoice.load(f'{aqui}/vozes/pt_BR-{n}-medium.onnx') for n in ('cadu',)}
for i in itens:
    b=i['saida']+'.bruto.wav';tom=TOM.get(i['quem'],1.1)
    v=vozes.get(VOZ.get(i['quem'],'cadu'))
    # a voz sai um pouco diferente a cada geração: guarda a fala para o vídeo aprovado não mudar (apague o arquivo para tentar outra)
    g=f"{aqui}/vozes/falas/{hashlib.sha1(repr((i['texto'],tom,bool(v),1)).encode()).hexdigest()[:16]}.wav"
    if os.path.exists(g): shutil.copy(g,i['saida']);continue
    if v:
        with wave.open(b,'wb') as w: v.synthesize_wav(i['texto'],w,syn_config=SynthesisConfig(length_scale=1.15,noise_scale=.5,noise_w_scale=.333))
    else: subprocess.run(['espeak-ng','-v','pt-br','-s','135','-p','55','-w',b,i['texto']],check=True)
    sr=wave.open(b).getframerate()
    subprocess.run(['ffmpeg','-y','-v','error','-i',b,'-af',f'asetrate={int(sr*tom)},aresample=44100,atempo={max(.5,(1 if v else .87)/tom):.3f},loudnorm=I=-17:TP=-2','-ar','44100','-ac','1',i['saida']],check=True);os.remove(b);os.makedirs(os.path.dirname(g),exist_ok=True);shutil.copy(i['saida'],g)
print('voz:', 'Piper cadu' if vozes else 'espeak-ng (reserva)')
