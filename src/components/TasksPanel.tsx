/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, CheckSquare, Plus, Trash2, ShieldCheck, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

interface TasksPanelProps {
  apiHealth: boolean;
}

export default function TasksPanel({ apiHealth }: TasksPanelProps) {
  const [loading, setLoading] = useState(false);
  const [boardView, setBoardView] = useState<'kanban' | 'list'>('kanban');

  // Task list states
  const [tasks, setTasks] = useState([
    { id: '1', title: 'تحليل استبيان مصرف بغداد بساحة الـ POS', column: 'progress', priority: 'high', date: '2026-06-02', desc: 'استخراج النتائج وعرض المخطط الإحصائي بالاكسل.' },
    { id: '2', title: 'صياغة العكود وتواقيع الشركاء بابل', column: 'todo', priority: 'high', date: '2026-06-05', desc: 'عقد استشارات تسيير مبيعات شركة دجلة.' },
    { id: '3', title: 'إعداد خطاب كفر ليتر والتصدير لـ LinkedIn', column: 'done', priority: 'mid', date: '2026-05-30', desc: 'رفع السيرة الذاتية لشركة زين للتعينات.' },
    { id: '4', title: 'كتابة الفصل الثاني لأطروحة التخرج', column: 'todo', priority: 'low', date: '2026-06-15', desc: 'تلخيص ومرجعية الفصول باستنباط بليغ.' }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newCol, setNewCol] = useState<'todo' | 'progress' | 'done'>('todo');
  const [newPriority, setNewPriority] = useState<'high' | 'mid' | 'low'>('mid');
  const [newDate, setNewDate] = useState('2026-06-05');

  const handleAddTask = () => {
    if (!newTitle.trim()) return;
    const item = {
      id: Math.random().toString(),
      title: newTitle,
      column: newCol,
      priority: newPriority,
      date: newDate,
      desc: 'تم الإلحاق والتنظيم ببابل الذكية لعام 2026.'
    };
    setTasks([...tasks, item]);
    setNewTitle('');
  };

  const handleUpdateColumn = (id: string, col: 'todo' | 'progress' | 'done') => {
    setTasks(tasks.map(t => t.id === id ? { ...t, column: col } : t));
  };

  const handleRemoveTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Computations
  const doneCount = tasks.filter(t => t.column === 'done').length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6" id="tasks-panel">
      {/* Description */}
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-amber-500 mb-1 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-amber-500" />
            <span>لوحة الأجندة وميكنة كروت المهام (Kanban & Dues Tracker) 📅</span>
          </h3>
          <p className="text-sm text-gray-400">
            تابع معاملات دوائرك، مهام بحث تخرجك، خطة أطروحة كفر ليتر، ونسب الإنجاز التلقائية بدقة مطلقة لعام ٢٠٢٦.
          </p>
        </div>

        {/* Ring progression dashboard widgets */}
        <div className="flex items-center gap-3 bg-gray-900 border border-gray-800 p-3 rounded-xl shrink-0 font-sans">
          <div className="relative w-12 h-12 flex items-center justify-center font-bold">
            <div className="absolute inset-0 border-4 border-gray-850 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-amber-500 border-r-transparent rounded-full rotate-45"></div>
            <span className="text-xs text-amber-400 mt-0.5">{progressPercent}%</span>
          </div>
          <div>
            <h5 className="text-[10px] text-gray-400 font-bold leading-normal">نسب المنجز الكلي</h5>
            <p className="text-xs font-bold text-gray-200">{doneCount} من {tasks.length} مهام مغلقة</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs block */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5">
              <Plus className="w-4 h-4 animate-bounce" />
              تطعيم كرت مهام أو حصر جديد
            </h4>

            <div>
              <label className="block text-xs text-gray-400 mb-1">عنوان المهمة المطلوب تتبعها</label>
              <input 
                type="text" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="مثال: تسليم مخطط دراسة الجدوى"
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">حالة البداية</label>
                <select
                  value={newCol}
                  onChange={(e) => setNewCol(e.target.value as any)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2 text-xs text-white"
                >
                  <option value="todo">📥 بانتظار التوثيق</option>
                  <option value="progress">⏳ قيد الإجراء</option>
                  <option value="done">✅ تم الإنجاز</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">الأولوية والخطورة</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2 text-xs text-white"
                >
                  <option value="high">🔴 خطور كبرى (High)</option>
                  <option value="mid">🟡 متوسط رصين (Mid)</option>
                  <option value="low">🟢 إرشادية بسيطة</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">طبيعة وتاريخ الاستحقاق المهين</label>
              <input 
                type="date" 
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1 px-3 text-xs text-white font-mono text-center"
              />
            </div>

            <button
              onClick={handleAddTask}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2 rounded-lg text-xs cursor-pointer active:scale-95 transition-all"
            >
              + إضافة كرت للمفكرة المنجزة
            </button>
          </div>
        </div>

        {/* Right Columns Grid Boards */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Column 1: Todo */}
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                <span className="font-bold text-xs text-gray-300">📥 بانتظار التوثيق (Todo)</span>
                <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                  {tasks.filter(t => t.column === 'todo').length}
                </span>
              </div>
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto">
                {tasks.filter(t => t.column === 'todo').map((task) => (
                  <div key={task.id} className="p-3 bg-gray-950 border border-gray-850 rounded-xl space-y-1.5 hover:border-gray-700 transition relative">
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-[8px] uppercase font-mono font-bold px-1.5 py-0.5 rounded ${task.priority === 'high' ? 'bg-red-500/15 text-red-400' : 'bg-gray-800 text-gray-400'}`}>{task.priority}</span>
                      <button onClick={() => handleRemoveTask(task.id)} className="text-gray-650 hover:text-red-400 text-[10px] shrink-0">🗑️</button>
                    </div>
                    <h5 className="font-bold text-xs text-gray-200 mt-1 leading-snug text-right text-justify">{task.title}</h5>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed text-right">{task.desc}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-855 select-none mt-1">
                      <span className="text-[9px] text-gray-500 font-mono">📅 {task.date}</span>
                      <button onClick={() => handleUpdateColumn(task.id, 'progress')} className="text-[9px] font-bold text-amber-400 flex items-center gap-1 cursor-pointer">
                        <span>إجراء الـمباشرة</span>
                        <span>←</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Progress */}
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                <span className="font-bold text-xs text-gray-300">⏳ قيد الإجراء والعمل</span>
                <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                  {tasks.filter(t => t.column === 'progress').length}
                </span>
              </div>
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto">
                {tasks.filter(t => t.column === 'progress').map((task) => (
                  <div key={task.id} className="p-3 bg-gray-950 border border-gray-850 rounded-xl space-y-1.5 hover:border-gray-700 transition relative">
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-[8px] uppercase font-mono font-bold px-1.5 py-0.5 rounded ${task.priority === 'high' ? 'bg-red-500/15 text-red-400' : 'bg-gray-800 text-gray-400'}`}>{task.priority}</span>
                      <button onClick={() => handleRemoveTask(task.id)} className="text-gray-650 hover:text-red-400 text-[10px] shrink-0">🗑️</button>
                    </div>
                    <h5 className="font-bold text-xs text-gray-200 mt-1 leading-snug text-right text-justify">{task.title}</h5>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed text-right">{task.desc}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-855 select-none mt-1">
                      <button onClick={() => handleUpdateColumn(task.id, 'todo')} className="text-[9px] font-bold text-gray-400 flex items-center gap-1 cursor-pointer">
                        <span>→ رجوع</span>
                      </button>
                      <button onClick={() => handleUpdateColumn(task.id, 'done')} className="text-[9px] font-bold text-emerald-400 flex items-center gap-1 cursor-pointer">
                        <span>إنجاز كامل ✅</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Done */}
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                <span className="font-bold text-xs text-gray-300">✅ منجز ومقفل (Done)</span>
                <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                  {tasks.filter(t => t.column === 'done').length}
                </span>
              </div>
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto">
                {tasks.filter(t => t.column === 'done').map((task) => (
                  <div key={task.id} className="p-3 bg-[#0d1612] border border-emerald-500/15 rounded-xl space-y-1.5 hover:border-emerald-500/30 transition relative">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[8px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400">ناجزة</span>
                      <button onClick={() => handleRemoveTask(task.id)} className="text-gray-650 hover:text-red-400 text-[10px] shrink-0">🗑️</button>
                    </div>
                    <h5 className="font-bold text-xs text-gray-200 mt-1 line-through opacity-70 leading-snug text-right text-justify">{task.title}</h5>
                    <p className="text-[10px] text-gray-500 font-sans line-through opacity-60 leading-relaxed text-right">{task.desc}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-855 select-none mt-1">
                      <span className="text-[9px] text-gray-450 font-mono">Completed</span>
                      <button onClick={() => handleUpdateColumn(task.id, 'progress')} className="text-[9px] font-bold text-amber-400 flex items-center gap-1 cursor-pointer">
                        <span>إعادة تسيير</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
