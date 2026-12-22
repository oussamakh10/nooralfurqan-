# تعليق صوتي محلي: Supertonic 3 (صوت رقم 2) عبر sherpa-onnx 1.x. المخرجات: v1.wav .. ثم تسريع خفيف ومعالجة حيوية
# النموذج: sherpa-onnx-supertonic-3-tts-int8-2026-05-11 من إصدارات k2-fsa/sherpa-onnx (tts-models). رخصته OpenRAIL-M: راجع قيود الاستعمال.
# كل توليد يختلف قليلًا: ولّد عدة مرات واختر أوضح نسخة من كل جملة (بالسماع أو بالتعرف الآلي).
import sherpa_onnx,wave,numpy as np,os,subprocess
D=os.environ.get('TTS_DIR','/tmp/claude-0/tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11')+'/'
m=sherpa_onnx.OfflineTtsModelConfig(supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=4)
tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=m))
# (رقم الملف, النص, السرعة). اللاحقة '. . .' تمنع قطع آخر الجملة.
L=[(1,'هل أخطأت في السؤال؟ لا بأس!',1.0),(2,'لكن... هل تعرف لماذا؟',1.0),(3,'كم عدد أركان الإسلام؟',1.0),
(4,'اِختَرْتَ الْعَدَدَ ثَلَاثَة!',.9),(6,'يظهر لك الجواب الصحيح!',1.0),(7,'ومعه الشرح، لتفهم السبب.',1.0),
(8,'ويعود السؤال غدًا للمراجعة!',1.0),(9,'وهكذا، يتحول الخطأ إلى علم!',1.0),(10,'جَرِّبْ تطبيق نور الفرقان، من الرابط في البايو!',1.05)]
FX='atempo=1.1,highpass=f=80,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-18dB:ratio=3:attack=5:release=80:makeup=2,alimiter=limit=0.9'
for i,t,sp in L:
    g=sherpa_onnx.GenerationConfig();g.sid=2;g.speed=sp;g.num_steps=16;g.extra={'lang':'ar'}
    a=tts.generate(t+' . . .',g);x=np.array(a.samples);x=x/np.abs(x).max()*.9;nz=np.where(np.abs(x)>0.008)[0];x=x[max(0,nz[0]-400):nz[-1]+4000]
    with wave.open('raw.wav','wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(a.sample_rate);w.writeframes((x*32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','raw.wav','-af',FX.replace('atempo=1.1','atempo=1.0') if i==4 else FX,f'v{i}.wav'],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'v{i}.wav']));print(i,round(d,2))
os.remove('raw.wav')
