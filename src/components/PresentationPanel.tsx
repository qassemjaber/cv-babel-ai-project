/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PresentationDeck, Slide } from '../types';
import { Presentation, Plus, Trash2, ArrowLeft, ArrowRight, Play, Edit, Check, RefreshCw, Palette, Sparkles } from 'lucide-react';

interface PresentationPanelProps {
  apiHealth: boolean;
}

export default function PresentationPanel({ apiHealth }: PresentationPanelProps) {
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState('خطوات ميكنة الفاتورة الإلكترونية لشركات التوزيع في العراق لعام 2026');
  const [slideCount, setSlideCount] = useState(4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [deck, setDeck] = useState<PresentationDeck>({
    title: 'خطة ميكنة الفواتير وتوفير المصاريف لعام 2026',
    subtitle: 'صيغت واستخرجت بذكاء مميز عبر CV BABEL AI',
    themeColor: '#D4AF37', // Gold template
    slides: [
      {
        id: 'init-1',
        title: 'مقدمة مشروع الفاتورة الإلكترونية الموحدة في العراق',
        layout: 'title',
        contentPoints: [
          'الرؤية والهدف الاستراتيجي لتطبيق قوانين التوثيق المالي الحديثة.',
          'الحد من الأخطاء القياسية اليدوية وتوطين الأنظمة الإلكترونية الشاملة.',
          'سلامة البيانات وسرعة المعاملات بمستوى جودة عالية.'
        ],
        graphicSuggestion: 'تمثيلات تصاعدية ذكية ومخططات ذهبية ترمز للكفاءة والأمان'
      },
      {
        id: 'init-2',
        title: 'الأهداف الإدارية والميزات المحققة بالمنظومة',
        layout: 'split',
        contentPoints: [
          'مراقبة حركة المخازن والأرباح بدقة مطلقة على مدار الساعة.',
          'توطيد العلاقة البرمجية وصياغة العقود والفواتير بلحظة.',
          'مزامنة الأرباح والخسائر وعرض اللوحات بمؤشر صعودي واعد.'
        ],
        graphicSuggestion: 'رسوم توضيحية لربط فروع مبيعات مع مخزن سحابي مركزي'
      },
      {
        id: 'init-3',
        title: 'مؤشرات الأداء والكفاءة المرجوة والمقاسة لعام 2026',
        layout: 'metric',
        contentPoints: [
          'انخفاض زمن استخراج وتحليلات المعاملة بنسب مضاعفة.',
          'رفع كفاءة ودقة مخرجات التدريب الصيفي والعمل الإداري.',
          'تطوير وتوفير مصاريف البرفيوم والتقارير الإدارية الورقية.'
        ],
        metricValue: '٨٥٪',
        metricLabel: 'ارتفاع إنتاجية العمل وسهولة تسيير الشؤون اليومية',
        graphicSuggestion: 'رقم إحصائي عريض ٨٥٪ متدرج بظل ذهبي لامع'
      },
      {
        id: 'init-4',
        title: 'خريطة طريق التحول والالتزام بالخطة السنوية',
        layout: 'content',
        contentPoints: [
          'الأسبوع ١-٢: حصر المتطلبات ومقايسة كلف الأقسام والمخازن.',
          'الأسبوع ٣-٤: توليد جداول الإكسل وتحليلات قواعد البيانات.',
          'الأسبوع ٥: الإطلاق التجريبي ومراجعة نسب المنجز والدروس المستفادة.'
        ],
        graphicSuggestion: 'مخطط زمني لتراكم إنجاز المهام بمؤشرات بيانية واضحة'
      }
    ]
  });

  const handleGenerateDeckAI = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/presentation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          slideCount
        })
      });
      const data = await response.json();
      setDeck(data);
      setActiveIndex(0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSlideContent = (index: number, field: keyof Slide, value: any) => {
    const updatedSlides = [...deck.slides];
    updatedSlides[index] = { ...updatedSlides[index], [field]: value };
    setDeck({ ...deck, slides: updatedSlides });
  };

  const handleUpdateBulletPoint = (slideIdx: number, bulletIdx: number, val: string) => {
    const updatedSlides = [...deck.slides];
    const bulletList = [...updatedSlides[slideIdx].contentPoints];
    bulletList[bulletIdx] = val;
    updatedSlides[slideIdx].contentPoints = bulletList;
    setDeck({ ...deck, slides: updatedSlides });
  };

  const handleAddBulletPoint = (slideIdx: number) => {
    const updatedSlides = [...deck.slides];
    updatedSlides[slideIdx].contentPoints = [...updatedSlides[slideIdx].contentPoints, 'نقطة توضيحية جديدة'];
    setDeck({ ...deck, slides: updatedSlides });
  };

  const handleRemoveBulletPoint = (slideIdx: number, bulletIdx: number) => {
    const updatedSlides = [...deck.slides];
    const bulletList = updatedSlides[slideIdx].contentPoints.filter((_, idx) => idx !== bulletIdx);
    updatedSlides[slideIdx].contentPoints = bulletList;
    setDeck({ ...deck, slides: updatedSlides });
  };

  const activeSlide = deck.slides[activeIndex] || deck.slides[0];

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  const handleNext = () => {
    if (activeIndex < deck.slides.length - 1) setActiveIndex(activeIndex + 1);
  };

  return (
    <div className="space-y-6" id="presentation-panel">
      {/* Banner */}
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl">
        <h3 className="text-xl font-bold text-amber-400 mb-2 flex items-center gap-2">
          <Presentation className="w-5 h-5 text-amber-400" />
          <span>منشئ ومصمم العروض التقديمية التفاعلية</span>
        </h3>
        <p className="text-sm text-gray-400">
          اكتب فكرتك أو خطة مشروعك وسيتولى الذكاء الاصطناعي بناء شرائح العرض (Slides Outline) وتقديمها بأسلوب بصري رائع وهياكل مخصصة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold mb-2 flex items-center gap-1.5 text-sm">
              <Sparkles className="w-4 h-4" />
              توليد عرض شرائح بالذكاء الاصطناعي
            </h4>

            <div>
              <label className="block text-xs text-gray-400 mb-1">موضوع العرض المطلوب</label>
              <textarea 
                rows={3}
                value={topic} 
                onChange={(e) => setTopic(e.target.value)}
                placeholder="مثال: مقدمة في علوم البيانات والخوارزميات، خطة إطلاق تسويق تكنولوجي، كشف فواتير المحل..."
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right leading-relaxed font-sans"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">عدد الشرائح</label>
              <input 
                type="number" 
                min={3} 
                max={12}
                value={slideCount} 
                onChange={(e) => setSlideCount(Math.min(Math.max(Number(e.target.value), 3), 12))}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500 text-center"
              />
            </div>

            <button
              onClick={handleGenerateDeckAI}
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
            >
              {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>توليد شرائح العرض السحرية ✨</span>
            </button>

            <hr className="border-gray-800" />

            <h4 className="text-gray-300 font-bold text-xs mb-2">📌 قائمة ترتيب وتنسيق الشرائح</h4>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {deck.slides.map((sld, sIdx) => (
                <button
                  key={sld.id}
                  onClick={() => { setActiveIndex(sIdx); setIsPlaying(false); }}
                  className={`w-full text-right p-2.5 rounded-lg text-xs flex justify-between items-center transition cursor-pointer border ${activeIndex === sIdx ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold' : 'bg-gray-950/60 border-gray-850 text-gray-400 hover:text-white hover:bg-gray-900/40'}`}
                >
                  <span className="truncate flex-1 pl-2 font-sans">{sIdx + 1}. {sld.title}</span>
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-gray-900 border border-gray-800 rounded-md shrink-0">{sld.layout}</span>
                </button>
              ))}
            </div>

            {/* Quick theme template colors selector */}
            <div>
              <label className="block text-xs text-gray-400 mb-1 flex items-center gap-1"><Palette className="w-3.5 h-3.5" /> لون السمة الرئيسية</label>
              <div className="flex gap-1.5">
                {[
                  { hex: '#D4AF37', name: 'ذهبي بابل' },
                  { hex: '#10B981', name: 'أكاديمي' },
                  { hex: '#3B82F6', name: 'رقمي' },
                  { hex: '#EF4444', name: 'أمن قومي' }
                ].map((th, i) => (
                  <button
                    key={i}
                    onClick={() => setDeck({ ...deck, themeColor: th.hex })}
                    className="flex-1 py-1.5 rounded border border-gray-800 text-[10px] font-sans text-gray-300 font-bold flex items-center gap-1 justify-center transition hover:bg-gray-800 cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: th.hex }}></span>
                    <span>{th.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* View Widescreen Widescreen Screen Projection */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center select-none">
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${isPlaying ? 'bg-amber-550 text-black' : 'bg-gray-900 border border-gray-800 text-gray-300 hover:text-white'}`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isPlaying ? 'إيقاف تشغيل العرض' : 'بلاي عريض الشاشة 📺'}</span>
              </button>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-gray-900 border border-gray-800 hover:bg-gray-800 text-gray-300 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition cursor-pointer"
              >
                {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Edit className="w-3.5 h-3.5 text-amber-500" />}
                <span>{isEditing ? 'حفظ تعديلات المحتوى' : 'تعديل نصوص الشريحة'}</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                disabled={activeIndex === 0}
                className="w-8 h-8 rounded-full border border-gray-800 bg-gray-950 flex items-center justify-center text-gray-400 hover:text-white disabled:opacity-40 transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-bold text-gray-400">{activeIndex + 1} / {deck.slides.length}</span>
              <button
                onClick={handleNext}
                disabled={activeIndex === deck.slides.length - 1}
                className="w-8 h-8 rounded-full border border-gray-800 bg-gray-950 flex items-center justify-center text-gray-400 hover:text-white disabled:opacity-40 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slide A4/Widescreen projection box */}
          {activeSlide && (
            <div 
              className={`w-full aspect-[16/9] border-2 border-gray-850 p-8 sm:p-12 md:p-16 rounded-2xl shadow-2xl relative select-text transition-all duration-300 flex flex-col justify-between text-right overflow-hidden`}
              style={{ 
                backgroundColor: isPlaying ? '#0d0e12' : '#ffffff',
                color: isPlaying ? '#f3f4f6' : '#111827',
                borderColor: deck.themeColor
              }}
            >
              {/* Theme corner lines accent styled */}
              <div 
                className="absolute top-0 right-0 w-32 h-32 bg-contain bg-no-repeat opacity-[0.06]"
                style={{ 
                  backgroundImage: `radial-gradient(circle, ${deck.themeColor} 10%, transparent 11%)`,
                  backgroundSize: '12px 12px'
                }}
              />

              {/* Slide Logo or branding header */}
              <div className="flex justify-between items-center text-xs font-bold leading-none mb-1 shrink-0 select-none">
                <span className="font-sans" style={{ color: deck.themeColor }}>CV BABEL PPT-AI</span>
                <span className="text-gray-400 font-mono">الشريحة {activeIndex + 1}</span>
              </div>

              {/* Main Content inside slide container depending on LAYOUT */}
              <div className="flex-1 flex flex-col justify-center my-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <input 
                      type="text" 
                      value={activeSlide.title} 
                      onChange={(e) => handleUpdateSlideContent(activeIndex, 'title', e.target.value)}
                      className="w-full bg-gray-100 text-gray-900 border border-gray-300 rounded p-2 text-sm text-right font-bold focus:outline-none"
                    />
                    
                    {activeSlide.layout === 'metric' && (
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          value={activeSlide.metricValue || ''} 
                          onChange={(e) => handleUpdateSlideContent(activeIndex, 'metricValue', e.target.value)}
                          placeholder="قيمة الإحصائية مـثال: 85%"
                          className="w-full bg-gray-100 text-gray-900 border border-gray-300 rounded p-1.5 text-xs text-right font-bold"
                        />
                        <input 
                          type="text" 
                          value={activeSlide.metricLabel || ''} 
                          onChange={(e) => handleUpdateSlideContent(activeIndex, 'metricLabel', e.target.value)}
                          placeholder="تسمية الإحصائية"
                          className="w-full bg-gray-100 text-gray-900 border border-gray-300 rounded p-1.5 text-xs text-right"
                        />
                      </div>
                    )}
                    
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-gray-400 font-sans">Bullet points list:</p>
                      {activeSlide.contentPoints.map((pt, pIdx) => (
                        <div key={pIdx} className="flex gap-1">
                          <input 
                            type="text" 
                            value={pt} 
                            onChange={(e) => handleUpdateBulletPoint(activeIndex, pIdx, e.target.value)}
                            className="flex-1 bg-gray-100 text-gray-900 border border-gray-300 rounded p-1 text-xs text-right"
                          />
                          <button
                            onClick={() => handleRemoveBulletPoint(activeIndex, pIdx)}
                            className="text-red-500 hover:bg-neutral-200 px-2 rounded cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => handleAddBulletPoint(activeIndex)}
                        className="text-xs text-amber-600 font-bold bg-amber-50 border border-amber-200 rounded px-2.5 py-1 hover:bg-amber-100 cursor-pointer"
                      >
                        + إضافة نقطة
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Header title slide */}
                    <h2 
                      className={`text-base sm:text-xl md:text-2xl font-black tracking-tight`}
                      style={{ color: isPlaying ? '#f9fafb' : '#111827' }}
                    >
                      {activeSlide.title}
                    </h2>

                    {/* Layout splitter if metric layout is active */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className={`${activeSlide.layout === 'metric' ? 'md:col-span-8' : 'md:col-span-12'} space-y-2.5`}>
                        {activeSlide.contentPoints.map((pt, i) => (
                          <div key={i} className="flex items-start justify-start gap-2.5 pr-2">
                            <span className="w-2 h-2 rounded-full shrink-0 mt-2" style={{ backgroundColor: deck.themeColor }} />
                            <p className="text-xs sm:text-sm text-justify" style={{ color: isPlaying ? '#d1d5db' : '#374151' }}>{pt}</p>
                          </div>
                        ))}
                      </div>

                      {activeSlide.layout === 'metric' && (
                        <div className="md:col-span-4 p-5 rounded-2xl border text-center space-y-1.5 select-all" style={{ borderColor: deck.themeColor + '40', backgroundColor: isPlaying ? '#13151c' : '#f9fafb' }}>
                          <span className="text-3xl md:text-4xl font-extrabold font-mono" style={{ color: deck.themeColor }}>
                            {activeSlide.metricValue || '90%'}
                          </span>
                          <p className="text-[10px] font-bold text-gray-500 leading-snug">
                            {activeSlide.metricLabel || 'إجمالي الرضا والإنتاجية قياساً بالأهداف'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Graphic suggestions and slide bottom branding footer metadata */}
              <div className="border-t pt-4 border-gray-150 flex justify-between items-center text-[10px] text-gray-500 shrink-0 select-none">
                <span className="font-mono">{activeIndex + 1} الأقدمية</span>
                <p className="text-[9px] flex items-center gap-1 max-w-[70%] text-left font-serif truncate">
                  💡 {activeSlide.graphicSuggestion}
                </p>
              </div>

            </div>
          )}

          {/* Quick Tip bar */}
          <div className="bg-gray-900/40 p-4 rounded-xl border border-gray-800 text-xs text-gray-400 leading-relaxed text-justify">
            📊 **نصيحة التقديم الفني**: يمكنك تصدير وطباعة العرض بالكامل من خلال الضغط على زر **(طباعة السيرة كـ PDF)** في الأعلى، حيث تم تهيئة السمة وورقة الويب البرمجية لتستقبل العرض كـ Slides جاهزة للنقل لـ PowerPoint و PDF مباشرة.
          </div>
        </div>
      </div>
    </div>
  );
}
