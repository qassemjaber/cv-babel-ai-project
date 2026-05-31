/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ExcelCell, ExcelSheet } from '../types';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Table, FileSpreadsheet, Plus, HelpCircle, Save, Trash2, LineChart as ChartIcon, BarChart2, TrendingUp, Sparkles, RefreshCw, Download } from 'lucide-react';

interface ExcelPanelProps {
  apiHealth: boolean;
}

export default function ExcelPanel({ apiHealth }: ExcelPanelProps) {
  const [sheet, setSheet] = useState<ExcelSheet>({
    id: 'sheet-init',
    title: 'مخازن ومردود المبيعات السنوية لشركة بابل المحدودة',
    headers: ['القسم', 'المبيعات الفعالة', 'التكاليف المباشرة', 'صافي الأرباح', 'النمو المئوي'],
    rows: [
      {
        'القسم': { value: 'الاستشارات الأكاديمية' },
        'المبيعات الفعالة': { value: 12000000 },
        'التكاليف المباشرة': { value: 3500000 },
        'صافي الأرباح': { value: 8500000, formula: 'المبيعات - التكاليف' },
        'النمو المئوي': { value: 24 }
      },
      {
        'القسم': { value: 'منشئ السير الذاتية الفاخرة' },
        'المبيعات الفعالة': { value: 7500000 },
        'التكاليف المباشرة': { value: 1800000 },
        'صافي الأرباح': { value: 5700000, formula: 'المبيعات - التكاليف' },
        'النمو المئوي': { value: 38 }
      },
      {
        'القسم': { value: 'أبحاث ومراجعة التخرج' },
        'المبيعات الفعالة': { value: 15400000 },
        'التكاليف المباشرة': { value: 5000000 },
        'صافي الأرباح': { value: 10400000, formula: 'المبيعات - التكاليف' },
        'النمو المئوي': { value: 15 }
      },
      {
        'القسم': { value: 'حلول الأعمال والعقود' },
        'المبيعات الفعالة': { value: 24000000 },
        'التكاليف المباشرة': { value: 8000000 },
        'صافي الأرباح': { value: 16000000, formula: 'المبيعات - التكاليف' },
        'النمو المئوي': { value: 52 }
      },
      {
        'القسم': { value: 'استوديو التصميم المتكامل' },
        'المبيعات الفعالة': { value: 9200000 },
        'التكاليف المباشرة': { value: 3000000 },
        'صافي الأرباح': { value: 6200000, formula: 'المبيعات - التكاليف' },
        'النمو المئوي': { value: 30 }
      }
    ],
    selectedChartType: 'bar',
    chartXAxis: 'القسم',
    chartYAxis: 'صافي الأرباح'
  });

  const [aiPrompt, setAiPrompt] = useState('كادر موظفين مع كشف الرواتب ومكافأة المنجز والضريبة لـ 10 موظفين');
  const [colsCount, setColsCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [newHeaderName, setNewHeaderName] = useState('');

  // Auto-calculate any simple formula column
  const calculateSheet = (currentSheet: ExcelSheet) => {
    const updatedRows = currentSheet.rows.map(row => {
      const sales = Number(row['المبيعات الفعالة']?.value || 0);
      const costs = Number(row['التكاليف المباشرة']?.value || 0);
      
      // If there is an explicit "صافي الأرباح" header, auto-apply sales - costs standard formula
      let updatedRow = { ...row };
      if (updatedRow['صافي الأرباح']) {
        updatedRow['صافي الأرباح'] = {
          value: sales - costs,
          formula: 'المبيعات الفعالة - التكاليف المباشرة'
        };
      }
      return updatedRow;
    });

    setSheet({ ...currentSheet, rows: updatedRows });
  };

  const handleCellChange = (rowIndex: number, header: string, value: string | number) => {
    const updatedRows = [...sheet.rows];
    // If it's supposed to be a number, store as a number
    const parsedVal = value === '' ? '' : isNaN(Number(value)) ? value : Number(value);
    updatedRows[rowIndex][header] = { ...updatedRows[rowIndex][header], value: parsedVal };
    
    // Auto-compute profit if math values change
    const nextSheet = { ...sheet, rows: updatedRows };
    calculateSheet(nextSheet);
  };

  const handleAddRow = () => {
    const newRow: Record<string, ExcelCell> = {};
    sheet.headers.forEach(h => {
      newRow[h] = { value: h === 'القسم' || h === 'المنتج' || h === 'الاسم' ? 'حقل جديد' : 0 };
    });
    setSheet({
      ...sheet,
      rows: [...sheet.rows, newRow]
    });
  };

  const handleAddColumn = () => {
    if (!newHeaderName || sheet.headers.includes(newHeaderName)) return;
    const updatedHeaders = [...sheet.headers, newHeaderName];
    const updatedRows = sheet.rows.map(row => ({
      ...row,
      [newHeaderName]: { value: 0 }
    }));
    setSheet({
      ...sheet,
      headers: updatedHeaders,
      rows: updatedRows
    });
    setNewHeaderName('');
  };

  const handleRemoveRow = (idx: number) => {
    const filteredRows = sheet.rows.filter((_, i) => i !== idx);
    setSheet({ ...sheet, rows: filteredRows });
  };

  const handleGenerateSheetAI = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/excel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt,
          columnsCount: colsCount
        })
      });
      const data = await response.json();
      setSheet(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Convert sheet rows into plain objects for Recharts consumption
  const chartData = sheet.rows.map(row => {
    const obj: Record<string, any> = {};
    sheet.headers.forEach(h => {
      obj[h] = row[h]?.value;
    });
    return obj;
  });

  const downloadCSV = () => {
    let csvContent = "\uFEFF"; // UTF-8 BOM byte order mark
    csvContent += sheet.headers.join(",") + "\n";
    sheet.rows.forEach(row => {
      const line = sheet.headers.map(h => {
        const val = row[h]?.value ?? "";
        const valStr = String(val).replace(/"/g, '""');
        return valStr.includes(",") ? `"${valStr}"` : valStr;
      }).join(",");
      csvContent += line + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${sheet.title || 'excel-sheet'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="excel-panel">
      {/* Banner */}
      <div className="bg-gray-950 border border-emerald-500/30 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-emerald-400 mb-2 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5" />
            <span>الجداول والتحليلات الذكية - Excel Smart Database</span>
          </h3>
          <p className="text-sm text-gray-400">
            أنشئ جداولك الحسابية بشكل مؤتمت وتفاعلي بالكامل. حلول سريعة لإدارة الرواتب والمخازن والأرباح بلمسة واحدة.
          </p>
        </div>
        <div className="flex gap-2">
          {['كشف رواتب', 'إدارة مخازن', 'أرباح وخسائر'].map((tag, i) => (
            <button
              key={i}
              onClick={() => {
                let p = '';
                if(tag === 'كشف رواتب') p = 'جدول كشف رواتب الموظفين مع العلاوات والحسميات الضريبية بالتفصيل';
                if(tag === 'إدارة مخازن') p = 'جدول إدارة المخزن للأجهزة الكهربائية، الكميات، الأسعار الإجمالية والموردين';
                if(tag === 'أرباح وخسائر') p = 'ميزانية الأرباح السنوية للشركات، المبيعات الفعالة، التكاليف التشغيلية وصافي الدخل';
                setAiPrompt(p);
              }}
              className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs cursor-pointer transition-all"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Control and Inputs Column */}
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
            <h4 className="text-emerald-500 font-bold mb-2 flex items-center gap-1.5 text-sm">
              <Sparkles className="w-4 h-4" />
              توليد جدول ذكي جديد بالكامل
            </h4>
            
            <div>
              <label className="block text-xs text-gray-400 mb-1">وصف الجدول والمهمة الحسابية</label>
              <textarea 
                rows={3}
                value={aiPrompt} 
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="مثال: مبيعات المحل الشهري، رواتب فريق العمل، حساب الضرائب السنوية..."
                className="w-full bg-gray-950 border border-gray-800 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-emerald-500 text-right font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">عدد الأعمدة</label>
                <input 
                  type="number" 
                  min={2} 
                  max={15}
                  value={colsCount} 
                  onChange={(e) => setColsCount(Number(e.target.value))}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-emerald-500 text-center"
                />
              </div>
              <div className="justify-end flex flex-col">
                <button
                  onClick={handleGenerateSheetAI}
                  disabled={loading}
                  className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-1.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all w-full flex items-center justify-center gap-1"
                >
                  {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>توليد الجدول ✨</span>
                </button>
              </div>
            </div>

            <hr className="border-gray-800" />

            <h4 className="text-gray-300 font-bold text-xs">🛠️ أدوات التحكم بالخلايا واللوحة الحسابية</h4>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">محور السينات (X)</label>
                <select
                  value={sheet.chartXAxis}
                  onChange={(e) => setSheet({ ...sheet, chartXAxis: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2 text-xs text-white focus:outline-none"
                >
                  {sheet.headers.map((h, i) => (
                    <option key={i} value={h}>{h}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">محور الإحصاء (Y)</label>
                <select
                  value={sheet.chartYAxis}
                  onChange={(e) => setSheet({ ...sheet, chartYAxis: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-2 text-xs text-white focus:outline-none"
                >
                  {sheet.headers.map((h, i) => (
                    <option key={i} value={h}>{h}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">تنسيق الرسم البياني</label>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { value: 'bar', label: 'عمودي', icon: BarChart2 },
                  { value: 'line', label: 'خطي', icon: ChartIcon },
                  { value: 'area', label: 'مساحي', icon: TrendingUp },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.value}
                      onClick={() => setSheet({ ...sheet, selectedChartType: item.value as any })}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs gap-1 transition cursor-pointer ${sheet.selectedChartType === item.value ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-gray-950 border-gray-800 text-gray-400 hover:text-white'}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-gray-800 space-y-2">
              <label className="block text-xs text-gray-400 mb-1">إضافة عمود جديد للجدول</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="اسم العمود، مثلاً: الضريبة"
                  value={newHeaderName}
                  onChange={(e) => setNewHeaderName(e.target.value)}
                  className="flex-1 bg-gray-950 border border-gray-800 rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={handleAddColumn}
                  className="p-1 px-3 bg-gray-800 hover:bg-gray-700 text-emerald-400 border border-gray-700 rounded-lg text-xs cursor-pointer font-bold"
                >
                  إضافة
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Editor Spreadsheet Grid and Chart Analytics */}
        <div className="xl:col-span-8 space-y-6">
          {/* Editable Grid */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/80">
              <span className="font-bold text-gray-200 text-sm flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                محرر خلايا بابل الذكي المتكامل: {sheet.title}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={downloadCSV}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition duration-200 cursor-pointer font-bold shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>تنزيل CSV 📥</span>
                </button>
                <button
                  onClick={handleAddRow}
                  className="bg-gray-850 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition duration-200 cursor-pointer font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إضافة صف</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto max-w-full">
              <table className="w-full text-right text-xs text-gray-300 font-sans border-collapse">
                <thead className="bg-[#12131a] text-gray-400 font-bold border-b border-gray-800 uppercase tracking-tight text-[11px]">
                  <tr>
                    {sheet.headers.map((h, i) => (
                      <th key={i} className="py-3 px-4 border-l border-gray-850 first:border-l-0 text-right">{h}</th>
                    ))}
                    <th className="py-3 px-4 w-12 text-center">إجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-850 bg-gray-900/40">
                  {sheet.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-gray-800/30 transition-all font-mono">
                      {sheet.headers.map((h, hIdx) => (
                        <td key={hIdx} className="p-1 border-l border-gray-850 first:border-l-0">
                          <input
                            type="text"
                            value={row[h]?.value ?? ''}
                            onChange={(e) => handleCellChange(rIdx, h, e.target.value)}
                            disabled={h === 'صافي الأرباح' || h === 'الأرباح'}
                            className={`w-full bg-transparent border-0 focus:bg-gray-950 focus:ring-1 focus:ring-emerald-500 py-2 px-3 rounded-md text-right text-xs focus:outline-none ${h === 'صافي الأرباح' ? 'text-emerald-400 bg-emerald-950/20 font-bold' : 'text-neutral-200'}`}
                          />
                        </td>
                      ))}
                      <td className="p-1 text-center">
                        <button
                          onClick={() => handleRemoveRow(rIdx)}
                          className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition duration-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {sheet.rows.length === 0 && (
                    <tr>
                      <td colSpan={sheet.headers.length + 1} className="py-8 text-center text-gray-500 font-sans">
                        الجدول فارغ حالياً. اضغط على أداة الإضافة لتعبئة البيانات.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Automatic Dynamic Chart Dashboard widgets */}
          {sheet.rows.length > 0 && (
            <div className="bg-gray-900/50 border border-gray-800 p-5 rounded-2xl shadow-xl">
              <h4 className="text-gray-200 font-bold mb-4 flex items-center gap-2 text-sm font-sans">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                لوحة التحليلات والرسوم التلقائية - Live Analytics Dashboard
              </h4>
              
              <div className="h-64 sm:h-72 w-full font-sans text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  {sheet.selectedChartType === 'line' ? (
                    <LineChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey={sheet.chartXAxis} stroke="#666" fontSize={11} tickLine={false} />
                      <YAxis stroke="#666" fontSize={11} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0c0d12', borderColor: '#333', color: '#fff' }} />
                      <Legend />
                      <Line type="monotone" dataKey={sheet.chartYAxis} stroke="#10b981" strokeWidth={3} activeDot={{ r: 8 }} name={sheet.chartYAxis} />
                    </LineChart>
                  ) : sheet.selectedChartType === 'area' ? (
                    <AreaChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorY" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey={sheet.chartXAxis} stroke="#666" fontSize={11} tickLine={false} />
                      <YAxis stroke="#666" fontSize={11} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0c0d12', borderColor: '#333', color: '#fff' }} />
                      <Legend />
                      <Area type="monotone" dataKey={sheet.chartYAxis} stroke="#10b981" fillOpacity={1} fill="url(#colorY)" name={sheet.chartYAxis} />
                    </AreaChart>
                  ) : (
                    <BarChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey={sheet.chartXAxis} stroke="#666" fontSize={11} tickLine={false} />
                      <YAxis stroke="#666" fontSize={11} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0c0d12', borderColor: '#333', color: '#fff' }} />
                      <Legend />
                      <Bar dataKey={sheet.chartYAxis} fill="#10b981" radius={[4, 4, 0, 0]} name={sheet.chartYAxis} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Stats overview boxes */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
                <div className="p-3.5 bg-gray-950 rounded-xl border border-gray-800 text-center">
                  <span className="text-[10px] text-gray-500 uppercase font-sans">عدد السجلات</span>
                  <p className="text-xl font-bold font-mono text-emerald-400 mt-0.5">{sheet.rows.length}</p>
                </div>
                <div className="p-3.5 bg-gray-950 rounded-xl border border-gray-800 text-center">
                  <span className="text-[10px] text-gray-500 uppercase font-sans">عدد الأعمدة الإجمالي</span>
                  <p className="text-xl font-bold font-mono text-emerald-400 mt-0.5">{sheet.headers.length}</p>
                </div>
                <div className="p-3.5 bg-gray-950 rounded-xl border border-gray-800 text-center">
                  <span className="text-[10px] text-gray-500 uppercase font-sans">الربحية القصوى</span>
                  <p className="text-xl font-bold font-mono text-emerald-400 mt-0.5">
                    {Math.max(...sheet.rows.map(row => Number(row[sheet.chartYAxis]?.value || 0))).toLocaleString()} IQD
                  </p>
                </div>
                <div className="p-3.5 bg-gray-950 rounded-xl border border-gray-800 text-center">
                  <span className="text-[10px] text-gray-500 uppercase font-sans">إجمالي محور الإحصاء</span>
                  <p className="text-xl font-bold font-mono text-emerald-400 mt-0.5">
                    {sheet.rows.reduce((sum, row) => sum + Number(row[sheet.chartYAxis]?.value || 0), 0).toLocaleString()} IQD
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
