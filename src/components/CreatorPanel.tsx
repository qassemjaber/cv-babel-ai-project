/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, FileText, Printer, CheckCircle, RefreshCw, Send, HelpCircle, Layers, Download } from 'lucide-react';

interface CreatorPanelProps {
  apiHealth: boolean;
}

export default function CreatorPanel({ apiHealth }: CreatorPanelProps) {
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('خطة جدوى تفصيلية لتأسيس مكتبة علمية لبيع الكتب وتجهيز القرطاسية بالمواد التعليمية المتقدمة في مدينة الرمادي');
  const [outputType, setOutputType] = useState('أطروحة وبحث تخرج مالي');
  const [tone, setTone] = useState('رسمي وأكاديمي بليغ');
  
  // Results
  const [resultText, setResultText] = useState('');
  const [copiable, setCopiable] = useState(false);

  // Call API
  const handleBuildAnythingAI = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResultText('');
    try {
      const response = await fetch('/api/gemini/creator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, outputType, tone })
      });
      const data = await response.json();
      setResultText(data.text);
    } catch(e) {
      console.error(e);
      setResultText('عذراً، حدث عطب أثناء معالجة وصياغة المستند بالذكاء الاصطناعي. يرجى مراجعة إعدادات المفتاح وتجديد الطلب.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resultText);
    setCopiable(true);
    setTimeout(() => setCopiable(false), 2000);
  };

  const downloadCreatorPDF = () => {
    const element = document.getElementById('creator-print-area');
    if (!element) return;
    const opt = {
      margin:       [10, 10, 10, 10],
      filename:     `doc-${Date.now()}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0f172a' },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    if ((window as any).html2pdf) {
      (window as any).html2pdf().from(element).set(opt).save();
    } else {
      window.print();
    }
  };

  return (
    <div className="space-y-6" id="creator-panel">
      {/* Description */}
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl">
        <h3 className="text-xl font-bold text-amber-500 mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>مساعد التوليد الشامل لـ CV BABEL AI (أنشئ أي مستند بثوانٍ)</span>
        </h3>
        <p className="text-sm text-gray-400">
          امزج طموحك بصياغة بابل الذكية. اكتب موضوعك وسيتولى محركنا المعرفي صياغة الجداول أو التقارير أو كشوفات المبيعات أو المراجع الأكاديمية بدقة لا تضاهى.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold mb-1 text-xs">🛠️ موجهات وهيئة المستند التوليدي</h4>
            
            <div>
              <label className="block text-xs text-gray-400 mb-1">صف رغبتك أو مخطط المستند بالتفصيل</label>
              <textarea 
                rows={5}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: كشف فواتير أجهزة الحاسوب المستوردة مع الرسوم وقنوات التوصيل..."
                className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right leading-relaxed font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">قالب وهيئة المستند</label>
                <select
                  value={outputType}
                  onChange={(e) => setOutputType(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-lg py-1.5 px-2 text-xs text-white"
                >
                  <option value="أطروحة وبحث تخرج مالي">🎓 بحوث ومشاريع التخرج</option>
                  <option value="كشف رواتب ومقايسة إكسل">🧾 كشف وجداول إكسل ذكية</option>
                  <option value="عقد إداري رسمي">🏛️ كليشة وكتاب حكومي رسمي</option>
                  <option value="خطة عرض فني PowerPoint">📊 شرائح عرض فني PowerPoint</option>
                  <option value="خطاب ترشيح (Cover Letter)">💼 خطاب ترشيح (Cover Letter)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">اللكنة ونبرة الصياغة</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-805 rounded-lg py-1.5 px-2 text-xs text-white"
                >
                  <option value="رسمي وأكاديمي بليغ">🏛️ إداري رسمي فخم</option>
                  <option value="تحليلي وإحصائي دقيق">📈 تحليلي وعشري رقمي</option>
                  <option value="مبسط وجاذب للاهتمام">🌟 إبداعي بوابات ترويجية</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleBuildAnythingAI}
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>توليد وصياغة المستند بالذكاء الفوري 🚀</span>
            </button>
          </div>
        </div>

        {/* Right Preview Output Panel */}
        <div className="lg:col-span-7">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-gray-850 pb-2.5">
              <span className="text-xs text-gray-400 font-bold">📄 المستند والوثيقة المولدة (قابلة للنسخ والتصدير)</span>
              {resultText && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleCopy}
                    className="p-1 px-2.5 bg-gray-950 border border-gray-800 hover:border-blue-500 text-blue-400 text-[10px] rounded transition cursor-pointer font-bold shrink-0"
                  >
                    {copiable ? 'تم النسخ!' : '📋 كوبي النص كامل'}
                  </button>
                  <button
                    onClick={downloadCreatorPDF}
                    className="p-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] rounded transition cursor-pointer font-bold shrink-0 flex items-center gap-1 shadow-md"
                  >
                    <Download className="w-2.5 h-2.5 text-white" />
                    <span>تنزيل PDF فوري 📥</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-1 px-2.5 bg-gray-950 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white text-[10px] rounded transition cursor-pointer font-bold shrink-0 flex items-center gap-1"
                  >
                    <Printer className="w-2.5 h-2.5" />
                    <span>طباعة</span>
                  </button>
                </div>
              )}
            </div>

            <div id="creator-print-area" className="bg-slate-900 border border-gray-850 rounded-xl p-5 sm:p-6 text-xs text-gray-300 leading-7 text-right select-text min-h-[360px] text-justify whitespace-pre-wrap font-sans">
              {resultText ? (
                <div className="space-y-4 select-all">
                  <p className="font-sans text-gray-250 pr-1 leading-8">{resultText}</p>
                </div>
              ) : (
                <div className="py-24 text-center text-gray-600 flex flex-col items-center justify-center gap-4 select-none">
                  <FileText className="w-12 h-12 text-gray-800 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-400">أي مستند ببالك، بابل تلخصه وتصيغه بثوانٍ</h4>
                    <p className="text-sm text-gray-500 mt-1">اكتب موجهك التفصيلي ودير بالنا على البيانات والتقارير.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
