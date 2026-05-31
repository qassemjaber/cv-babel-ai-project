/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CV BABEL AI — Settings Panel v3.0
 */

import React, { useState, useEffect } from 'react';
import {
  Settings, ShieldCheck, User, RefreshCw, ToggleLeft, ToggleRight,
  CheckCircle, AlertCircle, Info, Globe, Palette, Bell
} from 'lucide-react';

interface SettingsPanelProps { apiHealth: boolean; }

const PROVINCES = [
  'بغداد', 'البصرة', 'نينوى', 'أربيل', 'السليمانية', 'ديالى',
  'كركوك', 'النجف', 'كربلاء', 'بابل', 'الأنبار', 'ذي قار',
  'ميسان', 'المثنى', 'القادسية', 'صلاح الدين', 'واسط', 'دهوك',
];

export default function SettingsPanel({ apiHealth }: SettingsPanelProps) {
  const [userName, setUserName] = useState('');
  const [userProvince, setUserProvince] = useState('بغداد');
  const [saveLocal, setSaveLocal] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [apiVersion, setApiVersion] = useState<string>('');

  // Load saved settings
  useEffect(() => {
    try {
      const stored = localStorage.getItem('babel_settings');
      if (stored) {
        const s = JSON.parse(stored);
        if (s.userName)       setUserName(s.userName);
        if (s.userProvince)   setUserProvince(s.userProvince);
        if (typeof s.saveLocal === 'boolean')         setSaveLocal(s.saveLocal);
        if (typeof s.animationsEnabled === 'boolean') setAnimationsEnabled(s.animationsEnabled);
        if (typeof s.notifications === 'boolean')     setNotifications(s.notifications);
      }
    } catch { /* ignore */ }
  }, []);

  // Fetch version from health endpoint
  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(d => setApiVersion(d.version ?? '3.0.0'))
      .catch(() => setApiVersion('3.0.0'));
  }, []);

  const handleSave = () => {
    setSaving(true);
    try {
      localStorage.setItem('babel_settings', JSON.stringify({
        userName, userProvince, saveLocal, animationsEnabled, notifications
      }));
    } catch { /* storage might be disabled */ }
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 800);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className="text-amber-500 cursor-pointer shrink-0">
      {value
        ? <ToggleRight className="w-8 h-8" />
        : <ToggleLeft className="w-8 h-8 opacity-40" />}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
          <Settings className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h2 className="font-black text-white text-base">الإعدادات والتفضيلات</h2>
          <p className="text-xs text-slate-500">اضبط ملفك الشخصي وخيارات المنصة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ── Profile ── */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-5">
          <h3 className="text-xs font-black text-amber-400 flex items-center gap-2">
            <User className="w-4 h-4" /> الملف الشخصي
          </h3>

          <div className="space-y-1">
            <label className="block text-[11px] text-slate-400 font-semibold">الاسم الكامل</label>
            <input
              type="text"
              value={userName}
              onChange={e => setUserName(e.target.value)}
              placeholder="مثال: أحمد علي عبد الحسين"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition"
            />
            <p className="text-[9px] text-slate-600">يظهر تلقائياً في المستندات المولّدة</p>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
              <Globe className="w-3 h-3" /> المحافظة
            </label>
            <select
              value={userProvince}
              onChange={e => setUserProvince(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-500/50 transition"
            >
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        {/* ── Preferences ── */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-5">
          <h3 className="text-xs font-black text-blue-400 flex items-center gap-2">
            <Palette className="w-4 h-4" /> التفضيلات
          </h3>

          {[
            { label: 'حفظ البيانات محلياً', sub: 'Local Storage', value: saveLocal, toggle: () => setSaveLocal(!saveLocal) },
            { label: 'الحركات والانتقالات', sub: 'Animations', value: animationsEnabled, toggle: () => setAnimationsEnabled(!animationsEnabled) },
            { label: 'الوضع الداكن', sub: 'Dark Mode', value: darkMode, toggle: () => setDarkMode(!darkMode) },
            { label: 'الإشعارات', sub: 'Notifications', value: notifications, toggle: () => setNotifications(!notifications) },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-300 font-semibold">{item.label}</p>
                <p className="text-[9px] text-slate-600">{item.sub}</p>
              </div>
              <Toggle value={item.value} onChange={item.toggle} />
            </div>
          ))}
        </div>

        {/* ── API Status ── */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-xs font-black text-emerald-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> حالة الذكاء الاصطناعي
          </h3>

          <div className={`rounded-xl p-4 border ${apiHealth ? 'bg-emerald-950/30 border-emerald-800/40' : 'bg-amber-950/30 border-amber-800/40'}`}>
            <div className="flex items-center gap-3">
              {apiHealth
                ? <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                : <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />}
              <div>
                <p className={`text-xs font-bold ${apiHealth ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {apiHealth ? 'Gemini AI نشط ومتصل' : 'نمط المحاكاة المحلية'}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {apiHealth ? 'جميع الميزات متاحة بالكامل' : 'ردود تجريبية — فعّل المفتاح للقدرة الكاملة'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-400 leading-relaxed">
                لتفعيل Gemini AI، أضف مفتاح <span className="text-amber-400 font-mono">GEMINI_API_KEY</span> من
                لوحة <strong className="text-white">Build Secrets</strong> في منصة Google AI Studio.
              </p>
            </div>
          </div>
        </div>

        {/* ── Version Info ── */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-xs font-black text-slate-400 flex items-center gap-2">
            <Info className="w-4 h-4" /> معلومات النظام
          </h3>

          {[
            { label: 'إصدار المنصة', value: `v${apiVersion || '3.0.0'}` },
            { label: 'نموذج الذكاء', value: 'Gemini 2.0 Flash' },
            { label: 'البيئة', value: 'Google AI Studio' },
            { label: 'الترخيص', value: 'Apache-2.0' },
            { label: 'التوطين', value: 'العراق — العربية' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500">{item.label}</span>
              <span className="text-slate-300 font-mono font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Save button */}
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-slate-600">
          بيانات الإعدادات محفوظة محلياً فقط ولا ترسل لأي خادم خارجي.
        </p>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer active:scale-95 ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-900/30'
          }`}
        >
          {saving && <RefreshCw className="w-4 h-4 animate-spin" />}
          {saved && <CheckCircle className="w-4 h-4" />}
          {saving ? 'جاري الحفظ...' : saved ? 'تم الحفظ ✓' : 'حفظ الإعدادات'}
        </button>
      </div>
    </div>
  );
}
