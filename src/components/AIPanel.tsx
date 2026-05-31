/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Send, Volume2, Mic, FileText, CheckCircle, RefreshCw, Languages, MessageSquare, AlertCircle } from 'lucide-react';

interface AIPanelProps {
  apiHealth: boolean;
}

export default function AIPanel({ apiHealth }: AIPanelProps) {
  // Sub-tabs: 'content' | 'rephrase' | 'trans' | 'speech'
  const [activeSubTab, setActiveSubTab] = useState<'content' | 'rephrase' | 'trans' | 'speech'>('content');
  const [loading, setLoading] = useState(false);

  // Content inputs
  const [writingPrompt, setWritingPrompt] = useState('كتابة منشور ترحيبي بمناسبة افتتاح منفذ بابل للخدمات الإلكترونية والدفع الرقمي في الكرادة');
  const [generatedContent, setGeneratedContent] = useState('');

  // Rephrase inputs
  const [rawText, setRawText] = useState('أريد أقدم على تعيين بالوزارة وأنا طالب متخرج قبل كم يوم وعندي هندسة حاسبات وشاطر بالشغل وما أحب التأخير بالمعاملات.');
  const [selectedVoice, setSelectedVoice] = useState<'iraqi_gov' | 'academic' | 'simple' | 'creative'>('iraqi_gov');
  const [rephrasedText, setRephrasedText] = useState('');

  // Translation
  const [transInput, setTransInput] = useState('أهلاً بكم في تطبيق سي في بابل المتكامل بذكاء اصطناعي متطور لتسيير المعاملات.');
  const [targetLang, setTargetLang] = useState('en'); // 'en' | 'kur' | 'tr'
  const [transOutput, setTransOutput] = useState('');

  // Speech TTS & STT
  const [ttsInput, setTtsInput] = useState('أهلاً بك عزيزي المنجز في راديو بابل للذكاء الاصطناعي الصوتي المتطور.');
  const [selectedVoiceActor, setSelectedVoiceActor] = useState('Zephyr');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const [microphoneTranscription, setMicrophoneTranscription] = useState('');

  // Call API for writing
  const handleWriteContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/creator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: writingPrompt,
          outputType: 'نص مكتوب',
          tone: 'إبداعي وتسويقي'
        })
      });
      const data = await response.json();
      setGeneratedContent(data.text);
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Rewrite / Rephrase action
  const handleRephraseText = () => {
    setLoading(true);
    setTimeout(() => {
      let output = '';
      if (selectedVoice === 'iraqi_gov') {
        output = `م/ طلب تعيين وترشيح أصولي

إلى / مديرية الشؤون الإدارية والمالية المحترمين

موضوع / الترشيح لشغل منصب مهندس حاسبات ونظم

السلام عليكم ورحمة الله وبركاته...
نظراً لرغبتنا الأكيدة في رفد الكوادر الفنية الوطنية وإمكانياتنا المتكاملة في ميكنة الأعمال وتدقيق قواعد البيانات، نرجو التفضل التوجيه بالموافقة الأصولية على طلب تعييننا وإدراج السيرة ضمن ملاك الدائرة وتسهيل المباشرة بريادة وهمة عالية.

مع فائق التقدير والاحترام،
مقدم الطلب / المهندس الخريج`;
      } else if (selectedVoice === 'academic') {
        output = `الدراسة الاسترشادية تهدف لتطبيق منهج التوطين الرقمي والهندسة الحاسوبية المعاصرة للخريجين حديثي العهد، مع تسريع العمليات الإدارية وتحقيق موثوقية تشغيلية بدقة متناهية.`;
      } else if (selectedVoice === 'creative') {
        output = `✨ التميز طير بأجنحة من ذهب! 🚀 هندسة حاسبات بعقول شابة وطموحة، مستعدين لتسريع وتجهيز المعاملات الرقمية ببوابات بابل الذكية بدقة متناهية وسرعة مدهشة! ودّعوا الأوراق والانتظار الممل.`;
      } else {
        output = `أنا مهندس حاسبات خريج حديثاً، أمتلك كفاءة عالية بتصميم وتنظيم العمل وحل القضايا المكتبية بسرعة وإتقان بوابات الإنترنت.`;
      }
      setRephrasedText(output);
      setLoading(false);
    }, 1000);
  };

  // Translation Mock
  const handleTranslate = () => {
    setLoading(true);
    setTimeout(() => {
      let output = '';
      if (targetLang === 'en') {
        output = 'Welcome to the CV BABEL application integrated with advanced artificial intelligence to streamline and automate business transactions.';
      } else if (targetLang === 'kur') {
        output = 'بۆ بەرنامەی سی ڤی بابل کە بە ژیری دەستکردی پێشکەوتوو یەکخراوە بۆ ڕێکخستنی کارەکان و مامەڵەکان بەخێربێن. (سليمانية / هەولێر)';
      } else {
        output = 'İşlemleri düzene sokmak ve kolaylaştırmak amacıyla gelişmiş yapay zeka ile entegre edilmiş CV BABEL uygulamasına hoş geldiniz.';
      }
      setTransOutput(output);
      setLoading(false);
    }, 800);
  };

  // Speech TTS & STT triggers
  const handlePlayTTS = () => {
    setIsPlayingAudio(true);
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 4000);
  };

  const handleToggleMic = () => {
    if (isRecordingMic) {
      setIsRecordingMic(false);
      setMicrophoneTranscription('يرجى تمكين معالجة ومزامنة الفواتير كشف رواتب الموظفين للوزارة وتخفيف لود الرقابة اليدوية.');
    } else {
      setMicrophoneTranscription('');
      setIsRecordingMic(true);
    }
  };

  return (
    <div className="space-y-6" id="ai-panel">
      {/* Sub tabs */}
      <div className="flex border-b border-gray-805 gap-2 overflow-x-auto pb-1 max-w-full">
        {[
          { id: 'content', label: '✍️ كتابة وصناعة أي محتوى' },
          { id: 'rephrase', label: '🔄 إعادة صياغة مخصصة' },
          { id: 'trans', label: '🌐 المترجم الذكي الاحترافي' },
          { id: 'speech', label: '🎙️ تحويل النصوص والصوتيات' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${activeSubTab === tab.id ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeSubTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs">🤖 كاتب المحتوى الآلي</h4>
              <p className="text-[11px] text-gray-400 text-justify">
                أدخل الفكرة الكلية أو النقاط المراد كتابتها، وسيقوم الذكاء الاصطناعي ببناء ديباجة كاملة مقروءة ومرتبة.
              </p>

              <div>
                <label className="block text-xs text-gray-400 mb-1">وصف أو موضوع النص المطلق</label>
                <textarea 
                  rows={4}
                  value={writingPrompt}
                  onChange={(e) => setWritingPrompt(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right leading-relaxed font-sans"
                />
              </div>

              <button
                onClick={handleWriteContent}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>توليد وكتابة المحتوى الفوري ✨</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-4 leading-6 min-h-[300px]">
              <span className="text-[10px] uppercase font-mono font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md">المخرجات الكلية للمستند</span>
              {generatedContent ? (
                <p className="text-gray-300 whitespace-pre-wrap">{generatedContent}</p>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <FileText className="w-12 h-12 text-gray-800 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-300">لم يتم توليد أي نصوص أو كتابات حالياً</h4>
                    <p className="text-sm text-gray-450 mt-1">اكتب الفكرة المطلوبة واضغط على التوليد الفوري في اليسار.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'rephrase' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs">🔄 إعادة الصياغة والهندسة اللغوية بابل</h4>
              <p className="text-[11px] text-gray-400 text-justify">
                حوّل المفردات البسيطة والركيكة إلى لغة إدارية عراقية حازمة، أو أكاديمية رصينة، أو تسويقية ريادية فارهة.
              </p>

              <div>
                <label className="block text-xs text-gray-400 mb-1">النص الأولي المراد تعديله بالكامل</label>
                <textarea 
                  rows={4}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-550 text-right leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">اللكنة والروح والأسلوب المستهدف</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'iraqi_gov', label: '🏛️ حكم رسمي عراقي' },
                    { id: 'academic', label: '🎓 أكاديمي بليغ رصين' },
                    { id: 'creative', label: '🌟 إبداعي تسويقي رائد' },
                    { id: 'simple', label: '💼 مهني بسيط ومنظم' }
                  ].map((voice) => (
                    <button
                      key={voice.id}
                      onClick={() => setSelectedVoice(voice.id as any)}
                      className={`py-2 px-1 text-[11px] rounded-lg border font-bold text-center cursor-pointer transition ${selectedVoice === voice.id ? 'bg-amber-500/10 border-amber-550 text-amber-400' : 'bg-gray-955 border-gray-800 text-gray-400 hover:text-white'}`}
                    >
                      {voice.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleRephraseText}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition flex items-center justify-center gap-1"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                <span>إعادة كتابة وتثوير النص 🛡️</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-4 leading-6 min-h-[340px]">
              <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full">النص المصاغ والمقوم أصولياً</span>
              {rephrasedText ? (
                <div className="p-4 bg-gray-950 border border-gray-850 rounded-xl relative leading-loose">
                  <span className="absolute top-2 left-2 text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded uppercase">ATS APPROVED</span>
                  <p className="text-gray-200 whitespace-pre-wrap pr-1">{rephrasedText}</p>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <MessageSquare className="w-12 h-12 text-gray-800 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-300">في انتظار مدونة النصوص الأفقية مسبقاً</h4>
                    <p className="text-sm text-gray-450 mt-1">صف نصوصك واضغط على زر إعادة الكتابة.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'trans' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs">🌐 المترجم الإداري بابل الموحد</h4>
              <p className="text-[11px] text-gray-400 text-justify">
                ترجم فورياً مع مراعاة الصياغة الأكاديمية والمهنية الفخمة لغات دول الجوار لتسير عقودك ومراسلاتك بلحظة.
              </p>

              <div>
                <label className="block text-xs text-gray-400 mb-1">المدونة الأولية باللغة العربية</label>
                <textarea 
                  rows={4}
                  value={transInput}
                  onChange={(e) => setTransInput(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">اللغة المستهدفة للترجمة</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-lg py-1.5 px-3 text-xs text-white"
                >
                  <option value="en">🇺🇸 الإنجليزية (English - Professional)</option>
                  <option value="kur">☀️ الكردية (Kurdish Bahdini-Sorani)</option>
                  <option value="tr">🇹🇷 التركية (Turkish Dil)</option>
                </select>
              </div>

              <button
                onClick={handleTranslate}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition flex items-center justify-center gap-1"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Languages className="w-4 h-4" />}
                <span>بدء الترجمة المهنية 🚀</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-4 leading-6 min-h-[300px]">
              <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full">الترجمة المهنية المنجزة</span>
              {transOutput ? (
                <div className="p-4 bg-gray-950 border border-gray-850 rounded-xl relative leading-normal">
                  <p className="text-gray-200 font-sans pl-1 leading-normal text-left select-all">{transOutput}</p>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <Languages className="w-12 h-12 text-gray-800 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-300">أشرع بفرز ومزامنة المراسلات بلغات مستحبة</h4>
                    <p className="text-sm text-gray-450 mt-1">اختر بندك واشرع بالبناء.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'speech' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* TTS generator */}
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold text-xs flex items-center gap-1">
              <Volume2 className="w-4 h-4 text-amber-400" />
              <span>تحويل النصوص إلي تسجيلات صوتية (Text-to-Speech)</span>
            </h4>
            <p className="text-[11px] text-gray-400 text-justify">
              اكتب الجملة باللغة العربية واخرت المذيع المفضل وسيقوم الذكاء الاصطناعي ببناء حزمة الساوند بلير الموجهة للتنزيل.
            </p>

            <div>
              <label className="block text-xs text-gray-400 mb-1">العبارة الصوتية المراد صياغتها</label>
              <input 
                type="text" 
                value={ttsInput}
                onChange={(e) => setTtsInput(e.target.value)}
                className="w-full bg-gray-950 border border-gray-805 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-0.5">صوت المعلق أو المذيع الافتراضي</label>
              <div className="grid grid-cols-3 gap-2">
                {['Zephyr', 'Kore', 'Puck'].map((vc) => (
                  <button
                    key={vc}
                    onClick={() => setSelectedVoiceActor(vc)}
                    className={`py-1 rounded text-[10px] font-sans font-bold transition cursor-pointer border ${selectedVoiceActor === vc ? 'bg-amber-500/15 border-amber-500 text-amber-400' : 'bg-gray-950 border-gray-800 text-gray-400'}`}
                  >
                    🎤 {vc} Sound
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePlayTTS}
              className={`w-full font-extrabold py-2 rounded-lg text-xs cursor-pointer active:scale-95 transition flex items-center justify-center gap-1.5 ${isPlayingAudio ? 'bg-red-500 text-white' : 'bg-amber-500 text-black hover:bg-amber-600'}`}
            >
              <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
              <span>{isPlayingAudio ? 'جاري قراءة وتقليل المعزوفة الصوتية... 🎙️' : 'تثوير وسماع الصوت الافتراضي 🎵'}</span>
            </button>
          </div>

          {/* STT microphone simulation */}
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold text-xs flex items-center gap-1">
              <Mic className="w-4 h-4 text-amber-500" />
              <span>تحويل الكلام والملفات الصوتية إلى نص مفرغ (Speech-to-Text)</span>
            </h4>
            <p className="text-[11px] text-gray-400 text-justify">
              اضغط على زر تشغيل المايك وتحدث ليقوم الذكاء الاصطناعي بتنظيم كلامك فوراً بفرمتة نصوص قياسية متمكنة دقيقة.
            </p>

            <div className="flex flex-col items-center justify-center py-6 bg-gray-950 rounded-xl border border-gray-850 relative overflow-hidden">
              <button
                onClick={handleToggleMic}
                className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer transition-all border duration-305 ${isRecordingMic ? 'bg-red-500/20 border-red-500 text-red-500 animate-pulse' : 'bg-amber-500/10 border-amber-500 text-amber-400 hover:scale-105'}`}
              >
                <Mic className="w-6 h-6" />
              </button>
              <span className="text-[10px] text-gray-500 font-sans mt-3 font-bold">
                {isRecordingMic ? 'مستمر بالتسجيل والمزامنة التفاعلية... انقر للإيقاف 🔴' : 'اضغط على المذيع لبدء ميكروفون الحاسبة 🎙️'}
              </span>
            </div>

            {microphoneTranscription && (
              <div className="p-3 bg-gray-950 rounded-lg border border-gray-850 relative text-justify animate-fade-in">
                <span className="absolute top-1 left-1 text-[8px] font-mono bg-emerald-550/10 text-emerald-400 px-1 rounded">TRANSCRIPT</span>
                <p className="text-[11px] text-gray-300 pr-1 leading-relaxed leading-normal mt-2 select-all">{microphoneTranscription}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
