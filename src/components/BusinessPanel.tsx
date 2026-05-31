/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BusinessInvoice, BusinessContract } from '../types';
import { Briefcase, Plus, Trash2, ShieldCheck, Printer, Send, RefreshCw, BarChart, FileText, Settings, Sparkles, Download } from 'lucide-react';

interface BusinessPanelProps {
  apiHealth: boolean;
}

export default function BusinessPanel({ apiHealth }: BusinessPanelProps) {
  // Tabs: 'invoice' | 'contract' | 'kpi'
  const [bizTab, setBizTab] = useState<'invoice' | 'contract' | 'kpi'>('invoice');
  const [loading, setLoading] = useState(false);

  // 1. Invoice State
  const [invoice, setInvoice] = useState<BusinessInvoice>({
    invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    date: '2026-05-31',
    dueDate: '2026-06-15',
    issuerName: 'شركة بابل المحدودة للتحول التكنولوجي',
    issuerAddress: 'العراق، بغداد - الكرادة الشرقية، بابلون سنتر',
    clientName: 'مجموعة النهرين لشبكات وتكنولوجيا الاتصال',
    clientAddress: 'العراق، أربيل - شارع ١٠٠، مقابل المجمع التجاري',
    items: [
      { description: 'برمجيات أتمتة تسيير المعاملات المكتبية بابل-AI', quantity: 1, unitPrice: 12500000, total: 12500000 },
      { description: 'تأسيس وتجهيز قواعد بيانات الجداول والتحسين الهرمي', quantity: 2, unitPrice: 3500000, total: 7000000 },
      { description: 'تدريب كوادر العمل والمستندات الحكومية المؤتمتة', quantity: 5, unitPrice: 500000, total: 2500000 }
    ],
    taxRate: 5, // 5% Iraqi sales tax mockup
    discount: 1500000,
    subtotal: 22000000,
    taxAmount: 1100000,
    grandTotal: 21600000,
    notes: 'يرجى تسديد المبلغ بالدينار العراقي أو ما يعادله بالدولار طبقاً لتعميم المصرف المركزي العراقي الموقر.'
  });

  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemQty, setNewItemQty] = useState(1);
  const [newItemPrice, setNewItemPrice] = useState(100000);

  // Recalculate billing sums
  const recalculateInvoice = (currentItems: BusinessInvoice['items'], taxRate: number, discount: number) => {
    const subtotal = currentItems.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = Math.round((subtotal * taxRate) / 100);
    const grandTotal = subtotal + taxAmount - discount;
    setInvoice({
      ...invoice,
      items: currentItems,
      subtotal,
      taxAmount,
      grandTotal,
      taxRate,
      discount
    });
  };

  const handleAddItem = () => {
    if (!newItemDesc.trim()) return;
    const total = newItemQty * newItemPrice;
    const updatedItems = [...invoice.items, { description: newItemDesc, quantity: newItemQty, unitPrice: newItemPrice, total }];
    recalculateInvoice(updatedItems, invoice.taxRate, invoice.discount);
    setNewItemDesc('');
    setNewItemQty(1);
    setNewItemPrice(100000);
  };

  const handleRemoveItem = (idx: number) => {
    const updatedItems = invoice.items.filter((_, i) => i !== idx);
    recalculateInvoice(updatedItems, invoice.taxRate, invoice.discount);
  };

  // 2. Contract State
  const [contract, setContract] = useState<BusinessContract>({
    title: 'اتفاقية تقديم خدمات رقمية وميكنة سحابية متقدمة',
    parties: {
      firstParty: 'شركة بابل المحدودة للتحول الرقمي (كطرف أول مصدّر)',
      secondParty: 'شركة دجلة والفرات للخدمات والمبيعات اللوجستية (كطرف ثانٍ مستفيد)'
    },
    clauses: [
      'يلتزم الطرف الأول بتوفير بنى الميكنة وإعدادات النظم السحابية وجداول إكسل المحاسبية الخاصة بالطرف الثاني لعام ٢٠2٦ بصورة مستقرة.',
      'يتعهد الطرف الثاني بتسديد كافة العمولات والإطلاقات المستحقة بموجب الفواتير الصادرة تفادياً للغرامات ولود الرقابة اليدوية في العراق.',
      'تكون جميع المستندات والمراسلات والمخططات الرسمية والكتب ذات طابع سري ومحفوظ بالكامل بموجب هذا التعاقد ولا يتم البوح بها إلا بأمر قضائي عراقي متميز.',
      'تظل هذه الاتفاقية سارية لمدة سنة كاملة من تاريخ المباشرة وتحرر من نسختين أصليتين بيد الطرف الأول والآخر.'
    ],
    governingLaw: 'القوانين المدنية والتجارية العراقية السارية في محاكم بغداد الكرخ/الرصافة الموقرة',
    effectiveDate: '2026-05-31'
  });

  const [newClause, setNewClause] = useState('');

  const handleAddClause = () => {
    if (!newClause.trim()) return;
    setContract({
      ...contract,
      clauses: [...contract.clauses, newClause]
    });
    setNewClause('');
  };

  const handleGenerateContractAI = () => {
    setLoading(true);
    setTimeout(() => {
      // Dynamic updates via AI mockup representation
      setContract({
        ...contract,
        title: 'عقد استشارات تكنولوجية وميكنة فواتير الشركات',
        clauses: [
          'يلتزم الطرف الأول بوضع اللوحات البيانية KPI والرسوم التلقائية لتنظيم الأرباح والخسائر وحركة مخازن البضائع.',
          ...contract.clauses
        ]
      });
      setLoading(false);
    }, 1000);
  };

  const downloadInvoicePDF = () => {
    const element = document.getElementById('business-invoice-print-area');
    if (!element) return;
    const opt = {
      margin:       [8, 10, 8, 10],
      filename:     `invoice-${invoice.invoiceNumber}.pdf`,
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

  const downloadContractPDF = () => {
    const element = document.getElementById('business-contract-print-area');
    if (!element) return;
    const opt = {
      margin:       [8, 10, 8, 10],
      filename:     `contract-${Date.now()}.pdf`,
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
    <div className="space-y-6" id="business-panel">
      {/* Sub tabs */}
      <div className="flex border-b border-gray-805 gap-2 overflow-x-auto pb-1 max-w-full">
        <button
          onClick={() => setBizTab('invoice')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${bizTab === 'invoice' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          🧾 إنشاء الفواتير وعروض الأسعار
        </button>
        <button
          onClick={() => setBizTab('contract')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${bizTab === 'contract' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          📜 الاتفاقيات وعقود العمل الإدارية
        </button>
        <button
          onClick={() => setBizTab('kpi')}
          className={`py-2 px-3.5 font-bold text-xs shrink-0 rounded-t-xl transition cursor-pointer ${bizTab === 'kpi' ? 'bg-amber-500/10 text-amber-400 border-t-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
        >
          📊 لوحات الأداء ومؤشرات الـ KPI
        </button>
      </div>

      {bizTab === 'invoice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5">
                <Plus className="w-4 h-4" />
                إضافة بند مالي جديد للفاتورة
              </h4>

              <div>
                <label className="block text-xs text-gray-400 mb-1">وصف المخدم / الخدمة الفنية</label>
                <input 
                  type="text" 
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  placeholder="مثال: ترخيص ميكنة الأعمال السنوية بابل"
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">الكمية</label>
                  <input 
                    type="number" 
                    min={1}
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(Number(e.target.value))}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">سعر الوحدة (IQD)</label>
                  <input 
                    type="number" 
                    step={50000}
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-center font-mono"
                  />
                </div>
              </div>

              <button
                onClick={handleAddItem}
                className="w-full bg-gray-800 hover:bg-gray-700 text-amber-400 font-bold py-2 rounded-lg text-xs cursor-pointer active:scale-95 transition"
              >
                + إلحاق البند بالحساب الفعال
              </button>

              <hr className="border-gray-800" />

              <h4 className="text-gray-300 font-bold text-xs mb-2">📌 المبيعات والضرائب والخصومات السنوية</h4>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">معدل الضريبة (%)</label>
                  <input 
                    type="number" 
                    value={invoice.taxRate}
                    onChange={(e) => recalculateInvoice(invoice.items, Number(e.target.value), invoice.discount)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-center font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">قيمة الخصم الكلي (IQD)</label>
                  <input 
                    type="number" 
                    step={100000}
                    value={invoice.discount}
                    onChange={(e) => recalculateInvoice(invoice.items, invoice.taxRate, Number(e.target.value))}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-center font-mono"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Paper Bill Sheet Preview Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
              <span className="text-xs text-gray-400">🧾 فاتورة بيع ومقايسة مالية مرقمة جاهزة للطباعة</span>
              <div className="flex gap-2">
                <button
                  onClick={downloadInvoicePDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition duration-200 cursor-pointer shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>تنزيل الفاتورة PDF 📥</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-gray-900 border border-gray-850 hover:bg-gray-800 text-gray-305 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs transition duration-200 cursor-pointer font-bold"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-450" />
                  <span>طباعة 🖨️</span>
                </button>
              </div>
            </div>

            <div id="business-invoice-print-area" className="bg-white text-gray-900 shadow-2xl rounded-2xl border-2 border-gray-200 p-8 md:p-10 font-sans text-right select-text min-h-[700px] leading-relaxed relative flex flex-col justify-between print:shadow-none print:border-none print:rounded-none">
              
              {/* Header Invoice branding block */}
              <div>
                <div className="flex justify-between items-start border-b border-gray-200 pb-5 mb-5">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 flex items-center gap-1">{invoice.issuerName}</h3>
                    <p className="text-[11px] text-gray-500 mt-1">{invoice.issuerAddress}</p>
                  </div>
                  <div className="text-left font-mono text-xs text-gray-800">
                    <h4 className="text-sm font-black text-amber-600 uppercase">فاتـورة حسـاب رسمـيـة</h4>
                    <p className="mt-1"><span className="font-bold text-gray-500">العـدد:</span> {invoice.invoiceNumber}</p>
                    <p><span className="font-bold text-gray-500">التـاريخ:</span> {invoice.date}</p>
                    <p><span className="font-bold text-gray-500">الاستحقاق:</span> {invoice.dueDate}</p>
                  </div>
                </div>

                {/* Billing client */}
                <div className="mb-6 bg-gray-50 p-4 rounded-xl border border-gray-150 inline-block w-full">
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block mb-1">العميل الفاتح للحساب / الموجه إليه</span>
                  <h4 className="font-bold text-xs text-gray-800">{invoice.clientName}</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">{invoice.clientAddress}</p>
                </div>

                {/* Items Table */}
                <div className="overflow-x-auto my-4">
                  <table className="w-full text-right text-xs text-gray-800 border-collapse">
                    <thead className="bg-gray-100 font-bold border-b-2 border-gray-200 text-gray-600 text-[11px]">
                      <tr>
                        <th className="py-2.5 px-3 max-w-[50%]">وصف الخدمة / البند المستحق</th>
                        <th className="py-2.5 px-3 text-center w-16">الكمية</th>
                        <th className="py-2.5 px-3 text-left w-24">سعر الوحدة</th>
                        <th className="py-2.5 px-3 text-left w-32 border-r">الإجمالي</th>
                        <th className="py-2.5 px-3 text-center w-12 print:hidden">تعديل</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-sans">
                      {invoice.items.map((item, id) => (
                        <tr key={id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 text-gray-800 leading-relaxed font-bold">{item.description}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{item.quantity}</td>
                          <td className="py-2.5 px-3 text-left font-mono">{item.unitPrice.toLocaleString()} IQD</td>
                          <td className="py-2.5 px-3 text-left font-mono font-bold text-gray-900 border-r">{item.total.toLocaleString()} IQD</td>
                          <td className="py-2.5 px-3 text-center print:hidden">
                            <button
                              onClick={() => handleRemoveItem(id)}
                              className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1 rounded transition cursor-pointer"
                            >
                              <Trash2 className="w-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totals computation bottom */}
              <div>
                <div className="border-t-2 border-gray-200 pt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  
                  {/* Left Notes column */}
                  <div className="md:col-span-7 bg-gray-50 p-4 rounded-xl text-[10px] text-gray-500 leading-normal border border-gray-150">
                    <h5 className="font-bold text-gray-700 mb-1">📝 ملاحظات وتوجيهات التسديد:</h5>
                    <p>{invoice.notes}</p>
                    <div className="mt-3 flex gap-4 text-[9px] font-bold text-gray-400">
                      <span>الختم: بابلون للحلول</span>
                      <span>توقيع المدير المالي المفوض</span>
                    </div>
                  </div>

                  {/* Right Totals math column */}
                  <div className="md:col-span-5 text-left text-xs space-y-1.5 font-mono">
                    <div className="flex justify-between text-gray-600">
                      <span className="font-sans text-right">المجموع الفرعي:</span>
                      <span className="font-bold">{invoice.subtotal.toLocaleString()} IQD</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span className="font-sans text-right">المبيعات الضريبية ({invoice.taxRate}%):</span>
                      <span className="font-bold">+{invoice.taxAmount.toLocaleString()} IQD</span>
                    </div>
                    {invoice.discount > 0 && (
                      <div className="flex justify-between text-emerald-600 bg-emerald-50 py-0.5 px-1.5 rounded">
                        <span className="font-sans text-right">الخصم والحسميات:</span>
                        <span className="font-bold">-{invoice.discount.toLocaleString()} IQD</span>
                      </div>
                    )}
                    <hr className="border-gray-250" />
                    <div className="flex justify-between text-gray-900 text-[13px] bg-amber-500/10 p-2.5 rounded border border-amber-500/30">
                      <span className="font-sans text-right font-black">المجموع الكلي النهائي:</span>
                      <span className="font-black text-amber-700">{invoice.grandTotal.toLocaleString()} IQD</span>
                    </div>
                  </div>
                </div>

                <div className="text-center text-[9px] text-gray-400 uppercase tracking-widest border-t border-gray-150 pt-5 mt-6 font-mono font-bold select-none">
                  Thank you for your business - شكراً لثقتكم بمجموعتنا لعام 2026
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {bizTab === 'contract' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-amber-500 font-bold mb-1 text-xs flex items-center gap-1.5 font-sans">
                <ShieldCheck className="w-4 h-4" />
                تحضير وتنسيق العقود والاتحادات التجارية
              </h4>

              <div>
                <label className="block text-xs text-gray-400 mb-1">عنوان موضوع العقد السري</label>
                <input 
                  type="text" 
                  value={contract.title}
                  onChange={(e) => setContract({ ...contract, title: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-500 text-right"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">الطرف الأول (المصدر)</label>
                <input 
                  type="text" 
                  value={contract.parties.firstParty}
                  onChange={(e) => setContract({ ...contract, parties: { ...contract.parties, firstParty: e.target.value } })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">الطرف الثاني (المستدعي)</label>
                <input 
                  type="text" 
                  value={contract.parties.secondParty}
                  onChange={(e) => setContract({ ...contract, parties: { ...contract.parties, secondParty: e.target.value } })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">القانون الحاكم للنزاعات</label>
                <input 
                  type="text" 
                  value={contract.governingLaw}
                  onChange={(e) => setContract({ ...contract, governingLaw: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-white text-right text-[11px]"
                />
              </div>

              <div className="pt-2 border-t border-gray-800 space-y-1.5">
                <label className="block text-xs text-gray-400 mb-0.5">صياغة وإلحاق مادة تعاقدية جديدة (Clause)</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="مثال: مادة ملزمة بالتعويض في حال الإسقاط العمد..."
                    value={newClause}
                    onChange={(e) => setNewClause(e.target.value)}
                    className="flex-1 bg-gray-950 border border-gray-800 rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={handleAddClause}
                    className="p-1 px-3 bg-gray-800 hover:bg-gray-700 text-amber-400 border border-gray-700 rounded-lg text-xs cursor-pointer font-bold"
                  >
                    ألحق
                  </button>
                </div>
              </div>

              <button
                onClick={handleGenerateContractAI}
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold py-2.5 rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Sparkles className="w-4 h-4 text-black" />}
                <span>تحسين وتوليد ديباجة العقد بدقة 📜</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
              <span className="text-xs text-gray-400">📜 عقد أو اتفاقية شراكة مرقفة معتمدة وجاهزة للتصدير</span>
              <div className="flex gap-2">
                <button
                  onClick={downloadContractPDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition duration-200 cursor-pointer shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>تنزيل العقد PDF 📥</span>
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

            <div id="business-contract-print-area" className="bg-white text-gray-900 p-8 md:p-12 shadow-2xl rounded-2xl border border-gray-200 relative font-serif text-right overflow-hidden min-h-[640px] leading-relaxed pr-1 select-text">
              
              <div className="border-b-2 border-gray-900 pb-3 text-center mb-6">
                <h3 className="font-extrabold text-base text-gray-900">{contract.title}</h3>
                <p className="text-[10px] text-gray-500 font-sans mt-1">وثيقة تعاقد إدارية معتمدة لحفّ الحقوق والتعاملات المتبادلة</p>
              </div>

              <div className="space-y-4 text-sm text-gray-800 leading-7">
                <p className="font-bold text-gray-900 border-r-4 pr-2 border-gray-900 bg-gray-50 p-2 text-xs">
                  إنه في يوم الموافق {contract.effectiveDate} قد أبرم هذا العقد السري والمشروع بين كلاً من:
                </p>
                <p><span className="font-bold text-gray-900 text-xs">● الطرف الأول (مقدم الخدمة المصدّر):</span> {contract.parties.firstParty}</p>
                <p><span className="font-bold text-gray-900 text-xs">● الطرف الثاني (العميل المستدعي والمستبين):</span> {contract.parties.secondParty}</p>

                <p className="indent-4 text-xs font-serif text-justify mt-3">
                  بعد إقرار الطرفين بكامل أهليتهما القانونية والشرعية العظمى وجرى الاتفاق والتنسيق والتراض المتبادل لتسيير الأعمال والأرباح بامتياز، تم التحصين على الالتزام الصارم بالبنود التفصيلية والضوابط الآتية:
                </p>

                <div className="space-y-3.5 pt-2">
                  {contract.clauses.map((cls, idx) => (
                    <div key={idx} className="relative pr-5">
                      <span className="absolute right-0 text-xs font-extrabold text-gray-900 font-sans">{idx + 1}.</span>
                      <p className="text-xs text-justify font-serif text-gray-700 leading-6">{cls}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 p-3 rounded-lg text-xs mt-4">
                  <p className="font-bold text-gray-900">⚖️ القانون الحاكم والاختصاص القضائي الموحد:</p>
                  <p className="text-gray-600 mt-1 text-[11px] leading-snug">{contract.governingLaw}</p>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-2 gap-8 text-center mt-12 pt-6 border-t font-sans border-gray-250 text-xs">
                <div>
                  <h5 className="font-black text-gray-900 text-xs">توقيع الطرف الأول</h5>
                  <p className="text-gray-400 italic text-[11px] mt-1">(المهندس الإداري المفوض بابل)</p>
                </div>
                <div>
                  <h5 className="font-black text-gray-900 text-xs">توقيع الطرف الثاني</h5>
                  <p className="text-gray-400 italic text-[11px] mt-1">(الجهة المستدعية والمستفيدة)</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {bizTab === 'kpi' && (
        <div className="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-200">📊 لوحة أداء مؤشرات الإنجاز التنفيذية للشركات - KPI Control Room</h3>
            <p className="text-xs text-gray-400 mt-1">تتبع جودة وحصر المعاملات الإيجابية وسهولة ومؤشرات مردود الأعمال بالذكاء السحابي المتميز.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-gray-950 border border-gray-800 rounded-xl space-y-2 relative overflow-hidden">
              <span className="text-[10px] text-gray-500 uppercase font-sans">صافي الدخل الربحي السنوي</span>
              <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">٧٤,٢٥٠,٠٠٠ <span className="text-xs font-sans">د.ع</span></p>
              <div className="text-[9px] text-emerald-400/80 bg-emerald-500/10 py-1 px-2.5 rounded-md inline-block font-sans">
                ▲ صعود بنسبة ١٢% عن الربع المنصرم
              </div>
            </div>

            <div className="p-5 bg-gray-950 border border-gray-800 rounded-xl space-y-2 relative overflow-hidden">
              <span className="text-[10px] text-gray-500 uppercase font-sans">مؤشرات الجودة وحصر المعاملات</span>
              <p className="text-2xl font-bold font-mono text-amber-500 mt-1">٩٤.٢ %</p>
              <div className="text-[9px] text-amber-500/80 bg-amber-500/10 py-1 px-2.5 rounded-md inline-block font-sans">
                ★ كفاءة ميكنة قياسية ممتازة لعام ٢٠٢٦
              </div>
            </div>

            <div className="p-5 bg-gray-950 border border-gray-800 rounded-xl space-y-2 relative overflow-hidden">
              <span className="text-[10px] text-gray-500 uppercase font-sans">معدلات حرق وحسميات الكلفة</span>
              <p className="text-2xl font-bold font-mono text-red-400 mt-1">١٢,٤٠٠,٠٠٠ <span className="text-xs font-sans">د.ع</span></p>
              <div className="text-[9px] text-red-400/80 bg-red-500/10 py-1 px-2.5 rounded-md inline-block font-sans">
                ▼ تقلص كبير وهام في استهلاك المستندات الورقية
              </div>
            </div>
          </div>

          {/* KPI Dashboard grid table mock list */}
          <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 space-y-3">
            <h4 className="text-gray-200 font-bold text-xs flex items-center gap-1">
              <BarChart className="w-4 h-4 text-amber-500" />
              <span>تقارير كفاءة المزامنة وأداء فريق تسيير الأعمال ببابل</span>
            </h4>
            <div className="space-y-2">
              {[
                { title: 'تحسين ومعالجة الفواتير الفائتة', progress: 85, color: 'bg-emerald-500', metrics: '85/100 معاملة ناجزة' },
                { title: 'دمج أرشيف الكتب الإدارية العراقية', progress: 40, color: 'bg-amber-500', metrics: '40/100 وثيقة مؤرشفة' },
                { title: 'تعيين السير والمستندات بـ LinkedIn & ATS', progress: 95, color: 'bg-indigo-500', metrics: 'مستوى استجابة سريع وممتاز' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-gray-900 border border-gray-850 rounded-lg flex items-center justify-between text-xs gap-4 font-sans">
                  <div className="w-1/3 text-right">
                    <p className="font-bold text-gray-200">{item.title}</p>
                    <span className="text-[10px] text-gray-500">{item.metrics}</span>
                  </div>
                  <div className="w-1/2 bg-gray-950 rounded-full h-2.5 overflow-hidden border border-gray-850">
                    <div className={`${item.color} h-2.5 rounded-full`} style={{ width: `${item.progress}%` }} />
                  </div>
                  <span className="w-12 text-left font-bold font-mono text-amber-400">{item.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
