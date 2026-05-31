/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CV BABEL AI — App Shell v3.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  FileText, Briefcase, Table, Presentation, GraduationCap,
  BarChart, Sparkles, Palette, Layers, Calendar, Settings,
  MessageSquare, Home, Sparkle, Clock, CheckCircle, AlertCircle,
  Menu, X, ChevronRight
} from 'lucide-react';

import DashboardPanel from './components/DashboardPanel';
import IraqiGovPanel from './components/IraqiGovPanel';
import ExcelPanel from './components/ExcelPanel';
import CVPanel from './components/CVPanel';
import PresentationPanel from './components/PresentationPanel';
import EducationPanel from './components/EducationPanel';
import BusinessPanel from './components/BusinessPanel';
import AIPanel from './components/AIPanel';
import DesignPanel from './components/DesignPanel';
import FilesPanel from './components/FilesPanel';
import TasksPanel from './components/TasksPanel';
import CreatorPanel from './components/CreatorPanel';
import AIChatPanel from './components/AIChatPanel';
import SettingsPanel from './components/SettingsPanel';

type PanelId =
  | 'dashboard' | 'creator' | 'chatbot'
  | 'iraqi-gov' | 'cv-maker' | 'excel-tables' | 'presentation'
  | 'education' | 'business' | 'ai-tools' | 'design' | 'files' | 'tasks'
  | 'settings';

interface NavItem {
  id: PanelId;
  label: string;
  icon: React.ElementType;
  category: 'core' | 'apps';
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',    label: 'الرئيسية',         icon: Home,         category: 'core' },
  { id: 'creator',      label: 'أنشئ أي مستند',    icon: Sparkles,     category: 'core', badge: 'جديد' },
  { id: 'chatbot',      label: 'ديوان بابل',        icon: MessageSquare,category: 'core' },
  { id: 'iraqi-gov',    label: 'معاملات عراقية',    icon: FileText,     category: 'apps' },
  { id: 'cv-maker',     label: 'سيرة ذاتية',        icon: Briefcase,    category: 'apps' },
  { id: 'excel-tables', label: 'إكسل وجداول',       icon: Table,        category: 'apps' },
  { id: 'presentation', label: 'عروض PowerPoint',   icon: Presentation, category: 'apps' },
  { id: 'education',    label: 'دراسة وبحوث',       icon: GraduationCap,category: 'apps' },
  { id: 'business',     label: 'أعمال وعقود',       icon: BarChart,     category: 'apps' },
  { id: 'ai-tools',     label: 'أدوات AI',           icon: Sparkle,      category: 'apps' },
  { id: 'design',       label: 'تصميم وهوية',       icon: Palette,      category: 'apps' },
  { id: 'files',        label: 'ملفات وPDF',         icon: Layers,       category: 'apps' },
  { id: 'tasks',        label: 'المهام والأجندة',    icon: Calendar,     category: 'apps' },
  { id: 'settings',     label: 'الإعدادات',          icon: Settings,     category: 'core' },
];

const PANEL_LABELS: Record<PanelId, string> = Object.fromEntries(
  NAV_ITEMS.map(n => [n.id, n.label])
) as Record<PanelId, string>;

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>('dashboard');
  const [apiHealth, setApiHealth] = useState<boolean>(false);
  const [baghdadTime, setBaghdadTime] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Health check
  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(d => setApiHealth(!!d.isKeyConfigured))
      .catch(() => setApiHealth(false));
  }, []);

  // Baghdad clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const iq = new Date(utc + 3_600_000 * 3);
      setBaghdadTime(
        iq.toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const navigate = useCallback((id: PanelId) => {
    setActivePanel(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPanel = () => {
    switch (activePanel) {
      case 'dashboard':    return <DashboardPanel onNavigate={(id) => navigate(id as PanelId)} />;
      case 'iraqi-gov':    return <IraqiGovPanel apiHealth={apiHealth} />;
      case 'excel-tables': return <ExcelPanel apiHealth={apiHealth} />;
      case 'cv-maker':     return <CVPanel apiHealth={apiHealth} />;
      case 'presentation': return <PresentationPanel apiHealth={apiHealth} />;
      case 'education':    return <EducationPanel apiHealth={apiHealth} />;
      case 'business':     return <BusinessPanel apiHealth={apiHealth} />;
      case 'ai-tools':     return <AIPanel apiHealth={apiHealth} />;
      case 'design':       return <DesignPanel apiHealth={apiHealth} />;
      case 'files':        return <FilesPanel apiHealth={apiHealth} />;
      case 'tasks':        return <TasksPanel apiHealth={apiHealth} />;
      case 'creator':      return <CreatorPanel apiHealth={apiHealth} />;
      case 'chatbot':      return <AIChatPanel apiHealth={apiHealth} />;
      case 'settings':     return <SettingsPanel apiHealth={apiHealth} />;
      default:             return <DashboardPanel onNavigate={(id) => navigate(id as PanelId)} />;
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-slate-800 select-none shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-900/30">
            <span className="text-black font-black text-xs">AI</span>
          </div>
          <div>
            <p className="font-black text-white text-sm leading-none">CV BABEL AI</p>
            <p className="text-[10px] text-amber-500/70 font-bold mt-0.5">v3.0 — بوابة العراق الرقمية</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {/* Core */}
        <div>
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 px-2 mb-2">النظام الأساسي</p>
          <div className="space-y-0.5">
            {NAV_ITEMS.filter(n => n.category === 'core').map(item => (
              <NavButton key={item.id} item={item} active={activePanel === item.id} onClick={() => navigate(item.id)} />
            ))}
          </div>
        </div>
        {/* Apps */}
        <div>
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 px-2 mb-2">التطبيقات العشرة</p>
          <div className="space-y-0.5">
            {NAV_ITEMS.filter(n => n.category === 'apps').map(item => (
              <NavButton key={item.id} item={item} active={activePanel === item.id} onClick={() => navigate(item.id)} />
            ))}
          </div>
        </div>
      </nav>

      {/* Status card */}
      <div className="px-3 py-4 border-t border-slate-800 shrink-0">
        <div className={`rounded-xl p-3 text-center border ${apiHealth ? 'bg-emerald-950/40 border-emerald-800/50' : 'bg-amber-950/30 border-amber-800/40'}`}>
          <div className="flex items-center justify-center gap-2 mb-1">
            {apiHealth
              ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              : <AlertCircle className="w-3.5 h-3.5 text-amber-400" />}
            <span className={`text-[10px] font-bold ${apiHealth ? 'text-emerald-400' : 'text-amber-400'}`}>
              {apiHealth ? 'الذكاء الاصطناعي نشط' : 'نمط المحاكاة'}
            </span>
          </div>
          <p className="text-[9px] text-slate-500">CV BABEL AI © {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0c10] text-gray-100 flex flex-col font-sans antialiased" dir="rtl">

      {/* ── Header ── */}
      <header className="h-14 bg-slate-900/80 backdrop-blur-lg border-b border-slate-800 px-4 flex items-center justify-between z-30 shrink-0 sticky top-0">
        {/* Mobile menu btn */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-500 hidden sm:block">بابل</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600 hidden sm:block rotate-180" />
          <span className="font-bold text-white">{PANEL_LABELS[activePanel]}</span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {baghdadTime && (
            <div className="hidden md:flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <Clock className="w-3 h-3 text-amber-400" />
              <span className="text-[11px] font-bold text-slate-300">{baghdadTime} — بغداد</span>
            </div>
          )}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-bold ${
            apiHealth
              ? 'bg-emerald-950/50 border-emerald-800/50 text-emerald-400'
              : 'bg-amber-950/40 border-amber-800/40 text-amber-400'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${apiHealth ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="hidden sm:block">{apiHealth ? 'Gemini نشط' : 'محاكاة'}</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* ── Mobile Overlay ── */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ── */}
        <aside className={`
          fixed md:static inset-y-0 right-0 z-50 md:z-auto
          w-64 bg-[#0d0f14] border-l border-slate-800
          transform transition-transform duration-300 ease-in-out
          md:translate-x-0 md:flex md:flex-col
          ${sidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
          h-full md:h-auto overflow-hidden
        `}>
          <SidebarContent />
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 overflow-y-auto bg-[#0a0c10]">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            {renderPanel()}
          </div>
        </main>
      </div>
    </div>
  );
}

// ── Nav Button Component ────────────────────────────────────────────────────────
function NavButton({ item, active, onClick }: {
  item: NavItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold
        transition-all duration-150 text-right cursor-pointer
        ${active
          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
          : 'text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent'}
      `}
    >
      <item.icon className={`w-4 h-4 shrink-0 ${active ? 'text-amber-400' : 'text-slate-500'}`} />
      <span className="flex-1 text-right">{item.label}</span>
      {item.badge && (
        <span className="bg-amber-500/20 text-amber-400 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-500/30">
          {item.badge}
        </span>
      )}
    </button>
  );
}
