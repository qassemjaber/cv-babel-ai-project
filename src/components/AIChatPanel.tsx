/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Send, MessageSquare, RefreshCw, Layers } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIChatPanelProps {
  apiHealth: boolean;
}

export default function AIChatPanel({ apiHealth }: AIChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-chat',
      role: 'assistant',
      text: 'أهلاً بك زميلي في ديوان بابل للذكاء الاصطناعي المتقدم. أنا المساعد الشامل لـ CV BABEL AI، شلون أكدر أساعدك اليوم في كتابة كتبك الرسمية، تلخيص مناهجك، ميكنة جداول الرواتب والأكسل، أو صياغة سيرتك الذاتية؟ 🛡️',
      timestamp: '00:00'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || userInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!customPrompt) setUserInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await response.json();

      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch(e) {
      console.error(e);
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'assistant',
          text: 'عذراً زميلي العزيز، يبدو أن هناك عطب اتصال طارئ بالخادم المركزي بابل. يرجى التحقق من صيانة المفاتيح والمحاولة مجدداً.',
          timestamp: new Date().toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="ai-chat-panel">
      {/* Suggestions Column */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-gray-900/60 p-5 rounded-2xl border border-gray-800 space-y-3.5">
          <h4 className="text-amber-500 font-bold text-sm">💡 اقترحات وموجهات بابل السريعة</h4>
          <p className="text-xs text-gray-400 leading-normal text-justify">
            انقر على أي من الموجهات المقوّمة أدناه لطلب صياغتها تلقائياً عبر الذكاء الاصطناعي:
          </p>

          <div className="space-y-2 select-none">
            {[
              'اكتب لي مذكرة إجازة بليغة ورسمية لتقديمها لمدير الشركة مبيعات بابل',
              'كيف أقوم بصياغة استبيان أطروحة لقياس رضا موظفي بنك بغداد؟',
              'صغ لي بروفايل LinkedIn متميز وجذاب جداً لمهندس برمجيات ونوى ذكية',
              'ما هي خطوات إعداد كشف حساب أرباح وخسائر المحل الشهري؟'
            ].map((suggest, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(suggest)}
                className="w-full text-right p-2.5 bg-gray-950 hover:bg-gray-900/50 border border-gray-850 rounded-xl text-[11px] text-gray-300 transition duration-200 cursor-pointer block leading-snug hover:border-amber-500/20"
              >
                📝 {suggest}
              </button>
            ))}
          </div>
          <button
            onClick={() => setMessages([messages[0]])}
            className="w-full bg-gray-805 hover:bg-gray-850 border border-gray-750 text-gray-400 hover:text-white py-1.5 text-xs rounded-lg transition font-bold"
          >
            تصفير المحادثة والدردشة 🔄
          </button>
        </div>
      </div>

      {/* Main Chat Flow Messenger */}
      <div className="lg:col-span-8 flex flex-col h-[520px] bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gray-950 p-4 border-b border-gray-800 flex items-center gap-3 select-none">
          <div className="w-10 h-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-black animate-pulse">
            B
          </div>
          <div>
            <h4 className="font-bold text-xs text-gray-200">الديوان المعمد / دردشة بابل الذكية</h4>
            <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">● متصل وجاهز للتحليلات الفورية</span>
          </div>
        </div>

        {/* Chat log */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 select-text">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-6 text-justify ${msg.role === 'user' ? 'bg-amber-500 text-black rounded-tr-none' : 'bg-gray-950 text-gray-200 rounded-tl-none border border-gray-850'}`}>
                {msg.text}
                <span className="block text-[8px] text-left mt-1.5 text-gray-400 opacity-80 font-mono">{msg.timestamp}</span>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-950 border border-gray-850 rounded-2xl p-4 text-xs text-gray-400 animate-pulse font-bold">
                جاري التفكير وصياغة المستحبات البليغة... ⏳
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-4 bg-gray-950 border-t border-gray-800 flex gap-2">
          <input
            type="text"
            placeholder="اكتب استشارتك أو كتابتك المطلوبة باللغة العربية هنا..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
            className="flex-1 bg-gray-905 border border-gray-805 focus:border-amber-500 rounded-xl py-2 px-4 text-xs text-white focus:outline-none"
          />
          <button
            onClick={() => handleSendMessage()}
            className="bg-amber-500 hover:bg-amber-600 text-black p-2.5 rounded-xl active:scale-95 transition font-bold cursor-pointer"
          >
            <Send className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
}
