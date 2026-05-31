/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CVData, InterviewMessage } from '../types';
import { User, Briefcase, FileText, Send, Sparkles, Star, Award, ChevronRight, MessageSquare, ShieldCheck, Mail, Phone, MapPin, Printer, RefreshCw, Download } from 'lucide-react';

interface CVPanelProps {
  apiHealth: boolean;
}

export default function CVPanel({ apiHealth }: CVPanelProps) {
  // Tabs: 'cv' | 'analyzer' | 'interview' | 'linkedin'
  const [subTab, setSubTab] = useState<'cv' | 'analyzer' | 'interview' | 'linkedin'>('cv');
  
  // CV State
  const [cv, setCv] = useState<CVData>({
    fullName: 'أحمد علي عبد الحسين',
    jobTitle: 'مهندس برمجيات ونظم ذكية',
    email: 'ahmed.ali@cvbabel.ai',
    phone: '+964 771 234 5678',
    address: 'العراق، البصرة - العشار',
    website: 'linkedin.com/in/ahmed-ali',
    summary: 'مهندس ومبرمج متمكن ذو خبرة ممتازة بتصميم الواجهات البرمجية وبناء المعاملات الرقمية الفعالة. أطمح لقيادة التحول التكنولوجي في كبريات الشركات العراقية والعربية.',
    skills: ['التطوير بلغة TypeScript & React', 'تصميم قواعد البيانات SQL / Firestore', 'صياغة المستندات الرسمية وإدارة المشاريع', 'التفكير الاستراتيجي والذكاء التحليلي', 'مهارات التفاوض الإداري والعمل الجماعي'],
    languages: ['العربية (اللغة الأم)', 'الإنجليزية (مستوى متقدم مهنياً)'],
    education: [
      {
        school: 'جامعة البصرة - كلية الهندسة',
        degree: 'بكالوريوس هندسة الحاسبات والبرمجيات',
        graduationDate: '2024',
        grade: 'معدل جيد جداً عالي (٨٤.٥%)'
      }
    ],
    experience: [
      {
        company: 'شركة بابل للحلول الرقمية وتسيير الأعمال',
        position: 'مهندس واجهات برمجية جونيور',
        startDate: '2024-06',
        endDate: 'Present',
        description: 'المساهمة في بناء وتطوير ٤ بوابات رقمية ذكية سهلت معاملات أكثر من ١٢ ألف مستخدم دوري، وتصميم نظم تحليل البيانات لتقليل زمن حصر الملفات.'
      },
      {
        company: 'مكتب تكنولوجيا المعلومات والإنترنت الوطني',
        position: 'متدرب تقني ومساعد مبيعات مخازن',
        startDate: '2023-07',
        endDate: '2023-09',
        description: 'إدارة قواعد بيانات المخزون وتصميم تقارير مبيعات إلكترونية دورية ساهمت في ميكنة تتبع الأجهزة والمعدات وصياغة عروض الأسعار.'
      }
    ],
    templateColor: 'amber'
  });

  const [experienceSummary, setExperienceSummary] = useState('خبرة سنتين في بناء تطبيقات الويب وإدارة قواعد البيانات لشركات ريادية');
  const [skillsText, setSkillsText] = useState('React, Node.js, SQL, الميكنة الرقمية، صياغة تقارير');
  const [loading, setLoading] = useState(false);

  // Analysis Result
  const [analysis, setAnalysis] = useState<{
    score: number;
    positives: string[];
    improvements: string[];
    jobMatches: { title: string; company: string; location: string }[];
  } | null>(null);

  // Cover Letter and LinkedIn
  const [coverLetter, setCoverLetter] = useState('');
  const [linkedInBio, setLinkedInBio] = useState('');

  // Interview state
  const [interviewMessages, setInterviewMessages] = useState<InterviewMessage[]>([
    {
      id: 'init',
      role: 'interviewer',
      text: 'أهلاً بك زميلي في المقابلة الافتراضية التفاعلية لـ CV BABEL AI. السيرة الذاتية مالتك تبشر بخير. سولفلي باختصار، شلون تكدر مهاراتك الهندسية تطور الأداء والإنتاجية ببنك بغداد أو شركة الاتصالات مالتنا؟',
      timestamp: '00:00'
    }
  ]);
  const [userInputMessage, setUserInputMessage] = useState('');

  // Generate CV AI
  const handleGenerateCVAI = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cv.fullName,
          jobTitle: cv.jobTitle,
          skills: skillsText,
          experienceSummary
        })
      });
      const data = await response.json();
      setCv({ ...cv, ...data });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Analyze Resume Function
  const handleAnalyzeResume = () => {
    setLoading(true);
    setTimeout(() => {
      setAnalysis({
        score: 88,
        positives: [
          'الهيكل التنظيمي واضح ومقروء رقمياً ATS بامتياز.',
          'تنوع ممتاز بين المهارات التقنية العالية والمهارات الناعمة الشخصية.',
          'الخبرات العملية مرتبة تنازلياً وتلامس أهم بنود تسيير الأعمال ولغة العراق الإدارية.'
        ],
        improvements: [
          'يُستحسن دمج لغة الأرقام في الخبرة الأولى (مثال: زيادة الأداء بنسبة ٣٠%).',
          'الروابط المهنية والـ Portfolio يحتاج إلى تنسيق مخصص ليجذب لجان التقييم الموقرة.',
          'تفصيل المشاريع الأكاديمية ومواضيع بحوث التخرج يرفع من موثوقية السيرة لحديثي التخرج.'
        ],
        jobMatches: [
          { title: 'مطور برمجيات واجهات أول', company: 'شركة زين العراق للاتصالات', location: 'بغداد - الجادرية' },
          { title: 'أخصائي بيانات وحساب كلف', company: 'مصرف بغداد التجاري الموقر', location: 'البصرة - شارع الوفود' },
          { title: 'مهندس جودة وتسيير أنظمة', company: 'شركة آسيا سيل لشبكات الاتصال', location: 'السليمانية / أربيل' }
        ]
      });
      setLoading(false);
    }, 1200);
  };

  // Generate Cover Letter & LinkedIn Bio
  const handleGenerateLinkedInAndLetter = () => {
    setLoading(true);
    setTimeout(() => {
      setCoverLetter(`إلى / إدارة الموارد البشرية والتعيينات المحترمين

م/ طلب ترشيح لوظيفة ${cv.jobTitle}

السلام عليكم ورحمة الله وبركاته...

بمزيد من الشغف والامتنان، أتقدم إليكم بطلب التوظيف والترشيح هذا لشغل منصب ${cv.jobTitle} المشمول بإعلانكم الموقر. بصفتي مهندس ومتخصص بـ ${cv.fullName}، أمتلك خبرات عملية وأكاديمية متكاملة تتركز في إيجاد وتطوير الحلول التقنية المتمكنة وتبسيط بيئات التخطيط وقواعد البيانات كما يظهر بوضوح في وثائق المنجز الخاصة بي.

لقد ساهمت خلال فترات عملي السابقة في شركة بابل وغيرها في دمج أنظمة رقمية مبتكرة رفعت من جودة أداء تكنولوجيا تسيير المعاملات بمستويات تصاعدية ممتازة. أنا كلي ثقة بأن المزاوجة بين شغفي التقني وقدرتي العالية على الصياغة والتفاني والعمل بروح الفريق الواحد العراقي ستشكل عوناً ورافداً رصيناً لمؤسستكم.

شاكراً لكم حسن الاهتمام والاستماع، ومتطلعاً لحوار المقابلة قريباً.

مع فائق التقدير والاحترام،
أحمد علي عبد الحسين`);

      setLinkedInBio(`📌 ${cv.jobTitle} | شغف رقمي متصاعد ومكننة أعمال ذكية
💡 أساعد الشركات والمؤسسات على ميكنة عملياتها الرقمية وبناء الواجهات المتمكنة وتدقيق مخرجات الإكسل والكتب الرسمية بدقة تفوق التوقعات.
🎓 بكالوريوس في هندسة النظم من الكليات العراقية بتقدير ممتاز وتطوير رصين.
💼 باحث ومطور ومشارك مستديم في مشاريع وبحوث التبرع وتحليل المبيعات. ديروا بالكم على البيانات!`);
      setLoading(false);
    }, 1000);
  };

  // Interview response send
  const handleSendInterviewMessage = async () => {
    if (!userInputMessage.trim()) return;
    const userMsg: InterviewMessage = {
      id: Math.random().toString(),
      role: 'candidate',
      text: userInputMessage,
      timestamp: new Date().toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })
    };
    
    const nextMessages = [...interviewMessages, userMsg];
    setInterviewMessages(nextMessages);
    setUserInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          jobTitle: cv.jobTitle
        })
      });
      const data = await response.json();
      
      setInterviewMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'interviewer',
          text: data.text,
          timestamp: new Date().toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const element = document.getElementById('cv-print-area');
    if (!element) return;
    const opt = {
      margin:       [8, 10, 8, 10],
      filename:     `${cv.fullName || 'cv'}-babel.pdf`,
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
    <div className="space-y-6" id="cv-panel">
      {/* Sub tabs in golden style */}
      <div className="flex border-b border-gray-805 gap-2 overflow-x-auto pb-1 max-w-full">
        {[
          { id: 'cv', label: '💼 منشئ ومحرر السيرة الذاتية' },
          { id: 'analyzer', label: '📊 تحليل السيرة وفرص العمل' },
          { id: 'interview', label: '💬 محاكاة المقابلات الحقيقية' },
          { id: 'linkedin', label: '📝 Cover Letter & LinkedIn' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as any)}
            className={`py-2.5 px-4 font-bold text-xs shrink-0 rounded-t-xl transition duration-200 cursor-pointer ${subTab === tab.id ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white hover:bg-gray-900/50'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'cv' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Editor Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-2 flex items-center gap-1 text-sm">
                <Sparkles className="w-4 h-4" />
                توليد وضبط السيرة بالذكاء الاصطناعي
              </h4>

              <div>
                <label className="block text-xs text-gray-400 mb-1">الاسم الثلاثي واللقب</label>
                <input 
                  type="text"
                  value={cv.fullName}
                  onChange={(e) => setCv({ ...cv, fullName: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">المسمى الوظيفي المستهدف</label>
                <input 
                  type="text"
                  value={cv.jobTitle}
                  onChange={(e) => setCv({ ...cv, jobTitle: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">ملخص موجز لخبراتك (AI Prompt)</label>
                <textarea 
                  rows={2}
                  value={experienceSummary}
                  onChange={(e) => setExperienceSummary(e.target.value)}
                  placeholder="مثال: سنتين بمجال تكنولوجيا المعلومات والمخازن مع مبيعات وحلول فواتير..."
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none text-right"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">المهارات والتقنيات (مفصولة بفاصلة)</label>
                <input 
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                />
              </div>

              <button
                onClick={handleGenerateCVAI}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1"
              >
                {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>تحسين السيرة وتثبيتها بالترزيم الذكي ✨</span>
              </button>

              <hr className="border-gray-800 my-2" />

              <h5 className="text-gray-300 font-bold text-xs mb-2">🛠️ تعديل بيانات التواصل والمعلومات يدويًا</h5>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-gray-400 mb-0.5">البريد الإلكتروني</label>
                  <input 
                    type="text" 
                    value={cv.email} 
                    onChange={(e) => setCv({ ...cv, email: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 mb-0.5">رقم الهاتف</label>
                  <input 
                    type="text" 
                    value={cv.phone} 
                    onChange={(e) => setCv({ ...cv, phone: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 mb-0.5">العنوان الحالي</label>
                <input 
                  type="text" 
                  value={cv.address} 
                  onChange={(e) => setCv({ ...cv, address: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 mb-0.5">النبذة والملخص الشخصي</label>
                <textarea 
                  rows={3}
                  value={cv.summary} 
                  onChange={(e) => setCv({ ...cv, summary: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 mb-0.5">اختر لون القالب والنموذج</label>
                <div className="flex gap-2 mt-1">
                  {[
                    { id: 'amber', bg: 'bg-amber-500' },
                    { id: 'indigo', bg: 'bg-indigo-500' },
                    { id: 'emerald', bg: 'bg-emerald-500' },
                    { id: 'purple', bg: 'bg-purple-500' },
                    { id: 'slate', bg: 'bg-slate-500' }
                  ].map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setCv({ ...cv, templateColor: color.id })}
                      className={`w-6 h-6 rounded-full ${color.bg} border-2 cursor-pointer transition ${cv.templateColor === color.id ? 'border-white scale-110' : 'border-transparent opacity-60'}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Premium CV A4-like Preview Page */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
              <span className="text-xs text-gray-400">📄 معاينة السيرة الذاتية (قالب بابل الاحترافي النخبوي)</span>
              <div className="flex gap-2">
                <button
                  onClick={downloadPDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition duration-200 cursor-pointer shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>تنزيل PDF فوري 📥</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-gray-900 border border-gray-850 hover:bg-gray-800 text-gray-350 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition duration-200 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-450" />
                  <span>طباعة 🖨️</span>
                </button>
              </div>
            </div>

            {/* A4 Sheet layout centered */}
            <div id="cv-print-area" className="bg-white text-gray-900 shadow-2xl rounded-2xl border border-gray-200 p-8 md:p-10 font-sans text-right select-text min-h-[740px] leading-relaxed relative overflow-hidden print:shadow-none print:border-none print:rounded-none">
              
              {/* Color Header Bar */}
              <div className={`absolute top-0 inset-x-0 h-3 ${cv.templateColor === 'indigo' ? 'bg-indigo-600' : cv.templateColor === 'emerald' ? 'bg-emerald-600' : cv.templateColor === 'purple' ? 'bg-purple-600' : cv.templateColor === 'slate' ? 'bg-slate-700' : 'bg-amber-500'}`} />

              <div className="flex justify-between items-start border-b border-gray-200 pb-5 mb-6">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                    {cv.fullName}
                  </h2>
                  <p className={`text-sm font-bold mt-1.5 tracking-wide ${cv.templateColor === 'indigo' ? 'text-indigo-600' : cv.templateColor === 'emerald' ? 'text-emerald-600' : cv.templateColor === 'purple' ? 'text-purple-600' : cv.templateColor === 'slate' ? 'text-slate-700' : 'text-amber-600'}`}>
                    {cv.jobTitle}
                  </p>
                </div>
                
                {/* Micro info right aligned */}
                <div className="text-left text-[11px] text-gray-600 font-mono space-y-1">
                  <p className="flex items-center justify-end gap-1.5"><span>{cv.email}</span><Mail className="w-3.5 h-3.5 text-gray-400" /></p>
                  <p className="flex items-center justify-end gap-1.5"><span>{cv.phone}</span><Phone className="w-3.5 h-3.5 text-gray-400" /></p>
                  <p className="flex items-center justify-end gap-1.5"><span>{cv.address}</span><MapPin className="w-3.5 h-3.5 text-gray-400" /></p>
                </div>
              </div>

              {/* Summary Block */}
              <div className="mb-6">
                <h3 className={`text-xs font-bold uppercase mb-2 tracking-widest border-b pb-1 flex items-center justify-start gap-1.5 ${cv.templateColor === 'indigo' ? 'text-indigo-600 border-indigo-100' : cv.templateColor === 'emerald' ? 'text-emerald-600 border-emerald-100' : cv.templateColor === 'purple' ? 'text-purple-600 border-purple-100' : cv.templateColor === 'slate' ? 'text-slate-700 border-slate-200' : 'text-amber-600 border-amber-100'}`}>
                  <User className="w-4 h-4" />
                  <span>الخلاصة والنبذة المهنية</span>
                </h3>
                <p className="text-xs text-gray-700 text-justify leading-5">
                  {cv.summary}
                </p>
              </div>

              {/* Experience Block */}
              <div className="mb-6">
                <h3 className={`text-xs font-bold uppercase mb-3 tracking-widest border-b pb-1 flex items-center justify-start gap-1.5 ${cv.templateColor === 'indigo' ? 'text-indigo-600 border-indigo-100' : cv.templateColor === 'emerald' ? 'text-emerald-600 border-emerald-100' : cv.templateColor === 'purple' ? 'text-purple-600 border-purple-100' : cv.templateColor === 'slate' ? 'text-slate-700 border-slate-200' : 'text-amber-600 border-amber-100'}`}>
                  <Briefcase className="w-4 h-4" />
                  <span>الخبرات العملية والتدريب الميداني</span>
                </h3>
                <div className="space-y-4">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx} className="relative pr-4 border-r-2 border-gray-100">
                      <div className={`absolute top-1.5 -right-[6px] w-2.5 h-2.5 rounded-full ${cv.templateColor === 'indigo' ? 'bg-indigo-600' : cv.templateColor === 'emerald' ? 'bg-emerald-600' : cv.templateColor === 'purple' ? 'bg-purple-600' : cv.templateColor === 'slate' ? 'bg-slate-700' : 'bg-amber-500'}`} />
                      <div className="flex justify-between items-start text-xs">
                        <h4 className="font-bold text-gray-800">{exp.position} - <span className="text-gray-500 font-sans">{exp.company}</span></h4>
                        <span className="text-[10px] text-gray-500 font-mono font-bold shrink-0">{exp.startDate} - {exp.endDate}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 mt-1 text-justify leading-5">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid: Education & Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Education list */}
                <div>
                  <h3 className={`text-xs font-bold uppercase mb-3 tracking-widest border-b pb-1 flex items-center justify-start gap-1.5 ${cv.templateColor === 'indigo' ? 'text-indigo-600 border-indigo-100' : cv.templateColor === 'emerald' ? 'text-emerald-600 border-emerald-100' : cv.templateColor === 'purple' ? 'text-purple-600 border-purple-100' : cv.templateColor === 'slate' ? 'text-slate-700 border-slate-200' : 'text-amber-600 border-amber-100'}`}>
                    <Award className="w-4 h-4" />
                    <span>المؤهلات الأكاديمية والتعليم</span>
                  </h3>
                  <div className="space-y-3">
                    {cv.education.map((edu, idx) => (
                      <div key={idx} className="text-xs">
                        <h4 className="font-bold text-gray-800">{edu.degree}</h4>
                        <p className="text-gray-500 text-[11px] font-sans mt-0.5">{edu.school}</p>
                        <div className="flex justify-between items-center text-[10px] text-gray-400 mt-0.5 font-mono">
                          <span>سنة التخرج: {edu.graduationDate}</span>
                          {edu.grade && <span className="font-sans font-bold">{edu.grade}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills list */}
                <div>
                  <h3 className={`text-xs font-bold uppercase mb-3 tracking-widest border-b pb-1 flex items-center justify-start gap-1.5 ${cv.templateColor === 'indigo' ? 'text-indigo-600 border-indigo-100' : cv.templateColor === 'emerald' ? 'text-emerald-600 border-emerald-100' : cv.templateColor === 'purple' ? 'text-purple-600 border-purple-100' : cv.templateColor === 'slate' ? 'text-slate-700 border-slate-200' : 'text-amber-600 border-amber-100'}`}>
                    <Star className="w-4 h-4" />
                    <span>المهارات واللغات</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cv.skills.map((skill, idx) => (
                      <span key={idx} className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cv.templateColor === 'indigo' ? 'bg-indigo-50/50 text-indigo-700 border-indigo-150' : cv.templateColor === 'emerald' ? 'bg-emerald-50/50 text-emerald-700 border-emerald-150' : cv.templateColor === 'purple' ? 'bg-purple-50/50 text-purple-700 border-purple-150' : cv.templateColor === 'slate' ? 'bg-slate-100 text-slate-700 border-slate-200' : 'bg-amber-50/50 text-amber-700 border-amber-150'}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] text-gray-600 space-y-1 bg-gray-50 p-2.5 rounded-lg border border-gray-150">
                    <p className="font-bold text-gray-700 text-xs mb-1">✍️ اللغات المفضلة:</p>
                    {cv.languages.map((lng, idx) => (
                      <p key={idx} className="pr-1 text-gray-600">● {lng}</p>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {subTab === 'analyzer' && (
        <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-100 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>محرك المراجعة وتحليلات قراءة السيرة الذاتية وأنظمة الـ ATS</span>
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                اضغط لتشغيل مراجعة تلقائية ومحاكاة قراءة ملفك من قبل أدوات الفلترة في الشركات، مع اقتراح الوظائف في العراق.
              </p>
            </div>
            <button
              onClick={handleAnalyzeResume}
              disabled={loading}
              className="bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold px-5 py-2.5 rounded-xl text-xs transition duration-200 cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>بدء المراجعة والتحليل الشامل 🚀</span>
            </button>
          </div>

          {analysis && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
              <div className="md:col-span-4 p-5 bg-gray-950 border border-gray-800 rounded-xl text-center space-y-2 flex flex-col justify-center items-center">
                <span className="text-xs text-gray-400 uppercase tracking-wider">نقاط المراجعة الإجمالية</span>
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <div className="absolute inset-0 border-[6px] border-emerald-500/10 rounded-full"></div>
                  <div className="absolute inset-0 border-[6px] border-emerald-400 border-r-transparent rounded-full rotate-[15deg]"></div>
                  <span className="text-3xl font-black text-emerald-400 font-mono mt-1">{analysis.score}<span className="text-xs text-gray-500">/100</span></span>
                </div>
                <p className="text-xs font-bold text-emerald-400/80 bg-emerald-500/10 py-1.5 px-3 rounded-lg w-full">مؤهل وقوي للتقدم المهني 👍</p>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div className="p-4 bg-[#0a1410] border border-emerald-500/20 rounded-xl">
                  <h4 className="text-emerald-400 font-bold text-xs flex items-center gap-1.5 mb-2">⭐ نقاط القوة الحالية</h4>
                  <ul className="text-xs text-gray-300 space-y-1.5 list-inside">
                    {analysis.positives.map((p, i) => (
                      <li key={i} className="pr-1 text-justify">● {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#140f0a] border border-amber-500/20 rounded-xl">
                  <h4 className="text-amber-400 font-bold text-xs flex items-center gap-1.5 mb-2">💡 نقاط التحسين الموصى بها</h4>
                  <ul className="text-xs text-gray-300 space-y-1.5 list-inside">
                    {analysis.improvements.map((p, i) => (
                      <li key={i} className="pr-1 text-justify">● {p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Regional Job Matches */}
              <div className="md:col-span-12 p-4 bg-gray-950 border border-gray-800 rounded-xl space-y-3">
                <h4 className="text-gray-200 font-bold text-xs flex items-center gap-1.5 border-b border-gray-850 pb-2">
                  <Briefcase className="w-4 h-4 text-amber-500" />
                  <span>شواغر وفرص عمل مقترحة في العراق متوافقة مع سيرتك</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {analysis.jobMatches.map((job, idx) => (
                    <div key={idx} className="p-3 bg-gray-900 border border-gray-850 rounded-lg flex items-start gap-2.5 hover:border-amber-500/30 transition">
                      <span className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center font-bold text-amber-400 text-sm shrink-0">IQ</span>
                      <div>
                        <h5 className="font-bold text-xs text-gray-200 leading-snug">{job.title}</h5>
                        <p className="text-[10px] text-gray-400 font-sans mt-0.5">{job.company}</p>
                        <p className="text-[9px] text-gray-500 mt-0.5 flex items-center gap-1">📍 <span className="font-sans">{job.location}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'interview' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-3">
              <h4 className="text-amber-500 font-bold text-sm">👔 محاكي المقابلات باللهجة العراقية</h4>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                تحاور مع كبير مسؤولي التوظيف الافتراضي لاختبار مهارات الحوار والجواب السريع. سيقوم بطرح أسئلة حول:
              </p>
              <div className="space-y-1.5 text-xs text-gray-300 pr-1">
                <p>● قدرتك على حل العقبات الفنية والإدارية.</p>
                <p>● فهم السوق العراقي والمردود الفعلي للشركة.</p>
                <p>● أساليب التعامل تحت الضغط ولود معاملات العمل.</p>
              </div>
              <button
                onClick={() => setInterviewMessages([interviewMessages[0]])}
                className="w-full bg-gray-805 hover:bg-gray-800 text-gray-300 py-2 rounded-lg text-xs transition border border-gray-750 cursor-pointer font-bold"
              >
                إعادة تصفير ومعاودة البدء 🔄
              </button>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl flex flex-col h-[420px] overflow-hidden">
              {/* Header */}
              <div className="bg-gray-950 p-4 border-b border-gray-800 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold">ب</span>
                <div>
                  <h4 className="font-bold text-xs text-gray-200 leading-none">أبو بكر كمال البابلي</h4>
                  <p className="text-[10px] text-emerald-400 mt-1">● مسؤول التوظيف الأول (متاح حالياً)</p>
                </div>
              </div>

              {/* Chat flow bubble */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 select-text">
                {interviewMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'candidate' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-5 text-justify ${msg.role === 'candidate' ? 'bg-amber-500 text-black rounded-tr-none' : 'bg-gray-950 text-gray-200 rounded-tl-none border border-gray-850'}`}>
                      {msg.text}
                      <span className="block text-[8px] text-left mt-1 text-gray-400 opacity-80 font-mono">{msg.timestamp}</span>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-950 font-bold border border-gray-850 rounded-2xl p-3 text-xs text-gray-400">
                      جاري كتابة الرد وتقييم إجابتك... ⏳
                    </div>
                  </div>
                )}
              </div>

              {/* Form Input Message */}
              <div className="p-3 bg-gray-950 border-t border-gray-800 flex gap-2">
                <input
                  type="text"
                  placeholder="اكتب إجابتك باللهجة العراقية أو الفصحى هنا..."
                  value={userInputMessage}
                  onChange={(e) => setUserInputMessage(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendInterviewMessage(); }}
                  className="flex-1 bg-gray-900 border border-gray-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                />
                <button
                  onClick={handleSendInterviewMessage}
                  className="bg-amber-500 hover:bg-amber-600 text-black p-2 rounded-xl active:scale-95 transition cursor-pointer"
                >
                  <Send className="w-4 h-4 text-black" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'linkedin' && (
        <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-2">
            <div>
              <h4 className="text-gray-200 font-bold text-sm">📝 خطاب التغطية والـ LinkedIn Bio الموجهين لخوارزميات التوظيف</h4>
              <p className="text-xs text-gray-400 mt-1">احصل على كفر ليتر جاهز للإرسال الفوري وملخص لملف حساب بروفايلك المهني في دقائق.</p>
            </div>
            <button
              onClick={handleGenerateLinkedInAndLetter}
              disabled={loading}
              className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>توليد الخطاب والملفات 🎯</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <label className="block text-xs text-gray-300 font-bold">🗒️ خطاب التغطية المقترح (Cover Letter)</label>
              <textarea
                rows={10}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="اضغط على زر التوليد في الأعلى لتثوير ديباجة بليغة تجذب انتباه المكاتب..."
                className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-gray-200 focus:outline-none focus:border-amber-500 text-right font-sans leading-5"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs text-gray-300 font-bold">🔗 النبذة والتاغلاين لملف LinkedIn</label>
              <textarea
                rows={10}
                value={linkedInBio}
                onChange={(e) => setLinkedInBio(e.target.value)}
                placeholder="مخطط ووسوم البروفايل ستظهر مع ميزة لفت أنظار مسؤولي الموارد البشرية..."
                className="w-full bg-gray-950 border border-gray-805 rounded-xl py-2 px-3 text-xs text-gray-200 focus:outline-none focus:border-amber-500 text-right font-sans leading-5"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
