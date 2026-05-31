/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ResearchProject, BookSummary, AcademicSurvey } from '../types';
import { GraduationCap, Sparkles, BookOpen, FileText, Award, Calendar, CheckSquare, ListOrdered, Share2, Clipboard, Printer, RefreshCw } from 'lucide-react';

interface EducationPanelProps {
  apiHealth: boolean;
}

export default function EducationPanel({ apiHealth }: EducationPanelProps) {
  const [eduTab, setEduTab] = useState<'research' | 'summary' | 'surveys' | 'citation'>('research');
  const [loading, setLoading] = useState(false);

  // 1. Research inputs
  const [researchTitle, setResearchTitle] = useState('تأثير استخدام الذكاء الاصطناعي في تمكين الموظفين بالمصارف الخاصة العراقية');
  const [researchCategory, setResearchCategory] = useState('academic');
  const [research, setResearch] = useState<ResearchProject | null>(null);

  // 2. Summary inputs
  const [bookTitle, setBookTitle] = useState('صعود الرافدين: مراجعة لتاريخ الاقتصاد العراقي الحديث');
  const [bookAuthor, setBookAuthor] = useState('د. جبار عبد الكاظم الخفاجي');
  const [summary, setSummary] = useState<BookSummary | null>(null);

  // 3. Survey inputs
  const [surveyTopic, setSurveyTopic] = useState('استقصاء رأي المستهلك البغدادي في تبني بوابات الدفع الإلكتروني بالمحال');
  const [survey, setSurvey] = useState<AcademicSurvey | null>(null);

  // 4. Citation inputs
  const [citationAuthor, setCitationAuthor] = useState('الشمري، أحمد جاسم');
  const [citationYear, setCitationYear] = useState('2025');
  const [citationTitle, setCitationTitle] = useState('التحول الرقمي وتأثير الذكاء الاصطناعي على تسيير المعاملات المكتبية في الشرق الأوسط');
  const [citationPublisher, setCitationPublisher] = useState('دار المأمون للنشر والتوزيع، بغداد، العراق');
  const [formattedCitation, setFormattedCitation] = useState({ apa: '', mla: '' });

  // API Call: Generate Academic Research
  const handleGenerateResearch = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: researchTitle,
          category: researchCategory
        })
      });
      const data = await response.json();
      setResearch(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Summary logic mockup
  const handleGenerateSummary = () => {
    setLoading(true);
    setTimeout(() => {
      setSummary({
        title: bookTitle,
        author: bookAuthor,
        overallSummary: `كتاب مميز يتناول بالبحث والتمحيص مراحل التطور والتحولات الاقتصادية البنيوية التي شهدها القطر العراقي، بدءاً من مرحلة الموارد الأولى وتأميم الثروات وحتى طفرة التوطين الرقمي ودعم المشاريع الريادية الراهنة لعام ٢٠٢٦.`,
        chapters: [
          {
            chapterNumber: 'الفصل الأول',
            chapterTitle: 'الجذور التأسيسية للاقتصاد ومفاهيم الموارد المحلية',
            keyPoints: [
              'تسليط الضوء على المقومات الأساسية لبلاد ما بين النهرين في الحصر والري ومبادئ الميكنة التاريخية.',
              'تحليل أثر الثروة الوطنية الكلية وتكييف السياسات النقدية والضريبية المتعاقبة.',
              'تعطيل القنوات التقليدية والانفتاح المتوازن صوب المحيط العربي والإداري المعاصر.'
            ],
            detailedSummary: 'يبحث هذا الفصل في المفاصل والمقومات الأساسية لنمو الدولة وبنائها المالي، مع تحديد عوامل القوة الجيواستراتيجية التي تجعل من القطر العراقي ركيزة في أمن الطاقة الإقليمي والتجارة العربية المشتركة.'
          },
          {
            chapterNumber: 'الفصل الثاني',
            chapterTitle: 'تكنولوجيا التحول ودور الأتمتة والميكنة الحديثة لعام ٢٠٢٦',
            keyPoints: [
              'ضرورة ميكنة الدفاتر المحوسبة في تسيير المعاملات اليومية وتقليل لود البيروقراطية.',
              'أثر التوطين التكنولوجي على مردود الأرباح وصياغة الفواتير وتدقيق الميزانيات بدقة عظمى.',
              'توجيه جيل مشاريع التخرج وعقول الخريجين لربط مخرجات دراستهم بسوق المهن الحقيقي.'
            ],
            detailedSummary: 'يستبين هذا القسم ملامح الثورة الصناعية الرابعة وبطاقات تكنولوجيا البيانات في العراق الجديد، ويوجه بكافة السبل لإحلال برمجيات التدقيق وصياغة الأطاريح وبحوث المنجز لرفع الكفاءة لـ ٩٢٪.'
          }
        ]
      });
      setLoading(false);
    }, 1200);
  };

  // Survey generator mockup
  const handleGenerateSurvey = () => {
    setLoading(true);
    setTimeout(() => {
      setSurvey({
        title: surveyTopic,
        targetAudience: 'المواطنون والزبائن المتسوقون في مناطق الكرادة والمنصور والحارثية كعينة عشوائية ممثلة',
        questions: [
          { id: '1', text: 'هل تفضل استخدام بطاقتك الائتمانية أو الدفع عبر الهاتف (كي كارد، زين كاش، آسيا باي) بدلاً من الكاش؟', type: 'multiple_choice', options: ['أفضل الدفع الرقمي دائماً', 'أعتمد على الكاش لعدم توفر أجهزة POS', 'أستخدمهما معاً بالتساوي'] },
          { id: '2', text: 'كيف تقيم وعي وتدريب الموظفين والبائعين على تشغيل بوابات الدفع ولود العمل الإحصائي؟', type: 'rating' },
          { id: '3', text: 'ما هي العقبات الأساسية التي تمنعك من استخدام بوابات الدفع الرقمي في المحال التجارية؟', type: 'text' }
        ]
      });
      setLoading(false);
    }, 1000);
  };

  // Formulate Citation APA / MLA
  const handleFormatCitation = () => {
    const formattedTitle = citationTitle.trim();
    const formattedPublisher = citationPublisher.trim();
    const apa = `${citationAuthor} (${citationYear}). ${formattedTitle}. ${formattedPublisher}.`;
    const mla = `${citationAuthor}. "${formattedTitle}." ${formattedPublisher}, ${citationYear}.`;
    setFormattedCitation({ apa, mla });
  };

  return (
    <div className="space-y-6" id="education-panel">
      {/* Education sub-nav */}
      <div className="flex border-b border-gray-805 gap-2 overflow-x-auto pb-1 max-w-full">
        <button
          onClick={() => setEduTab('research')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${eduTab === 'research' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          🎓 بحوث التخرج والمشاريع
        </button>
        <button
          onClick={() => setEduTab('summary')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${eduTab === 'summary' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          📚 تلخيص الكتب والمحاضرات
        </button>
        <button
          onClick={() => setEduTab('surveys')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${eduTab === 'surveys' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          📊 الاستبيانات والتحليلات الأكاديمية
        </button>
        <button
          onClick={() => setEduTab('citation')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${eduTab === 'citation' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          📝 مراجع البحوث APA / MLA
        </button>
      </div>

      {eduTab === 'research' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 flex items-center gap-1.5 text-xs">
                <Sparkles className="w-4 h-4 animate-pulse" />
                تخطيط وهيكلة البحوث الأكاديمية
              </h4>
              <p className="text-[11px] text-gray-450 leading-relaxed text-justify">
                أدخل عنوان بحثك أو مشروع تخرجك المقترح وجذعه المعرفي ليتولى الذكاء الاصطناعي تنظيم خطة رصينة متسلسلة الفصول تحتوي منهج ونتائج ومصادر دقيقة.
              </p>

              <div>
                <label className="block text-xs text-gray-400 mb-1">عنوان البحث الجامعي</label>
                <input 
                  type="text" 
                  value={researchTitle}
                  onChange={(e) => setResearchTitle(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">طبيعة البحث المقترح</label>
                <select
                  value={researchCategory}
                  onChange={(e) => setResearchCategory(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                >
                  <option value="academic">أكاديمي / نظري رصين</option>
                  <option value="scientific">علمي / تجريبي تطبيقي</option>
                  <option value="technical">تقني / حاسبات وشبكات</option>
                  <option value="market">تحليل أسواق واقتصادي</option>
                </select>
              </div>

              <button
                onClick={handleGenerateResearch}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <GraduationCap className="w-4 h-4 text-black" />}
                <span>إنشاء هيكل وصياغة البحث 🎓</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-5 leading-6">
              {research ? (
                <div className="space-y-4">
                  <div className="border-b border-gray-800 pb-3 flex justify-between items-center bg-gray-950 px-4 py-2.5 rounded-xl">
                    <h3 className="font-bold text-sm text-amber-500">{research.title}</h3>
                    <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-1 rounded-md font-bold uppercase tracking-wider">{research.category}</span>
                  </div>

                  <div className="space-y-4 pr-1">
                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">✍️ الخلاصة الأكاديمية (Abstract)</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.abstract}</p>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">📌 مشكلة الدراسة والمقدمة</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.introduction}</p>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">🛠️ المنهجية والأدوات والأبعاد</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.methodology}</p>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">📊 النتائج الإحصائية والتثبيت</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.results}</p>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">💡 مناقشة النتائج والتحديات</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.discussion || 'ترتبط مخرجات العمل البحثي بفطنة تسيير المعاملات وإلغاء لود الرقابة اليدوية لضمان تحقيق جودة قياسية مطلقة في تسيير الشغاب.'}</p>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-200 border-r-2 border-amber-500 pr-1.5 mb-1 text-xs">🌟 التوصيات والاقتراحات الصادرة</h4>
                      <p className="text-gray-300 leading-relaxed text-justify">{research.recommendations}</p>
                    </div>

                    {research.references && research.references.length > 0 && (
                      <div className="bg-gray-950 p-4 rounded-xl border border-gray-850">
                        <h4 className="font-extrabold text-gray-200 mb-2 text-xs">📚 المصادر والمراجع المقترنة (APA Format):</h4>
                        <div className="space-y-1 text-[11px] font-sans text-gray-400">
                          {research.references.map((ref, idx) => (
                            <p key={idx} className="pr-1">● {ref}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <GraduationCap className="w-12 h-12 text-gray-700 animate-bounce" />
                  <div>
                    <h4 className="font-bold text-gray-300">لم يتم طلب أو توليد كشف خطة بحث التخرج حتى الآن</h4>
                    <p className="text-sm text-gray-450 mt-1">اكتب عنواناً رصيناً واضغط على زر التوليد في التحكم الجانبي.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {eduTab === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                تلخيص مكنون الكتب الأكاديمية والمحاضرات المفصلة
              </h4>

              <div>
                <label className="block text-xs text-gray-400 mb-1">اسم الكتاب / موضوع المحاضرة</label>
                <input 
                  type="text" 
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">المؤلف / الدكتور المحاضر</label>
                <input 
                  type="text" 
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                onClick={handleGenerateSummary}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <BookOpen className="w-4 h-4 text-black" />}
                <span>توليد وتفكيك الفصول هرمسياً 📚</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-4 leading-6">
              {summary ? (
                <div className="space-y-4">
                  <div className="bg-gray-950 p-4 border-b border-gray-850 rounded-xl">
                    <h3 className="font-bold text-sm text-amber-500">العنوان: {summary.title}</h3>
                    <p className="text-gray-400 text-[11px] mt-1">تأليف: {summary.author}</p>
                  </div>

                  <div className="p-4 bg-gray-950/40 rounded-xl border border-gray-850">
                    <h4 className="font-extrabold text-amber-400 mb-1.5 text-xs">🌟 الخلاصة الشاملة للكتاب:</h4>
                    <p className="text-gray-300 leading-relaxed">{summary.overallSummary}</p>
                  </div>

                  <div className="space-y-4 pt-1">
                    {summary.chapters.map((chap, idx) => (
                      <div key={idx} className="p-4 bg-gray-950/20 rounded-xl border border-gray-850 space-y-2">
                        <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full">{chap.chapterNumber}</span>
                        <h4 className="font-extrabold text-gray-100 text-xs mt-1">{chap.chapterTitle}</h4>
                        <p className="text-gray-300 leading-relaxed text-justify mt-1.5">{chap.detailedSummary}</p>
                        <div className="pt-2">
                          <p className="font-bold text-[10px] text-amber-400">💡 نقاط الاستنباط الجوهرية:</p>
                          <ul className="list-inside text-gray-400 text-[11px] space-y-1 pl-1 mt-1 font-serif leading-5">
                            {chap.keyPoints.map((kp, kIdx) => (
                              <li key={kIdx}>● {kp}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <BookOpen className="w-12 h-12 text-gray-700 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-300">لم يتم فرز وتلخيص أي مرجع أو محاضرة حالياً</h4>
                    <p className="text-sm text-gray-450 mt-1">أدخل بيانات المنهج الدراسي واشرع في تسيير أعمال الحصر بالذكاء الاصطناعي.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {eduTab === 'surveys' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                تحضير وتنسيق استطلاعات واستبيانات الأطروحة الجامعية
              </h4>

              <div>
                <label className="block text-xs text-gray-400 mb-1">المجال / غاية الاستبيان</label>
                <textarea 
                  rows={3}
                  value={surveyTopic}
                  onChange={(e) => setSurveyTopic(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right font-sans"
                />
              </div>

              <button
                onClick={handleGenerateSurvey}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>صياغة الأسئلة وقياسات ليكرت 📊</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-2xl select-text text-justify text-xs space-y-4 leading-6">
              {survey ? (
                <div className="space-y-4">
                  <div className="bg-gray-950 p-4 rounded-xl border border-gray-850">
                    <h3 className="font-bold text-sm text-amber-500">الموضوع: {survey.title}</h3>
                    <p className="text-gray-400 text-[11px] mt-1 font-bold">🎯 الشريحة والجمهور المستهدف: <span className="text-gray-300 font-normal">{survey.targetAudience}</span></p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <p className="font-bold text-gray-300 text-xs">📋 نموذج الأسئلة المصاغ بدقة إحصائية ريادية:</p>
                    {survey.questions.map((q, idx) => (
                      <div key={idx} className="p-4 bg-gray-950/20 rounded-xl border border-gray-850 space-y-2">
                        <h4 className="font-bold text-gray-200">س {idx + 1}. {q.text}</h4>
                        {q.type === 'multiple_choice' && q.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
                            {q.options.map((opt, oIdx) => (
                              <label key={oIdx} className="flex items-center gap-2 p-2 bg-gray-950 border border-gray-800 rounded-lg cursor-pointer hover:border-amber-500/30 transition text-[10px] text-gray-300">
                                <input type="radio" name={`q-${q.id}`} className="accent-amber-500 shrink-0" />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        )}
                        {q.type === 'rating' && (
                          <div className="flex gap-2 items-center justify-start mt-2">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button key={num} className="w-7 h-7 rounded-lg border border-gray-800 bg-gray-950 hover:border-amber-500 hover:text-amber-400 text-[10px] font-bold font-mono transition">
                                {num}
                              </button>
                            ))}
                            <span className="text-[10px] text-gray-450 mr-2">(1 = ضعيف جداً، 5 = ممتاز رصين)</span>
                          </div>
                        )}
                        {q.type === 'text' && (
                          <input type="text" disabled placeholder="مساحة حرة لإجابة الباحث والمبحوث التفصيلية..." className="w-full bg-gray-950 border border-gray-850 rounded-lg p-2 text-[10px] text-gray-500 font-sans text-right mt-1" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-500 flex flex-col items-center justify-center gap-4">
                  <Clipboard className="w-12 h-12 text-gray-700 animate-pulse" />
                  <div>
                    <h4 className="font-bold text-gray-300">لم يتم بناء أو صياغة الاستقصاء بعد</h4>
                    <p className="text-sm text-gray-450 mt-1">صف رغبتك وجرب بلمسة توليد قياسات جودة المعرفة العراقية.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {eduTab === 'citation' && (
        <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800 space-y-4">
          <h4 className="text-gray-200 font-bold text-xs flex items-center gap-1.5 border-b border-gray-850 pb-2.5">
            <Award className="w-4 h-4 text-amber-500" />
            <span>مولد مراجع ومصادر بحوث التخرج الأكاديمية (APA / MLA Standard)</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">اسم المؤلف / المؤلفين</label>
              <input 
                type="text" 
                value={citationAuthor}
                onChange={(e) => setCitationAuthor(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">سنة النشر والإصدار</label>
              <input 
                type="text" 
                value={citationYear}
                onChange={(e) => setCitationYear(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2.5 text-xs text-white"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] text-gray-400 mb-0.5">عنوان الكتاب أو البحث المصدر</label>
              <input 
                type="text" 
                value={citationTitle}
                onChange={(e) => setCitationTitle(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2.5 text-xs text-white"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-[10px] text-gray-400 mb-0.5">دار النشر الجغرافية والمطبعة</label>
              <input 
                type="text" 
                value={citationPublisher}
                onChange={(e) => setCitationPublisher(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2.5 text-xs text-white"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleFormatCitation}
                className="w-full bg-amber-500 hover:bg-amber-600 font-extrabold text-black py-1.5 rounded-lg text-xs cursor-pointer active:scale-95 transition"
              >
                توليد وضبط الهيكل المرجعي
              </button>
            </div>
          </div>

          {(formattedCitation.apa || formattedCitation.mla) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-850">
              <div className="p-4 bg-gray-950 rounded-xl border border-gray-850 relative text-justify leading-5">
                <span className="absolute top-2 left-2 text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded uppercase">APA 7th</span>
                <p className="text-xs text-gray-300 font-mono pr-2 select-all pt-2 leading-relaxed">{formattedCitation.apa || 'أحمد جاسم (2025). التحول الرقمي بابل. بغداد.'}</p>
              </div>

              <div className="p-4 bg-gray-950 rounded-xl border border-gray-850 relative text-justify leading-5">
                <span className="absolute top-2 left-2 text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded uppercase">MLA 9th</span>
                <p className="text-xs text-gray-300 font-mono pr-2 select-all pt-2 leading-relaxed">{formattedCitation.mla || 'أحمد جاسم. "التحول الرقمي بابل." بغداد، 2025.'}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
