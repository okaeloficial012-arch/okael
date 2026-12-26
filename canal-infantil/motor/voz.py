"""Gera a fala em WAV 44,1 kHz mono. Usa voz neural (Piper) se houver modelo em vozes/, senão espeak-ng."""
import sys,json,glob,os,subprocess,wave
aqui=os.path.dirname(os.path.abspath(__file__));TOM={'fuba':1.0,'jaja':1.12,'pipa':1.2,'narrador':1.06}
itens=json.load(open(sys.argv[1]));VOZ={'fuba':'cadu','jaja':'jeff','pipa':'cadu','narrador':'jeff'}  # vozes Piper pt_BR, dados CC0
modelos=glob.glob(aqui+'/vozes/*.onnx');vozes={}
if modelos:
    from piper_tts import PiperVoice
    vozes={n:PiperVoice.load(f'{aqui}/vozes/pt_BR-{n}-medium.onnx') for n in ('cadu','jeff')}
for i in itens:
    b=i['saida']+'.bruto.wav';tom=TOM.get(i['quem'],1.1)
    v=vozes.get(VOZ.get(i['quem'],'jeff'))
    if v:
        with wave.open(b,'wb') as w: v.synthesize_wav(i['texto'],w)
    else: subprocess.run(['espeak-ng','-v','pt-br','-s','135','-p','55','-w',b,i['texto']],check=True)
    sr=wave.open(b).getframerate()
    subprocess.run(['ffmpeg','-y','-v','error','-i',b,'-af',f'asetrate={int(sr*tom)},aresample=44100,atempo={max(.5,.87/tom):.3f},loudnorm=I=-17:TP=-2','-ar','44100','-ac','1',i['saida']],check=True);os.remove(b)
print('voz:', 'Piper cadu/jeff' if vozes else 'espeak-ng (reserva)')
