/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, RefreshCw, Layers, ShieldAlert, Sparkles, Download, Settings } from 'lucide-react';

interface FilesPanelProps {
  apiHealth: boolean;
}

export default function FilesPanel({ apiHealth }: FilesPanelProps) {
  const [activeAction, setActiveAction] = useState<'merge' | 'compress' | 'convert' | 'sign'>('merge');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // Simulated files log
  const [files, setFiles] = useState([
    { name: 'قرار_التعيين_المكتب_التنفيذي.docx', type: 'docx', size: '2.4 MB', status: 'جاهز للتحويل', date: '2026-05-31' },
    { name: 'كشف_رواتب_الموظفين_وزارة_المالية.xlsx', type: 'xlsx', size: '1.8 MB', status: 'جاهز للضغط', date: '2026-05-31' },
    { name: 'طلب_أطروحة_التحول_الرقمي_النهائي.pdf', type: 'pdf', size: '14.5 MB', status: 'تم التوقيع بنجاح', date: '2026-05-30' }
  ]);

  const handleActionAll = () => {
    setLoading(true);
    setTimeout(() => {
      // Simulate file conversion or action with status updates
      const updated = files.map(file => {
        if (activeAction === 'convert' && file.type === 'docx') {
          return { ...file, name: file.name.replace('.docx', '.pdf'), type: 'pdf', status: 'تحول بنجاح لـ PDF 🌟' };
        }
        if (activeAction === 'compress' && file.type === 'pdf') {
          return { ...file, size: '5.1 MB', status: 'تم الضغط بنسبة ٦٥% دون خسارة الجودة' };
        }
        if (activeAction === 'sign' && file.type === 'pdf') {
          return { ...file, name: file.name.replace('.pdf', '_موقع.pdf'), status: 'تم الختم والتوقيع الإلكتروني الحازم 🛡️' };
        }
        return file;
      });
      setFiles(updated);
      setLoading(false);
    }, 1500);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFile = {
        name: e.dataTransfer.files[0].name,
        type: e.dataTransfer.files[0].name.split('.').pop() || 'pdf',
        size: (e.dataTransfer.files[0].size / (1024 * 1024)).toFixed(1) + ' MB',
        status: 'مرفق وجاهز للتجهيز',
        date: new Date().toISOString().split('T')[0]
      };
      setFiles([...files, newFile]);
    }
  };

  const handleAddSampleFile = () => {
    setFiles([
      ...files,
      { name: 'تقرير_التدريب_الصيفي_البصرة.pdf', type: 'pdf', size: '5.4 MB', status: 'مرفق وجاهز للتجهيز', date: '2026-05-31' }
    ]);
  };

  const handleRemoveFile = (idx: number) => {
    setFiles(files.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6" id="files-panel">
      {/* Utility Grid controls header */}
      <div className="bg-gray-950 border border-amber-500/30 p-5 rounded-2xl">
        <h3 className="text-xl font-bold text-amber-500 mb-2 flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-500" />
          <span>مركز معالجة وضغط وتوقيع الملافات ومستندات الـ PDF 📂</span>
        </h3>
        <p className="text-sm text-gray-400">
          ادمج أوراق وخرائط الـ PDF، اضغط حجم الكتب للمكافحة، وحوّل وثائق الوورد والبيانات لإكسل، مع الختم الرقمي الموحد.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Drag zone panel */}
        <div className="lg:col-span-5 space-y-4">
          <div 
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition flex flex-col items-center justify-center min-h-[220px] select-none cursor-pointer ${dragActive ? 'border-amber-500 bg-amber-500/5' : 'border-gray-800 bg-gray-900/40 hover:border-gray-750'}`}
          >
            <Upload className="w-10 h-10 text-amber-500 animate-pulse mb-3" />
            <h4 className="font-bold text-gray-200 text-sm">اسحب وأفلت ملفات الـ PDF أو Word هنا</h4>
            <p className="text-xs text-gray-500 mt-1">الحد الأقصى للمرفق المعالج هو 35 ميغابايت.</p>
            
            <div className="flex gap-2 mt-4 shrink-0">
              <button
                type="button"
                onClick={handleAddSampleFile}
                className="bg-gray-800 hover:bg-gray-750 text-[10px] font-bold text-gray-300 py-1.5 px-3 rounded-lg border border-gray-700 cursor-pointer"
              >
                + إرفاق نموذج تجريبي أوتوماتيكياً
              </button>
            </div>
          </div>

          {/* Quick choices layout */}
          <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-3.5">
            <h4 className="text-amber-500 font-bold text-xs">🛠️ اختر وظيفة المعالجة السريعة</h4>
            
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'merge', label: '🤝 دمج الكتب بملف واحد' },
                { id: 'compress', label: '🗜️ ضغط الحجم لـ ٦٥%' },
                { id: 'convert', label: '🔄 تحويل الصيغ والامتداد' },
                { id: 'sign', label: '🛡️ الختم والتدقيق الرقمي' }
              ].map((act) => (
                <button
                  key={act.id}
                  onClick={() => setActiveAction(act.id as any)}
                  className={`py-2.5 px-2 text-[11px] rounded-lg border font-bold text-center cursor-pointer transition ${activeAction === act.id ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-gray-955 border-gray-800 text-gray-400 hover:text-white'}`}
                >
                  {act.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleActionAll}
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition flex items-center justify-center gap-1.5"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <CheckCircle className="w-4 h-4 text-black" />}
              <span>تنفيذ وتطهير حزمة الملفات الفعالة ⚡</span>
            </button>
          </div>
        </div>

        {/* Right processed items logs list */}
        <div className="lg:col-span-7">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-6 space-y-4">
            <h4 className="text-gray-200 font-bold text-xs flex items-center justify-between border-b border-gray-850 pb-2.5">
              <span>📋 قائمة المرفقات وقيد المعالجة الحالية</span>
              <span className="text-[10px] font-mono font-bold text-amber-400">{files.length} مستند</span>
            </h4>

            {files.length > 0 ? (
              <div className="space-y-2.5 max-h-[360px] overflow-y-auto">
                {files.map((file, idx) => (
                  <div key={idx} className="p-3.5 bg-gray-950 border border-gray-850 rounded-xl flex items-center justify-between gap-4 font-sans text-xs">
                    <div className="flex items-start gap-2.5 max-w-[65%] text-right font-sans">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-[10px] shrink-0 ${file.type === 'pdf' ? 'bg-red-600' : file.type === 'xlsx' ? 'bg-emerald-600' : 'bg-amber-600'}`}>
                        {file.type.toUpperCase()}
                      </span>
                      <div className="truncate">
                        <h5 className="font-bold text-gray-250 truncate">{file.name}</h5>
                        <div className="flex items-center gap-2 mt-0.5 text-[10px]">
                          <span className="text-gray-500 font-mono font-bold">{file.size}</span>
                          <span className="text-gray-400 shrink-0 font-bold">{file.status}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 select-none">
                      <button
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = '#';
                          link.setAttribute('download', file.name);
                          alert(`بواسطة CV BABEL AI: جاري تحميل ملفك الموثوق (${file.name}) كأرشيف معالج بنجاح.`);
                        }}
                        className="p-1 px-2.5 bg-gray-900 border border-gray-800 hover:border-amber-500/30 text-amber-400 hover:text-white rounded-lg text-[10px] cursor-pointer font-bold flex items-center gap-1 transition"
                      >
                        <Download className="w-3" />
                        <span>تحميل</span>
                      </button>
                      <button
                        onClick={() => handleRemoveFile(idx)}
                        className="text-gray-500 hover:text-red-400 bg-gray-900 border border-gray-800 hover:bg-neutral-900 p-1 rounded-lg transition shrink-0 cursor-pointer"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center text-gray-600 flex flex-col items-center justify-center gap-3">
                <FileText className="w-12 h-12 text-gray-800" />
                <div>
                  <h4 className="font-bold text-gray-400">قائمة المستندات فارغة بالكامل</h4>
                  <p className="text-xs text-gray-500 mt-1">تستطيع سحب ملف كـ Excel أو Word لفرز ومزامنة المعطيات.</p>
                </div>
              </div>
            )}

            <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/20 text-[10.5px] text-gray-400 leading-normal text-justify">
              🔒 **التزام الأمان بابل**: تلتزم بوابتنا بمكافحة التجسس والسرقة وسحب الملفات خارج المتصفح، حيث تكتمل كل الفك والتحليلات وقواطع المستندات داخل جهازك محلياً لضمان الخصوصية الوطنية.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
