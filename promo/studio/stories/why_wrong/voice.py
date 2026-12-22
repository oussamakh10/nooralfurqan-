# تعليق صوتي محلي: Piper (ar_JO kareem) عبر sherpa-onnx. المخرجات: v1.wav .. وأطوالها
import sherpa_onnx,wave,numpy as np,sys,os
D=os.environ.get('TTS_DIR','/tmp/claude-0/tts/vits-piper-ar_JO-kareem-medium')
tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=D+'/ar_JO-kareem-medium.onnx',tokens=D+'/tokens.txt',data_dir=D+'/espeak-ng-data'),num_threads=2)))
L=['هَلْ أَخْطَأْتَ في السُّؤَال؟',
'لَكِنْ، هَلْ تَعْرِفُ لِمَاذَا؟',
'كَمْ عَدَدُ أَرْكَانِ الإِسْلَام؟',
'لَقَدِ اخْتَرْتَ: ثَلَاثَةً.',
'وَهُنَا لَا تَتَوَقَّفُ القِصَّة.',
'يَظْهَرُ لَكَ الجَوَابُ الصَّحِيح.',
'وَمَعَهُ الشَّرْحُ، لِتَفْهَمَ السَّبَب.',
'وَيَعُودُ السُّؤَالُ غَدًا لِلْمُرَاجَعَة.',
'هٰكَذَا يَتَحَوَّلُ الخَطَأُ إِلَى عِلْم.',
'جَرِّبْ تَطْبِيقَ نُورِ الْفُرْقَان، مِنَ الرَّابِطِ فِي الْبَايُو.']
for i,t in enumerate(L,1):
    a=tts.generate(t,speed=1.0)
    x=np.array(a.samples);nz=np.where(np.abs(x)>0.01)[0];x=x[max(0,nz[0]-400):nz[-1]+1200]
    with wave.open(f'v{i}.wav','wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(a.sample_rate);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
    print(i,round(len(x)/a.sample_rate,2))
