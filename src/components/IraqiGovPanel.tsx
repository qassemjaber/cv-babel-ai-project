/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { IraqiGovDocument } from '../types';
import { FileText, Award, Calendar, CheckSquare, Printer, CheckCircle, Send, AlertCircle, RefreshCw, Download } from 'lucide-react';

interface IraqiGovPanelProps {
  apiHealth: boolean;
}

export default function IraqiGovPanel({ apiHealth }: IraqiGovPanelProps) {
  const [docType, setDocType] = useState<IraqiGovDocument['docType']>('official_letter');
  const [ministry, setMinistry] = useState('جمهورية العراق - وزارة التعليم العالي والبحث العلمي');
  const [department, setDepartment] = useState('دائرة الدراسات والتخطيط والمتابعة / قسم الشؤون الإدارية والمالية');
  const [subject, setSubject] = useState('أمر وزاري بتبسيط المعاملات الإدارية وتطبيقات الميكنة الذكية');
  const [details, setDetails] = useState('تقرر التوجيه بتسهيل مهام الطلبة الباحثين في الكليات كافّة، وتوطين التعاملات الإلكترونية لتقليل البيروقراطية بالتنسيق مع الجهات الأكاديمية والمهنية المختصة لعام ٢٠٢٦.');
  const [authorityName, setAuthorityName] = useState('أ. د. جبار عبد الكاظم الخفاجي');
  const [authorityTitle, setAuthorityTitle] = useState('المدير العام لدائرة الشؤون الأكاديمية والإدارية الأصيل');
  const [recipient, setRecipient] = useState('إلى / عمادات الكليات والأقسام العلمية المحترمين');
  
  const [loading, setLoading] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState<IraqiGovDocument | null>(null);

  const ministriesList = [
    'جمهورية العراق - وزارة التعليم العالي والبحث العلمي',
    'جمهورية العراق - وزارة التربية والتعليم',
    'جمهورية العراق - وزارة الداخلية',
    'جمهورية العراق - وزارة الصحة والبيئة',
    'جمهورية العراق - وزارة المالية والرقابة المالية',
    'جمهورية العراق - وزارة الاتصالات وتكنولوجيا المعلومات',
    'جمهورية العراق - الأمانة العامة لمجلس الوزراء الموقر'
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/iraqi_gov', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docType,
          ministry,
          subject,
          details,
          department,
          authorityName,
          authorityTitle,
          recipient
        })
      });
      const data = await response.json();
      setGeneratedDoc(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const downloadPDF = () => {
    const element = document.getElementById('iraqi-gov-print-area');
    if (!element) return;
    const opt = {
      margin:       [10, 10, 10, 10],
      filename:     `doc-iraqi-gov-${Date.now()}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    if ((window as any).html2pdf) {
      (window as any).html2pdf().from(element).set(opt).save();
    } else {
      window.print();
    }
  };

  return (
    <div className="space-y-6" id="iraqi-gov-panel">
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl">
        <h3 className="text-xl font-bold text-amber-400 mb-2 font-sans flex items-center gap-2">
          <span>🇮🇶</span> قسم المعاملات والمخاطبات الحكومية العراقية الرسمية
        </h3>
        <p className="text-sm text-gray-400">
          صمم أي كتاب رسمي، أمر إداري، مباشرة عمل، أو كتاب شكر متوافق مع الصياغة والضوابط القانونية المعاصرة لوزارات ومؤسسات الدولة العراقية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Configuration Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold mb-2">⚙️ إعدادات الصياغة الرسمية</h4>
            
            <div>
              <label className="block text-xs text-gray-400 mb-1">نوع المستند</label>
              <select 
                value={docType} 
                onChange={(e) => setDocType(e.target.value as IraqiGovDocument['docType'])}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="official_letter">✉️ كتاب رسمي خارجي</option>
                <option value="admin_order">📝 أمر إداري داخلي</option>
                <option value="job_application">💼 طلب تعيين مع ملخص</option>
                <option value="direct_letter">🚀 كتاب مباشرة عمل</option>
                <option value="thanks_letter">🌟 كتاب شكر وتقدير</option>
                <option value="official_appeal">📜 مخاطبة رسمية / تظلم</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">الجهة الحكومية / الوزارة</label>
              <select 
                value={ministry} 
                onChange={(e) => {
                  setMinistry(e.target.value);
                  if(e.target.value.includes('التعليم')) {
                    setDepartment('دائرة الدراسات والتخطيط والمتابعة / قسم الشؤون الإدارية والمالية');
                    setAuthorityName('أ. د. جبار عبد الكاظم الخفاجي');
                    setAuthorityTitle('المدير العام لدائرة الشؤون الأكاديمية والإدارية أصالةً');
                  } else if(e.target.value.includes('الداخلية')) {
                    setDepartment('مديرية الموارد البشرية والتدريب / قسم شؤون الرتب والأفراد');
                    setAuthorityName('اللويد الحقوقي سعدون كامل الجابري');
                    setAuthorityTitle('مدير الموارد البشرية العام في الوزارة وكالةً');
                  } else {
                    setDepartment('مكتب ممثل المدير والمستشار القانوني والفني');
                    setAuthorityName('أحمد محمد حسين السامرائي');
                    setAuthorityTitle('المدير الإداري المفوض');
                  }
                }}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                {ministriesList.map((m, idx) => (
                  <option key={idx} value={m}>{m.split(' - ')[1] || m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">الدائرة / القسم المصدر</label>
              <input 
                type="text" 
                value={department} 
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="مثال: مديرية الشؤون الإدارية"
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">الجهة الموجه إليها (المستلم)</label>
              <input 
                type="text" 
                value={recipient} 
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">موضوع الكتاب (م/ ...)</label>
              <input 
                type="text" 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">تفاصيل القرار / الحيثيات</label>
              <textarea 
                rows={3}
                value={details} 
                onChange={(e) => setDetails(e.target.value)}
                placeholder="اكتب التوجيهات أو ما تقرر في هذا الكتاب بلهجة إدارية بسيطة وسيتكفل الذكاء الاصطناعي بإعادتها فوراً بلغة قانونية معاصرة..."
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">اسم المسؤول الموقّع</label>
                <input 
                  type="text" 
                  value={authorityName} 
                  onChange={(e) => setAuthorityName(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">المنصب</label>
                <input 
                  type="text" 
                  value={authorityTitle} 
                  onChange={(e) => setAuthorityTitle(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold py-3 px-4 rounded-xl hover:opacity-90 active:scale-[0.98] transition duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  <span>جاري الصياغة والترميز الحكومي...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-black" />
                  <span>إنشاء الوثيقة بالذكاء الاصطناعي 🇮🇶</span>
                </>
              )}
            </button>

            {!apiHealth && (
              <div className="text-xs text-amber-500 bg-amber-500/10 p-2.5 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>تعمل المحاكاة الفائقة حالياً وسيتم صياغة المستند التفاعلي كمعاينة مهنية فاخرة للوزارة المحددة.</span>
              </div>
            )}
          </div>
        </div>

        {/* Paper Preview Column */}
        <div className="lg:col-span-8">
          <div className="sticky top-4">
            {/* Header controls for the paper */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
              <span className="text-xs text-gray-400 flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                ورق رسمي مرقَم - جاهز للطباعة الفورية والتصدير
              </span>
              <div className="flex gap-2">
                <button
                  onClick={downloadPDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition duration-200 cursor-pointer shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>تنزيل PDF فوري 📥</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="bg-gray-900 border border-gray-800 text-gray-300 hover:text-white px-3.5 py-1.5 rounded-lg flex items-center gap-2 text-xs transition duration-200 cursor-pointer font-bold"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-450" />
                  <span>طباعة 🖨️</span>
                </button>
              </div>
            </div>

            {/* Simulated Official Iraqi Government Paper Document */}
            <div id="iraqi-gov-print-area" className="bg-white text-gray-900 p-8 md:p-12 shadow-2xl rounded-2xl border-4 border-double border-gray-300 relative font-serif text-right overflow-hidden min-h-[842px] leading-relaxed select-text print:shadow-none print:border-none print:rounded-none">
              
              {/* Saladin Eagle Coat of Arms Emblem (Simulated CSS layout) */}
              <div className="flex justify-between items-center border-b-2 border-gray-900 pb-5 mb-6">
                
                {/* Government Right Header block */}
                <div className="text-right text-xs space-y-1 w-2/5 font-sans leading-snug">
                  <h5 className="font-bold text-sm text-gray-900">جمهورية العراق</h5>
                  <p className="font-bold text-gray-800">{generatedDoc ? generatedDoc.ministry : ministry}</p>
                  <p className="text-gray-700 text-[11px]">{generatedDoc ? generatedDoc.department : department}</p>
                </div>

                {/* Saladin Eagle Emblem center */}
                <div className="flex flex-col items-center justify-center w-1/5 scale-90">
                  <div className="w-12 h-14 bg-amber-600 rounded-t-full relative flex flex-col items-center justify-center border-2 border-gray-900 text-white font-bold shadow-sm">
                    {/* Eagle details */}
                    <span className="text-[10px] leading-none mb-0.5">الله</span>
                    <span className="text-[10px] leading-none mb-0.5">اكبر</span>
                    <div className="w-10 h-3 bg-black flex justify-around items-center rounded-sm text-[8px] scale-90">
                      <span className="text-red-500">●</span>
                      <span className="text-white">●</span>
                      <span className="text-emerald-500">●</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-sans font-bold text-gray-600 mt-1 uppercase tracking-wide">IQ GOV</span>
                </div>

                {/* Government Left Metadata block */}
                <div className="text-left text-xs space-y-1 w-2/5 font-mono text-[11px]">
                  <p><span className="font-bold">العـدد:</span> {generatedDoc ? generatedDoc.referenceNumber : `م.خ / ٧ / ${Math.floor(2500 + Math.random() * 5000)}`}</p>
                  <p><span className="font-bold">التـاريخ:</span> {generatedDoc ? generatedDoc.dateGregorian : '31 أيار 2026'}</p>
                  <p><span className="font-bold">الموافق:</span> {generatedDoc ? generatedDoc.dateHijri : '16 ذو الحجة ١٤٤٧ هـ'}</p>
                </div>
              </div>

              {/* Watermark in background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
                <div className="w-96 h-96 border-[16px] border-amber-600 rounded-full flex items-center justify-center text-8xl font-black font-sans rotate-45 text-amber-600">
                  بـابــل
                </div>
              </div>

              {/* Recipient */}
              <div className="text-start mb-6 pr-4 border-r-4 border-gray-900">
                <h3 className="font-extrabold text-base text-gray-900">
                  {generatedDoc ? generatedDoc.recipient : recipient}
                </h3>
                <p className="text-sm font-bold text-gray-700 mt-1">الموضوع / {generatedDoc ? generatedDoc.subject : `م / ${subject}`}</p>
              </div>

              {/* Greeting */}
              <div className="mb-4 pr-1">
                <p className="font-bold text-gray-800 text-sm">السلام عليكم ورحمة الله وبركاته...</p>
              </div>

              {/* Body Content */}
              <div className="text-justify text-sm text-gray-800 leading-8 px-2 font-serif pr-1 whitespace-pre-wrap min-h-[220px]">
                {generatedDoc ? generatedDoc.body : (
                  `بناءً على الصلاحيات القانونية المخوّلة إلينا طبقاً لأحكام القوانين الوزارية السارية، وتوطيداً لأواصر الرقابة التكنولوجية المتقدمة لعام ٢٠٢٦، وإلحاقاً بكتبنا ذوات الأعداد والتواريخ الصادرة تفادياً للتأخير الإداري والبيروقراطية المفرطة في دوائرنا:

تقرر وبشكل فوري وعاجل العمل بالإجراءات التالية والتحقق من التزام كافة منسوبينا ومراجعنا بها:
١. تفعيل ودمج حزمة منصة "CV BABEL AI" كشريك رقمي معتمد لتبسيط صياغة المعاملات والمستندات بأسلوب ميكنة ذكي يضمن تسيير العمل الفوري.
٢. إلغاء الأطر الورقية المكررة واستدامة التحول التدريجي صوب التحويل والدمج المؤتمت في شعب ومراكز الموارد البشرية والتوظيف كافّة.
٣. تقديم التسهيلات الفنية للطلبة الباحثين في مشاريع وبحوث التخرج العراقية ومتابعة كشف المبيعات وإصدار الفواتير مع حساب الأرباح والخسائر.

لذا يرجى مراجعة التعليمات بمسؤولية تامة، وأخذ ما يلزم بصدده والعمل بموجبه والتبليغ الفوري بنسب ومؤشرات الإنجاز الدقيقة لدينا.`
                )}
              </div>

              {/* Closing */}
              <div className="text-center my-6">
                <p className="font-extrabold text-gray-800 text-sm">{generatedDoc ? generatedDoc.closingStatement : 'مع التقدير والاعتزاز والعمل بموجبه...'}</p>
              </div>

              {/* Signature area */}
              <div className="flex justify-between items-end mt-12 mb-8 px-6">
                {/* Official Stamp */}
                <div className="w-28 h-28 border-4 border-red-500/50 rounded-full flex flex-col items-center justify-center text-center text-red-500/70 font-sans text-[8px] font-bold rotate-12 relative border-dashed p-1">
                  <div className="border border-red-500/30 rounded-full w-full h-full flex flex-col items-center justify-center p-0.5">
                    <span className="font-bold uppercase tracking-wide">الخاتم الرسمي الموحد</span>
                    <span className="font-bold text-[9px] my-0.5">جمهورية العراق</span>
                    <span className="text-[7px] text-red-500/40">صادر عن الأمانة العامة</span>
                  </div>
                </div>

                {/* Signee authority */}
                <div className="text-center w-80">
                  <div className="font-sans italic text-gray-400 mb-2 font-light text-xs">
                    (توقيـع رسمي رقمـي مشفـر)
                  </div>
                  <h4 className="font-extrabold text-sm text-gray-900">
                    {generatedDoc ? generatedDoc.authorityName : authorityName}
                  </h4>
                  <p className="text-xs text-gray-700 font-bold mt-1">
                    {generatedDoc ? generatedDoc.authorityTitle : authorityTitle}
                  </p>
                </div>
              </div>

              {/* Bottom bar: Barcode & CC list */}
              <div className="border-t border-gray-400 pt-4 flex flex-col md:flex-row justify-between items-start text-right text-[10px] text-gray-500 font-sans mt-8 uppercase tracking-tight gap-4">
                
                {/* Copy to list */}
                <div className="w-full md:w-3/5 space-y-0.5 text-[9px]">
                  <p className="font-bold text-gray-700">نسخة وعين منه لغرض المعاينة والمطابقة إلى /</p>
                  {generatedDoc ? generatedDoc.copyTo.map((cc, i) => (
                    <p key={i} className="pr-1 text-gray-600">● {cc}</p>
                  )) : (
                    <>
                      <p className="pr-1 text-gray-600">● مكتب معالي السيد الوزير المحترم - للعلم والاطلاع والتبليغ المباشر.</p>
                      <p className="pr-1 text-gray-600">● الأمانة العامة لمجلس الوزراء - لمتابعة الميكنة في تسيير المعاملات.</p>
                      <p className="pr-1 text-gray-600">● قسم الرقابة والتنسيق المالي والإداري الداخلي.</p>
                      <p className="pr-1 text-gray-600">● السجلات الصادرة والملف العام الدائم.</p>
                    </>
                  )}
                </div>

                {/* Digital Barcode and Security Verification */}
                <div className="w-full md:w-2/5 flex flex-col items-center md:items-end justify-center self-end">
                  <div className="h-6 w-32 bg-gray-900 text-white flex items-center justify-around font-mono tracking-widest text-[9px] px-1 font-bold rounded-sm border-2 border-black">
                    ||||| | | ||||| | ||
                  </div>
                  <span className="text-[8px] font-mono text-gray-400 mt-1">IQ-GOV-{generatedDoc ? generatedDoc.barcodeValue : '998240-BABEL-AI'}</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
