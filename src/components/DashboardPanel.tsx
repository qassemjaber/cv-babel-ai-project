/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CV BABEL AI — Dashboard v3.0
 */

import React from 'react';
import {
  GraduationCap, Briefcase, Presentation, Table, FileText,
  BarChart, Sparkles, Palette, Layers, Calendar,
  ArrowLeft, Zap, Shield, Globe, Users
} from 'lucide-react';

interface DashboardPanelProps {
  onNavigate: (panelId: string) => void;
}

const APPS = [
  {
    id: 'iraqi-gov',
    emoji: '🏛️',
    title: 'المعاملات العراقية',
    desc: 'صياغة الكتب والأوامر الإدارية والمراسلات الرسمية للوزارات والدوائر.',
    tags: ['كتاب رسمي', 'أمر إداري', 'شكر وتقدير'],
    icon: FileText,
    accent: 'amber',
  },
  {
    id: 'cv-maker',
    emoji: '💼',
    title: 'السيرة الذاتية',
    desc: 'بناء CV احترافي ATS، خطابات تغطية، ومحاكاة مقابلات العمل.',
    tags: ['CV/ATS', 'Cover Letter', 'محاكاة مقابلة'],
    icon: Briefcase,
    accent: 'blue',
  },
  {
    id: 'excel-tables',
    emoji: '📊',
    title: 'إكسل والجداول الذكية',
    desc: 'توليد جداول حسابية، معادلات الأرباح والخسائر، ومخططات بيانية.',
    tags: ['جداول ذكية', 'معادلات', 'رسوم بيانية'],
    icon: Table,
    accent: 'emerald',
  },
  {
    id: 'presentation',
    emoji: '📽️',
    title: 'العروض التقديمية',
    desc: 'تصميم شرائح PowerPoint احترافية لبحوث التخرج والمشاريع.',
    tags: ['PowerPoint', 'شرائح', 'بحوث تخرج'],
    icon: Presentation,
    accent: 'indigo',
  },
  {
    id: 'education',
    emoji: '🎓',
    title: 'البحوث والدراسة',
    desc: 'تخطيط بحوث التخرج، تلخيص الكتب، وبناء الاستبيانات الأكاديمية.',
    tags: ['بحث تخرج', 'تلخيص', 'استبيان'],
    icon: GraduationCap,
    accent: 'purple',
  },
  {
    id: 'business',
    emoji: '🧾',
    title: 'الأعمال والعقود',
    desc: 'فواتير مرقمة، عقود الشراكة، ومؤشرات الأداء KPI.',
    tags: ['فواتير', 'عقود', 'KPI'],
    icon: BarChart,
    accent: 'rose',
  },
  {
    id: 'ai-tools',
    emoji: '🤖',
    title: 'أدوات الذكاء الاصطناعي',
    desc: 'إعادة الصياغة، الترجمة العربية-الكردية-الإنجليزية، وتحسين النصوص.',
    tags: ['صياغة', 'ترجمة', 'تحسين'],
    icon: Sparkles,
    accent: 'teal',
  },
  {
    id: 'design',
    emoji: '🎨',
    title: 'التصميم والهوية',
    desc: 'بطاقات أعمال، شهادات شكر وتقدير، وشعارات العلامة التجارية.',
    tags: ['بطاقات', 'شهادات', 'شعارات'],
    icon: Palette,
    accent: 'pink',
  },
  {
    id: 'files',
    emoji: '📂',
    title: 'الملفات والمستندات',
    desc: 'دمج PDF، ضغط الملفات، والتوقيع الإلكتروني المعتمد.',
    tags: ['دمج PDF', 'ضغط', 'توقيع'],
    icon: Layers,
    accent: 'cyan',
  },
  {
    id: 'tasks',
    emoji: '📅',
    title: 'المهام والأجندة',
    desc: 'لوحة Kanban، تتبع المشاريع، وإدارة الأولويات اليومية.',
    tags: ['Kanban', 'مشاريع', 'أولويات'],
    icon: Calendar,
    accent: 'orange',
  },
];

const ACCENT_STYLES: Record<string, { card: string; badge: string; icon: string; arrow: string }> = {
  amber:   { card: 'hover:border-amber-500/40 hover:shadow-amber-950/30',  badge: 'bg-amber-500/10 text-amber-400',   icon: 'text-amber-400',  arrow: 'group-hover:text-amber-400' },
  blue:    { card: 'hover:border-blue-500/40 hover:shadow-blue-950/30',    badge: 'bg-blue-500/10 text-blue-400',     icon: 'text-blue-400',   arrow: 'group-hover:text-blue-400' },
  emerald: { card: 'hover:border-emerald-500/40 hover:shadow-emerald-950/30', badge: 'bg-emerald-500/10 text-emerald-400', icon: 'text-emerald-400', arrow: 'group-hover:text-emerald-400' },
  indigo:  { card: 'hover:border-indigo-500/40 hover:shadow-indigo-950/30', badge: 'bg-indigo-500/10 text-indigo-400', icon: 'text-indigo-400', arrow: 'group-hover:text-indigo-400' },
  purple:  { card: 'hover:border-purple-500/40 hover:shadow-purple-950/30', badge: 'bg-purple-500/10 text-purple-400', icon: 'text-purple-400', arrow: 'group-hover:text-purple-400' },
  rose:    { card: 'hover:border-rose-500/40 hover:shadow-rose-950/30',    badge: 'bg-rose-500/10 text-rose-400',     icon: 'text-rose-400',   arrow: 'group-hover:text-rose-400' },
  teal:    { card: 'hover:border-teal-500/40 hover:shadow-teal-950/30',    badge: 'bg-teal-500/10 text-teal-400',     icon: 'text-teal-400',   arrow: 'group-hover:text-teal-400' },
  pink:    { card: 'hover:border-pink-500/40 hover:shadow-pink-950/30',    badge: 'bg-pink-500/10 text-pink-400',     icon: 'text-pink-400',   arrow: 'group-hover:text-pink-400' },
  cyan:    { card: 'hover:border-cyan-500/40 hover:shadow-cyan-950/30',    badge: 'bg-cyan-500/10 text-cyan-400',     icon: 'text-cyan-400',   arrow: 'group-hover:text-cyan-400' },
  orange:  { card: 'hover:border-orange-500/40 hover:shadow-orange-950/30', badge: 'bg-orange-500/10 text-orange-400', icon: 'text-orange-400', arrow: 'group-hover:text-orange-400' },
};

const STATS = [
  { label: 'تطبيق مدمج', value: '١٠', icon: Zap, color: 'text-amber-400' },
  { label: 'نوع مستند', value: '٣٠+', icon: FileText, color: 'text-blue-400' },
  { label: 'أمان البيانات', value: '١٠٠٪', icon: Shield, color: 'text-emerald-400' },
  { label: 'دعم عربي كامل', value: 'RTL', icon: Globe, color: 'text-purple-400' },
];

export default function DashboardPanel({ onNavigate }: DashboardPanelProps) {
  return (
    <div className="space-y-8">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900/50 p-7 md:p-10">
        {/* Decorative glow */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-amber-500/30 to-transparent" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-3.5 py-1.5 text-[11px] text-amber-400 font-bold mb-4">
            <Sparkles className="w-3 h-3 animate-pulse" />
            نظام ميكنة المعاملات العراقية الشامل — الإصدار ٣.٠
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            مرحباً في{' '}
            <span className="bg-gradient-to-l from-amber-400 to-amber-200 bg-clip-text text-transparent">
              CV BABEL AI
            </span>
          </h1>

          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
            بدل ما تدخل على ١٠ تطبيقات مشتتة — وورد، كانفا، باوربوينت، إكسل، وغيرها —
            صهرناها كلها في منصة واحدة مؤتمتة بالذكاء الاصطناعي، مصممة خصيصاً للسوق العراقي.
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              onClick={() => onNavigate('creator')}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-amber-900/30 hover:shadow-amber-900/50 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              أنشئ مستنداً الآن
            </button>
            <button
              onClick={() => onNavigate('chatbot')}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm border border-slate-700 transition-all duration-200 cursor-pointer active:scale-95"
            >
              تحدث مع بابل AI
            </button>
          </div>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <div key={i} className="bg-slate-900/60 rounded-xl border border-slate-800 p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div>
              <p className={`text-lg font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-slate-500 font-semibold leading-tight">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Apps Grid ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-black text-slate-300">التطبيقات العشرة</h2>
          <span className="text-[10px] text-slate-600">اختر التطبيق للبدء</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {APPS.map((app) => {
            const styles = ACCENT_STYLES[app.accent];
            return (
              <button
                key={app.id}
                onClick={() => onNavigate(app.id)}
                className={`
                  group text-right bg-slate-900/50 border border-slate-800 rounded-xl p-5
                  hover:shadow-xl cursor-pointer transition-all duration-200
                  hover:-translate-y-0.5 active:translate-y-0 ${styles.card}
                `}
              >
                <div className="flex items-start justify-between mb-3">
                  <ArrowLeft className={`w-4 h-4 text-slate-600 transition-colors shrink-0 mt-0.5 ${styles.arrow}`} />
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-white group-hover:text-slate-100 leading-snug">{app.title}</h3>
                    <span className="text-lg leading-none">{app.emoji}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed mb-4 text-right">
                  {app.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 justify-end">
                  {app.tags.map(tag => (
                    <span key={tag} className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${styles.badge}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="bg-slate-900/40 rounded-xl border border-slate-800 p-5">
        <h3 className="text-xs font-black text-slate-400 mb-4">⚡ الوصول السريع</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: 'سيرة ذاتية جديدة', id: 'cv-maker', emoji: '📄' },
            { label: 'كتاب رسمي', id: 'iraqi-gov', emoji: '🏛️' },
            { label: 'جدول إكسل', id: 'excel-tables', emoji: '📊' },
            { label: 'عرض تقديمي', id: 'presentation', emoji: '📽️' },
          ].map(action => (
            <button
              key={action.id}
              onClick={() => onNavigate(action.id)}
              className="flex items-center gap-2 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer active:scale-95"
            >
              <span>{action.emoji}</span>
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
