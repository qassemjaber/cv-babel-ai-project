# 🏛️ CV BABEL AI — v3.0

> **منصة ميكنة المعاملات العراقية والأعمال بالذكاء الاصطناعي**

منصة ويب متكاملة مبنية بـ React + TypeScript + Express، مدعومة بـ Google Gemini AI، مصممة خصيصاً للسوق العراقي والعربي.

---

## ✨ المزايا الرئيسية

| القسم | الوظيفة |
|-------|---------|
| 🏛️ **المعاملات العراقية** | صياغة الكتب والأوامر الإدارية الرسمية |
| 💼 **السيرة الذاتية** | بناء CV بمعايير ATS + مقابلات تفاعلية |
| 📊 **إكسل وجداول ذكية** | توليد جداول حسابية ومخططات بيانية |
| 📽️ **عروض PowerPoint** | تصميم شرائح احترافية للمشاريع |
| 🎓 **البحوث الأكاديمية** | تخطيط بحوث التخرج وتلخيص الكتب |
| 🧾 **الأعمال والعقود** | فواتير ضريبية وعقود شراكة |
| 🤖 **أدوات AI** | إعادة صياغة، ترجمة، تحسين نصوص |
| 🎨 **التصميم والهوية** | بطاقات أعمال وشهادات تقدير |
| 📂 **الملفات والمستندات** | دمج PDF وتوقيع إلكتروني |
| 📅 **المهام والأجندة** | لوحة Kanban لإدارة المشاريع |

---

## 🚀 التشغيل المحلي

### المتطلبات
- Node.js 20+
- مفتاح Gemini API (من [Google AI Studio](https://aistudio.google.com))

### الخطوات

```bash
# 1. استنساخ المشروع
git clone https://github.com/qassemjaber/cv-babel-ai-project.git
cd cv-babel-ai-project

# 2. تثبيت الحزم
npm install

# 3. إعداد المتغيرات البيئية
cp .env.example .env
# عدّل .env وأضف مفتاح Gemini API

# 4. تشغيل بيئة التطوير
npm run dev
```

افتح المتصفح على: **http://localhost:3000**

---

## ⚙️ المتغيرات البيئية

```env
# مطلوب — مفتاح Gemini AI من Google AI Studio
GEMINI_API_KEY=your_api_key_here

# اختياري — رابط التطبيق المنشور
APP_URL=https://your-app.run.app

# اختياري — المنفذ (افتراضي: 3000)
PORT=3000
```

---

## 🏗️ البنية التقنية

```
cv-babel-ai/
├── server.ts              # Express + Gemini API backend
├── src/
│   ├── App.tsx            # Shell الرئيسي + Navigation
│   ├── types.ts           # TypeScript interfaces
│   ├── index.css          # Global styles
│   └── components/
│       ├── DashboardPanel.tsx
│       ├── CVPanel.tsx
│       ├── IraqiGovPanel.tsx
│       ├── ExcelPanel.tsx
│       ├── PresentationPanel.tsx
│       ├── EducationPanel.tsx
│       ├── BusinessPanel.tsx
│       ├── AIPanel.tsx
│       ├── DesignPanel.tsx
│       ├── FilesPanel.tsx
│       ├── TasksPanel.tsx
│       ├── CreatorPanel.tsx
│       ├── AIChatPanel.tsx
│       └── SettingsPanel.tsx
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔑 API Endpoints

| Endpoint | Method | الوظيفة |
|----------|--------|---------|
| `/api/health` | GET | فحص الحالة وصحة المفتاح |
| `/api/gemini/chat` | POST | دردشة بابل الذكية |
| `/api/gemini/creator` | POST | إنشاء محتوى عام |
| `/api/gemini/research` | POST | توليد بحث أكاديمي |
| `/api/gemini/cv` | POST | بناء سيرة ذاتية |
| `/api/gemini/presentation` | POST | تصميم عرض تقديمي |
| `/api/gemini/iraqi_gov` | POST | وثيقة حكومية عراقية |
| `/api/gemini/excel` | POST | جدول إكسل ذكي |
| `/api/gemini/interview` | POST | محاكاة مقابلة عمل |

> **Rate Limiting:** 30 طلب/دقيقة لكل عنوان IP

---

## 🛡️ الأمان والخصوصية

- جميع الملفات والمستندات تُعالج محلياً ولا تُحفظ على خوادم خارجية
- مفتاح API لا يُكشف للمتصفح — يُستدعى فقط من الـ backend
- Rate limiting لمنع إساءة الاستخدام

---

## 📦 البناء للإنتاج

```bash
npm run build
npm start
```

---

## 📄 الترخيص

Apache-2.0 — جميع الحقوق محفوظة © 2026 CV BABEL AI
