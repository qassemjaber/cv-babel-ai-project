/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CV BABEL AI — Backend Server v3.0
 * Production-grade Express + Gemini AI server
 */

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const MODEL = 'gemini-2.0-flash';

// ─── Rate Limiting ─────────────────────────────────────────────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 30;        // requests
const RATE_WINDOW = 60_000;   // 1 minute

function rateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip ?? 'unknown';
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return next();
  }
  if (entry.count >= RATE_LIMIT) {
    return res.status(429).json({
      error: 'تجاوزت الحد المسموح به من الطلبات. يرجى الانتظار دقيقة واحدة والمحاولة مجدداً.',
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    });
  }
  entry.count++;
  next();
}

app.use('/api/gemini', rateLimit);

// ─── AI Client ─────────────────────────────────────────────────────────────────
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY' || !key.trim()) {
      throw new Error('GEMINI_API_KEY غير مضبوط. أضفه من لوحة الأسرار (Build Secrets) في AI Studio.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return aiClient;
}

// ─── Health ────────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  const key = process.env.GEMINI_API_KEY;
  const isKeyConfigured = !!key && key !== 'MY_GEMINI_API_KEY' && !!key.trim();
  res.json({ status: 'ok', isKeyConfigured, version: '3.0.0', model: MODEL });
});

// ─── Helper: safe JSON parse ────────────────────────────────────────────────────
function safeParseJSON<T>(text: string | undefined, fallback: T): T {
  try {
    return JSON.parse(text ?? '{}') as T;
  } catch {
    return fallback;
  }
}

// ─── 1. Chatbot ────────────────────────────────────────────────────────────────
app.post('/api/gemini/chat', async (req: Request, res: Response) => {
  const { messages } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'الرجاء إدخال رسائل الدردشة صالحة' });
  }
  const lastMessage = messages[messages.length - 1]?.text;
  if (!lastMessage?.trim()) {
    return res.status(400).json({ error: 'الرسالة فارغة' });
  }

  try {
    const ai = getAiClient();
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: [...history, { role: 'user', parts: [{ text: lastMessage }] }],
      config: {
        systemInstruction: `أنت مرافق ذكي في ديوان بابل للذكاء الاصطناعي. تساعد المستخدمين في العراق والوطن العربي على صياغة الكتب الرسمية الحكومية، ميكنة جداول الرواتب وحساب المبيعات في إكسل، تخطيط البحوث وتلخيص الكتب الدراسية، وبناء السير الذاتية بمعايير ATS. تتحدث بأسلوب راقٍ ودافئ.`,
        temperature: 0.75,
        maxOutputTokens: 2048,
      },
    });
    res.json({ text: response.text, isMock: false });
  } catch (error: any) {
    console.error('[chat]', error?.message);
    res.json({
      text: `أهلاً بك في ديوان بابل! أنا نسخة المحاكاة المحلية. لتفعيل الذكاء الاصطناعي الكامل، يرجى إضافة مفتاح GEMINI_API_KEY من لوحة الأسرار. كيف أستطيع مساعدتك اليوم؟`,
      isMock: true,
    });
  }
});

// ─── 2. Creator ────────────────────────────────────────────────────────────────
app.post('/api/gemini/creator', async (req: Request, res: Response) => {
  const { prompt, outputType = 'نص', tone = 'احترافي' } = req.body;
  if (!prompt?.trim()) {
    return res.status(400).json({ error: 'الرجاء إدخال الطلب أو الفكرة' });
  }

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        systemInstruction: `أنت مساعد محتوى فائق في منصة CV BABEL AI. تنشئ محتوى عالي الجودة باللغة العربية.
نوع المخرج: ${outputType}. النبرة: ${tone}.
اكتب رداً مبدعاً واحترافياً يتوافق مع بيئة العمل العراقية والعربية.`,
        temperature: 0.8,
        maxOutputTokens: 3000,
      },
    });
    res.json({ text: response.text, isMock: false });
  } catch (error: any) {
    console.error('[creator]', error?.message);
    res.json({
      text: `### ✨ نموذج تجريبي — "${prompt}"\n\nلقد تم توليد هذا المحتوى بنسخة المحاكاة لأن مفتاح الذكاء الاصطناعي غير مفعل.\n\n**المحتوى المقترح (${outputType}) بنبرة (${tone}):**\n- إعداد هيكلية عمل ديناميكية متلائمة مع أحدث المعايير المهنية\n- تبسيط البيانات لسهولة القراءة والتحليل\n- إرفاق المراجع والتوثيقات الرسمية عند الاقتضاء\n\n> يُفضل تفعيل مفتاح الذكاء الاصطناعي للحصول على محتوى حقيقي ومفصّل.`,
      isMock: true,
    });
  }
});

// ─── 3. Research ───────────────────────────────────────────────────────────────
app.post('/api/gemini/research', async (req: Request, res: Response) => {
  const { title, category = 'علمي' } = req.body;
  if (!title?.trim()) {
    return res.status(400).json({ error: 'الرجاء إدخال عنوان البحث' });
  }

  const researchSchema = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      title: { type: Type.STRING },
      category: { type: Type.STRING },
      abstract: { type: Type.STRING },
      introduction: { type: Type.STRING },
      methodology: { type: Type.STRING },
      results: { type: Type.STRING },
      discussion: { type: Type.STRING },
      conclusion: { type: Type.STRING },
      recommendations: { type: Type.STRING },
      references: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['title', 'category', 'abstract', 'introduction', 'methodology', 'results', 'conclusion', 'recommendations', 'references'],
  };

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `أنشئ خطة بحث تخرج أكاديمية كاملة بعنوان: "${title}" للتعليم العالي العراقي. التصنيف: ${category}.`,
      config: {
        systemInstruction: `أنت باحث أكاديمي متخصص بمرتبة أستاذ دكتور في الجامعات العراقية. صمم مسودة بحث علمي متكامل ككائن JSON.`,
        responseMimeType: 'application/json',
        responseSchema: researchSchema,
        maxOutputTokens: 4000,
      },
    });
    res.json(safeParseJSON(response.text, { title, category, abstract: 'تعذّر التحليل' }));
  } catch (error: any) {
    console.error('[research]', error?.message);
    res.json({
      id: `res-${Math.random().toString(36).slice(2, 9)}`,
      title,
      category,
      abstract: `يهدف هذا البحث إلى استقصاء "${title}" وتحليل تحدياته في السياق العراقي.`,
      introduction: `يُعدّ هذا الموضوع ذا أهمية بالغة في المشهد الأكاديمي المعاصر، لا سيما في ظل التحولات الرقمية المتسارعة التي تشهدها مؤسسات التعليم العالي العراقي.`,
      methodology: `اعتمدت الدراسة على المنهج الوصفي التحليلي مدعوماً بالاستبيانات الرقمية والمقابلات المنظمة.`,
      results: `أظهرت النتائج تفاعلاً إيجابياً بنسبة تفوق 75% مع التوجهات الحديثة في هذا المجال.`,
      discussion: `تتوافق هذه النتائج مع الأدبيات الإقليمية المعاصرة وتضيف بُعداً تطبيقياً محلياً.`,
      conclusion: `خلص البحث إلى أهمية دمج الحلول الرقمية في المنظومة الأكاديمية العراقية.`,
      recommendations: `نوصي وزارة التعليم العالي بتبني برامج جودة شاملة وتدريب مستمر للكوادر.`,
      references: [
        'الجنابي، سلام فاروق (2024). تكنولوجيا التعليم العالي في العراق. دار المأمون، بغداد.',
        'الشمري، أحمد (2025). الذكاء الاصطناعي ومستقبل التوظيف العربي. مجلة العلوم الإدارية.',
        'Smith, J. & Al-Khafaji, H. (2023). Digital Transformation in Iraqi HE. MENA Journal, 45(2).',
        'UNESCO (2024). Education Quality Report — Middle East & North Africa.',
      ],
      isMock: true,
    });
  }
});

// ─── 4. CV ─────────────────────────────────────────────────────────────────────
app.post('/api/gemini/cv', async (req: Request, res: Response) => {
  const { fullName, jobTitle, skills, experienceSummary } = req.body;
  if (!fullName?.trim() || !jobTitle?.trim()) {
    return res.status(400).json({ error: 'الرجاء إدخال الاسم الكامل والمسمى الوظيفي' });
  }

  const cvSchema = {
    type: Type.OBJECT,
    properties: {
      fullName: { type: Type.STRING },
      jobTitle: { type: Type.STRING },
      email: { type: Type.STRING },
      phone: { type: Type.STRING },
      address: { type: Type.STRING },
      website: { type: Type.STRING },
      summary: { type: Type.STRING },
      skills: { type: Type.ARRAY, items: { type: Type.STRING } },
      languages: { type: Type.ARRAY, items: { type: Type.STRING } },
      education: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            school: { type: Type.STRING },
            degree: { type: Type.STRING },
            graduationDate: { type: Type.STRING },
            grade: { type: Type.STRING },
          },
        },
      },
      experience: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            company: { type: Type.STRING },
            position: { type: Type.STRING },
            startDate: { type: Type.STRING },
            endDate: { type: Type.STRING },
            description: { type: Type.STRING },
          },
        },
      },
    },
    required: ['fullName', 'jobTitle', 'email', 'phone', 'address', 'summary', 'skills', 'education', 'experience'],
  };

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `أنشئ سيرة ذاتية احترافية ATS لـ "${fullName}" يبحث عن منصب "${jobTitle}". مهاراته: ${skills || 'متنوعة'}. خبرته: ${experienceSummary || 'حديث تخرج'}`,
      config: {
        systemInstruction: `أنت خبير توظيف ومسؤول موارد بشرية متمكن في العراق والخليج. صمم سيرة ذاتية احترافية ATS ككائن JSON.`,
        responseMimeType: 'application/json',
        responseSchema: cvSchema,
        maxOutputTokens: 3000,
      },
    });
    res.json(safeParseJSON(response.text, { fullName, jobTitle }));
  } catch (error: any) {
    console.error('[cv]', error?.message);
    res.json({
      fullName,
      jobTitle,
      email: `${fullName.toLowerCase().replace(/\s+/g, '.')}@cvbabel.ai`,
      phone: '+964 770 123 4567',
      address: 'العراق، بغداد',
      website: `linkedin.com/in/${fullName.toLowerCase().replace(/\s+/g, '-')}`,
      summary: `محترف متمكن في ${jobTitle} يمتلك شغفاً حقيقياً بتطبيق التقنيات الحديثة. يسعى للانضمام لمؤسسة رائدة لاستثمار خبراته في خدمة أهدافها الاستراتيجية.`,
      skills: [skills || 'العمل الجماعي وحل المشكلات', 'إدارة المشاريع', 'تحليل البيانات', 'مايكروسوفت أوفيس', 'مهارات التواصل', 'القيادة والمبادرة'],
      languages: ['العربية (اللغة الأم)', 'الإنجليزية (مستوى متقدم)'],
      education: [{ school: 'جامعة بغداد', degree: 'بكالوريوس', graduationDate: '2025', grade: 'جيد جداً' }],
      experience: [{
        company: 'شركة بابل للحلول الرقمية',
        position: `مساعد ${jobTitle}`,
        startDate: '2024-06',
        endDate: 'Present',
        description: 'المساهمة في تطوير الأنظمة الرقمية وتحسين كفاءة العمليات بنسبة 20%.',
      }],
      isMock: true,
    });
  }
});

// ─── 5. Presentation ───────────────────────────────────────────────────────────
app.post('/api/gemini/presentation', async (req: Request, res: Response) => {
  const { topic, slideCount } = req.body;
  if (!topic?.trim()) {
    return res.status(400).json({ error: 'الرجاء إدخال موضوع العرض التقديمي' });
  }
  const numSlides = Math.min(Math.max(Number(slideCount) || 5, 3), 12);

  const presentationSchema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      subtitle: { type: Type.STRING },
      themeColor: { type: Type.STRING },
      slides: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            layout: { type: Type.STRING },
            contentPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            metricValue: { type: Type.STRING },
            metricLabel: { type: Type.STRING },
            graphicSuggestion: { type: Type.STRING },
          },
          required: ['id', 'title', 'layout', 'contentPoints'],
        },
      },
    },
    required: ['title', 'subtitle', 'themeColor', 'slides'],
  };

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `أنشئ عرض تقديمي PowerPoint باللغة العربية حول: "${topic}". اجعله ${numSlides} شرائح.`,
      config: {
        systemInstruction: `أنت مصمم عروض تقديمية محترف. صمم العرض ككائن JSON متوافق.`,
        responseMimeType: 'application/json',
        responseSchema: presentationSchema,
        maxOutputTokens: 3000,
      },
    });
    res.json(safeParseJSON(response.text, { title: topic, slides: [] }));
  } catch (error: any) {
    console.error('[presentation]', error?.message);
    res.json({
      title: topic,
      subtitle: 'عرض تقديمي احترافي — CV BABEL AI',
      themeColor: '#D4AF37',
      slides: [
        { id: 'slide-1', title: topic, layout: 'title', contentPoints: ['الرؤية والرسالة', 'إطار العمل الاستراتيجي', 'عوامل النجاح'], graphicSuggestion: 'غلاف جذاب' },
        { id: 'slide-2', title: 'الأهداف والفرص', layout: 'split', contentPoints: ['معالجة الفجوات الإدارية', 'تطبيق الميكنة الشاملة', 'سهولة الوصول للمعلومات'], graphicSuggestion: 'لوحة مقسمة' },
        { id: 'slide-3', title: 'الإحصائيات الحيوية', layout: 'metric', contentPoints: ['كفاءة مضاعفة', 'دقة عالية', 'رضا المستخدمين'], metricValue: '94%', metricLabel: 'معدل الرضا', graphicSuggestion: 'مؤشر دائري' },
        { id: 'slide-4', title: 'خريطة الطريق', layout: 'content', contentPoints: ['المرحلة الأولى: التخطيط', 'المرحلة الثانية: التنفيذ', 'المرحلة الثالثة: الإطلاق'], graphicSuggestion: 'جدول زمني' },
      ],
      isMock: true,
    });
  }
});

// ─── 6. Iraqi Gov ──────────────────────────────────────────────────────────────
app.post('/api/gemini/iraqi_gov', async (req: Request, res: Response) => {
  const { docType, ministry, subject, details } = req.body;
  if (!docType?.trim() || !subject?.trim()) {
    return res.status(400).json({ error: 'الرجاء اختيار نوع المستند وموضوعه' });
  }

  const govSchema = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      docType: { type: Type.STRING },
      ministry: { type: Type.STRING },
      department: { type: Type.STRING },
      referenceNumber: { type: Type.STRING },
      dateGregorian: { type: Type.STRING },
      dateHijri: { type: Type.STRING },
      recipient: { type: Type.STRING },
      subject: { type: Type.STRING },
      openingGreeting: { type: Type.STRING },
      body: { type: Type.STRING },
      closingStatement: { type: Type.STRING },
      authorityName: { type: Type.STRING },
      authorityTitle: { type: Type.STRING },
      stampType: { type: Type.STRING },
      barcodeValue: { type: Type.STRING },
      copyTo: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['id', 'docType', 'ministry', 'department', 'referenceNumber', 'dateGregorian', 'recipient', 'subject', 'body', 'closingStatement', 'authorityName', 'authorityTitle', 'copyTo'],
  };

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `أنشئ وثيقة رسمية حكومية عراقية: نوع "${docType}"، وزارة "${ministry || 'التعليم العالي'}"، موضوع: "${subject}"، تفاصيل: "${details || ''}"`,
      config: {
        systemInstruction: `أنت مستشار قانوني وإداري في الأمانة العامة لمجلس الوزراء العراقي. اكتب الوثيقة بالصيغة الرسمية العراقية الفاخرة ككائن JSON.`,
        responseMimeType: 'application/json',
        responseSchema: govSchema,
        maxOutputTokens: 3000,
      },
    });
    res.json(safeParseJSON(response.text, { subject }));
  } catch (error: any) {
    console.error('[iraqi_gov]', error?.message);
    const today = new Date().toLocaleDateString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric' });
    res.json({
      id: `iraq-${Math.random().toString(36).slice(2, 9)}`,
      docType,
      ministry: ministry || 'جمهورية العراق — وزارة التعليم العالي والبحث العلمي',
      department: 'دائرة الشؤون الإدارية والمالية',
      referenceNumber: `م.خ / ٧ / ${Math.floor(1000 + Math.random() * 9000)}`,
      dateGregorian: today,
      dateHijri: '١٦ ذو الحجة ١٤٤٧ هـ',
      recipient: 'إلى / كافة الأقسام والوحدات المعنية',
      subject: `م/ ${subject}`,
      openingGreeting: 'السلام عليكم ورحمة الله وبركاته...',
      body: `بناءً على الصلاحيات المخوّلة وعملاً بمقتضيات المصلحة العامة،\n\nيُقرَّر ما يلي:\n\n${details || subject}\n\nيُرجى من الجميع الالتزام التام والتعاون في تنفيذ ما ورد أعلاه.`,
      closingStatement: 'ودمتم لخدمة العراق العظيم...',
      authorityName: 'أ. د. جبار عبد الكاظم الخفاجي',
      authorityTitle: 'المدير العام للشؤون الأكاديمية والإدارية',
      stampType: 'standard',
      barcodeValue: `IQ-GOV-${Date.now()}-BABEL`,
      copyTo: ['مكتب السيد الوزير المحترم', 'الأمانة العامة لمجلس الوزراء', 'قسم الرقابة والتدقيق', 'الملف الشخصي'],
      isMock: true,
    });
  }
});

// ─── 7. Excel ──────────────────────────────────────────────────────────────────
app.post('/api/gemini/excel', async (req: Request, res: Response) => {
  const { prompt, columnsCount } = req.body;
  if (!prompt?.trim()) {
    return res.status(400).json({ error: 'الرجاء إدخال وصف الجدول' });
  }
  const cols = Math.min(Math.max(Number(columnsCount) || 5, 2), 12);

  const excelSchema = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      title: { type: Type.STRING },
      headers: { type: Type.ARRAY, items: { type: Type.STRING } },
      rows: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          additionalProperties: {
            type: Type.OBJECT,
            properties: {
              value: { type: Type.STRING },
              formula: { type: Type.STRING },
            },
          },
        },
      },
      selectedChartType: { type: Type.STRING },
      chartXAxis: { type: Type.STRING },
      chartYAxis: { type: Type.STRING },
    },
    required: ['id', 'title', 'headers', 'rows', 'selectedChartType', 'chartXAxis', 'chartYAxis'],
  };

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `أنشئ جدول بيانات إكسل ذكي: "${prompt}". ${cols} أعمدة، 5 صفوف.`,
      config: {
        systemInstruction: `أنت خبير تحليل بيانات وإكسل. صمم كائن JSON دقيق للجدول.`,
        responseMimeType: 'application/json',
        responseSchema: excelSchema,
        maxOutputTokens: 2000,
      },
    });
    res.json(safeParseJSON(response.text, { title: prompt, headers: [], rows: [] }));
  } catch (error: any) {
    console.error('[excel]', error?.message);
    res.json({
      id: `sheet-${Math.random().toString(36).slice(2, 9)}`,
      title: prompt,
      headers: ['القسم/المنتج', 'المبيعات', 'التكاليف', 'صافي الربح', 'نسبة النمو'],
      rows: [
        { 'القسم/المنتج': { value: 'القسم الأول' }, 'المبيعات': { value: '15000000' }, 'التكاليف': { value: '5000000' }, 'صافي الربح': { value: '10000000', formula: 'B-C' }, 'نسبة النمو': { value: '25%' } },
        { 'القسم/المنتج': { value: 'القسم الثاني' }, 'المبيعات': { value: '8500000' }, 'التكاليف': { value: '2500000' }, 'صافي الربح': { value: '6000000', formula: 'B-C' }, 'نسبة النمو': { value: '42%' } },
        { 'القسم/المنتج': { value: 'القسم الثالث' }, 'المبيعات': { value: '11000000' }, 'التكاليف': { value: '4000000' }, 'صافي الربح': { value: '7000000', formula: 'B-C' }, 'نسبة النمو': { value: '15%' } },
        { 'القسم/المنتج': { value: 'القسم الرابع' }, 'المبيعات': { value: '22000000' }, 'التكاليف': { value: '8000000' }, 'صافي الربح': { value: '14000000', formula: 'B-C' }, 'نسبة النمو': { value: '60%' } },
      ],
      selectedChartType: 'bar',
      chartXAxis: 'القسم/المنتج',
      chartYAxis: 'صافي الربح',
      isMock: true,
    });
  }
});

// ─── 8. Interview ──────────────────────────────────────────────────────────────
app.post('/api/gemini/interview', async (req: Request, res: Response) => {
  const { messages, jobTitle = 'أخصائي إداري' } = req.body;
  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: 'بيانات المحادثة غير صحيحة' });
  }

  const transcript = messages.map(m =>
    `${m.role === 'candidate' ? 'المرشح' : 'المحاور'}: ${m.text}`
  ).join('\n');

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `مجريات المقابلة:\n${transcript}\n\nاكتب السؤال أو التعليق التالي للمحاور:`,
      config: {
        systemInstruction: `أنت خبير توظيف في شركة مرموقة عراقية. تُجري مقابلة لوظيفة "${jobTitle}". تتحدث بأسلوب مهذب وجدي. اطرح سؤالاً واحداً محدداً في كل مرة.`,
        temperature: 0.85,
        maxOutputTokens: 512,
      },
    });
    res.json({ text: response.text, isMock: false });
  } catch (error: any) {
    console.error('[interview]', error?.message);
    const mockReplies = [
      'أهلاً بك! السيرة الذاتية ممتازة. سولفلي، كيف تقدر تطبق مهاراتك في بيئة عمل سريعة الإيقاع؟',
      'إجابة جيدة! لو واجهت مشكلة مع زميل أو زبون، كيف تتعامل معها؟',
      'ممتاز! شنو أكبر إنجاز حققته في حياتك المهنية أو الأكاديمية؟',
      'رائع! سنتواصل معك قريباً. شكراً على وقتك وشخصيتك المتميزة.',
    ];
    const idx = messages.filter(m => m.role === 'candidate').length;
    res.json({ text: mockReplies[idx % mockReplies.length], isMock: true });
  }
});

// ─── Vite / Static ─────────────────────────────────────────────────────────────
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { maxAge: '1d' }));
    app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🏛️  CV BABEL AI Server v3.0 — http://localhost:${PORT}\n`);
  });
}

startServer();
