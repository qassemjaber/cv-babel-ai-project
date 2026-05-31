/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Palette, Sparkles, Printer, User, Briefcase, RefreshCw, Layers, ShieldCheck, Image, Trash2, Download } from 'lucide-react';

interface DesignPanelProps {
  apiHealth: boolean;
}

export default function DesignPanel({ apiHealth }: DesignPanelProps) {
  // Config
  const [designType, setDesignType] = useState<'card' | 'logo' | 'certificate' | 'banner'>('card');
  const [loading, setLoading] = useState(false);

  // States
  const [personName, setPersonName] = useState('أحمد علي بابل');
  const [jobTitle, setJobTitle] = useState('المدير التنفيذي للأنظمة البرمجية');
  const [corpName, setCorpName] = useState('شـركـة بـابـل لـتـكـنـولـوجـيـا الـمـعـلـومـات');
  const [slogan, setSlogan] = useState('نبتكر لنبسط تسيير معاملات المستقبل الرقمية');
  const [primaryColor, setPrimaryColor] = useState('#D4AF37'); // Gold default
  const [cardBackground, setCardBackground] = useState<'slate' | 'charcoal' | 'ivory'>('charcoal');

  const handleGenerateDesignAI = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const downloadDesignPDF = () => {
    const element = document.getElementById('design-print-area');
    if (!element) return;
    const opt = {
      margin:       [8, 10, 8, 10],
      filename:     `design-${designType}-${Date.now()}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };
    if ((window as any).html2pdf) {
      (window as any).html2pdf().from(element).set(opt).save();
    } else {
      window.print();
    }
  };

  return (
    <div className="space-y-6" id="design-panel">
      {/* Description header */}
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl">
        <h3 className="text-xl font-bold text-amber-500 mb-2 flex items-center gap-2">
          <Palette className="w-5 h-5 text-amber-500" />
          <span>مصمم الهويات والرسومات بابلون-كانفا 🎨</span>
        </h3>
        <p className="text-sm text-gray-400">
          اختر قالباً مميزاً، غير المعطيات، وسيقوم المحرر الرسومي الموضعي ببناء وتدقيق الكليشات والشعارات والمستندات بوهج بصري استثنائي.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control toolset */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5">
              <Layers className="w-4 h-4 animate-bounce" />
              أبعاد ومحددات التصميم الرسومي
            </h4>

            <div>
              <label className="block text-xs text-gray-400 mb-1">نوع الهوية المطلوب تصميمها</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'card', label: '💳 بطاقة عمل شخصية' },
                  { id: 'logo', label: '💠 شعار وكليشة شركة' },
                  { id: 'certificate', label: '📜 شهادة تقديرية بليغة' },
                  { id: 'banner', label: '🖼️ لافتة وبانر ترويجي' }
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setDesignType(th.id as any)}
                    className={`py-2 px-1 text-[11px] rounded-lg border font-bold text-center cursor-pointer transition ${designType === th.id ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-gray-955 border-gray-800 text-gray-400 hover:text-white'}`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">الاسم / جهة المستدعي</label>
              <input 
                type="text" 
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">المسمى أو الوصف المهني</label>
              <input 
                type="text" 
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">اسم المؤسسة أو المطبعة العليا</label>
              <input 
                type="text" 
                value={corpName}
                onChange={(e) => setCorpName(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">العبارة الإيضاحية / السلوغان الملخص</label>
              <input 
                type="text" 
                value={slogan}
                onChange={(e) => setSlogan(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">اللون السائد</label>
                <div className="flex gap-1.5 mt-1">
                  {['#D4AF37', '#1E3A8A', '#065F46', '#701A75'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setPrimaryColor(color)}
                      className={`w-5 h-5 rounded-full border cursor-pointer transition ${primaryColor === color ? 'border-white scale-110' : 'border-transparent opacity-65'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">طبيعة الخلفية</label>
                <select
                  value={cardBackground}
                  onChange={(e) => setCardBackground(e.target.value as any)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-md py-1 text-[11px] text-white"
                >
                  <option value="charcoal">🖤 داكن / مخملي</option>
                  <option value="slate">💙 كحلي معدني</option>
                  <option value="ivory">🤍 عاجي مذهب</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerateDesignAI}
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Sparkles className="w-4 h-4 text-black" />}
              <span>معايرة التناسق السحري تلقائياً ✨</span>
            </button>
          </div>
        </div>

        {/* Right Live Vector Canvas Mockup Card */}
        <div className="lg:col-span-7 font-sans">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
            <span className="text-xs text-slate-400">🖼️ ساحة العرض والمعاينة لـ بابلون-كانفا (برنت ريدي)</span>
            <div className="flex gap-2">
              <button
                onClick={downloadDesignPDF}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition duration-200 cursor-pointer shadow-md"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>تحميل التصميم PDF 📥</span>
              </button>
              <button
                onClick={() => window.print()}
                className="bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition duration-200 cursor-pointer font-bold"
              >
                <Printer className="w-3.5 h-3.5 text-blue-450" />
                <span>طباعة 🖨️</span>
              </button>
            </div>
          </div>

          <div id="design-print-area" className="flex items-center justify-center bg-gray-950 border border-gray-850 rounded-2xl p-6 min-h-[460px] relative overflow-hidden select-text">
            
            {/* Background grid indicators */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-25 select-nonePointer pointer-events-none" />

            {/* Layout 1: Business Card */}
            {designType === 'card' && (
              <div 
                className={`w-full max-w-[400px] aspect-[9/5] rounded-xl border p-6 text-right relative flex flex-col justify-between shadow-2xl transition duration-300`}
                style={{ 
                  backgroundColor: cardBackground === 'charcoal' ? '#111827' : cardBackground === 'slate' ? '#0f172a' : '#fcfbf7',
                  color: cardBackground === 'ivory' ? '#111827' : '#f9fafb',
                  borderColor: primaryColor
                }}
              >
                {/* Visual patterns */}
                <div className="absolute bottom-0 left-0 w-32 h-16 opacity-10 bg-contain bg-no-repeat rounded-bl-xl" style={{ backgroundImage: `radial-gradient(circle, ${primaryColor} 8%, transparent 10%)`, backgroundSize: '10px 10px' }} />
                
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-[10px] font-bold tracking-widest uppercase opacity-75" style={{ color: primaryColor }}>{corpName}</h4>
                    <p className="text-[7px] mt-0.5 opacity-50">{slogan}</p>
                  </div>
                  <span className="w-4 h-4 rounded-full" style={{ backgroundColor: primaryColor + '40', border: `2px solid ${primaryColor}` }} />
                </div>

                <div className="space-y-1.5 border-r-2 pr-3.5" style={{ borderColor: primaryColor }}>
                  <h3 className="text-sm font-black tracking-normal leading-none">{personName}</h3>
                  <p className="text-[8px] font-bold opacity-80" style={{ color: primaryColor }}>{jobTitle}</p>
                </div>

                <div className="flex justify-between items-center text-[7px] opacity-40 font-mono select-none">
                  <span>WWW.CVBABEL.AI</span>
                  <span>📍 العراق، بغداد - البصرة</span>
                </div>
              </div>
            )}

            {/* Layout 2: Brand Logo */}
            {designType === 'logo' && (
              <div className="w-56 h-56 rounded-full border-4 flex flex-col items-center justify-center text-center p-6 bg-gray-900 shadow-2xl" style={{ borderColor: primaryColor }}>
                <span className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center font-black text-lg mb-2" style={{ color: primaryColor, backgroundColor: primaryColor + '15' }}>B</span>
                <h3 className="text-xs font-black text-gray-100 uppercase tracking-widest leading-none">{corpName.split(' ')[0] || 'بابل'}</h3>
                <p className="text-[8px] text-gray-500 mt-1 font-sans leading-relaxed">{slogan.slice(0, 30)}...</p>
                <div className="w-20 h-[10px] border-t-2 mt-3 opacity-40" style={{ borderColor: primaryColor }} />
              </div>
            )}

            {/* Layout 3: Certificate of appreciation */}
            {designType === 'certificate' && (
              <div className="w-full max-w-[500px] aspect-[4/3] bg-[#fcfbf9] text-gray-850 p-8 sm:p-10 border-[6px] border-double rounded-xl relative flex flex-col justify-between shadow-2xl select-text" style={{ borderColor: primaryColor }}>
                
                <div className="absolute top-2 right-2 text-[8px] font-mono opacity-30 select-none">وثيقة بابل المعتمدة</div>

                <div className="text-center space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: primaryColor }}>شـهـادة شـكـر وتـقـدير وفـخـر</h3>
                  <div className="w-16 h-0.5 mx-auto bg-gray-300" />
                </div>

                <div className="text-center my-4 space-y-2 text-justify text-xs px-2 leading-relaxed">
                  <p className="font-serif text-[11px] text-center">ببالغ الامتنان والتقدير العالي، يسر إدارة ومجلس أمناء:</p>
                  <h4 className="font-black text-sm text-gray-900 text-center">{corpName}</h4>
                  <p className="font-serif text-[11px] text-center">أن تتقدم بمدونة الفخر والشكر والتقدير للمواطن المهندس الموقر:</p>
                  <h5 className="font-black text-sm text-center" style={{ color: primaryColor }}>{personName}</h5>
                  <p className="text-[10px] text-center font-serif text-gray-600 leading-normal">
                    تقديراً لجهوده المتواصلة بجد وفطنة في تسيير المهام والمشاريع وبناء جداول الأرباح وميكنة المعاملات لعام ٢٠٢٦. متمنين له دوام العون والتوفيق الرقمي.
                  </p>
                </div>

                <div className="flex justify-between text-[9px] text-gray-500 border-t pt-2 font-sans select-none">
                  <span>تاريخ الاعتماد: ٢٠٢٦</span>
                  <span>الختم والتوقيق مجفف</span>
                </div>
              </div>
            )}

            {/* Layout 4: Social Banner */}
            {designType === 'banner' && (
              <div 
                className="w-full aspect-[21/9] rounded-xl border p-8 text-right relative flex flex-col justify-between shadow-2xl overflow-hidden"
                style={{ 
                  backgroundColor: cardBackground === 'slate' ? '#0f172a' : '#111827',
                  borderColor: primaryColor,
                  color: '#ffffff'
                }}
              >
                {/* Circle visuals in back */}
                <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent to-black/10 select-none" />
                
                <div className="z-10 space-y-1">
                  <span className="text-[9px] uppercase tracking-wide opacity-75 font-bold" style={{ color: primaryColor }}>{corpName}</span>
                  <h2 className="text-sm sm:text-base font-black leading-tight">{personName}</h2>
                  <p className="text-[9px] opacity-70 leading-relaxed font-sans">{jobTitle}</p>
                </div>

                <p className="text-[8px] opacity-60 z-10 leading-normal max-w-[80%] font-semibold pr-1">{slogan}</p>

                <div className="flex justify-between items-center text-[7px] opacity-40 z-10 font-mono select-none">
                  <span>CREATIVE WORKSPACE 2026</span>
                  <span>CV BABEL SPECIAL EDITION</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
