/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PanelId =
  | 'dashboard'
  | 'education'
  | 'resume'
  | 'presentation'
  | 'excel'
  | 'business'
  | 'ai'
  | 'iraqi_gov'
  | 'design'
  | 'files'
  | 'tasks'
  | 'settings'
  | 'creator'; // "أنشئ أي شيء"

// User Info
export interface UserProfile {
  name: string;
  email: string;
  isPremium: boolean;
  avatarUrl?: string;
}

// 1. Education Interface
export interface ResearchProject {
  id: string;
  title: string;
  category: string; // 'scientific' | 'technical' | 'market' | 'academic'
  abstract: string;
  introduction: string;
  methodology: string;
  results: string;
  discussion: string;
  conclusion: string;
  recommendations: string;
  references: string[];
}

export interface BookSummary {
  title: string;
  author: string;
  overallSummary: string;
  chapters: {
    chapterNumber: string;
    chapterTitle: string;
    keyPoints: string[];
    detailedSummary: string;
  }[];
}

export interface AcademicSurvey {
  title: string;
  targetAudience: string;
  questions: {
    id: string;
    text: string;
    type: 'multiple_choice' | 'text' | 'rating';
    options?: string[];
  }[];
}

// 2. CV & Job Application
export interface CVData {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  summary: string;
  education: {
    school: string;
    degree: string;
    graduationDate: string;
    grade?: string;
  }[];
  experience: {
    company: string;
    position: string;
    startDate: string;
    endDate: string; // or 'Present'
    description: string;
  }[];
  skills: string[];
  languages: string[];
  templateColor: string; // Hex or tailwind class
}

export interface InterviewMessage {
  id: string;
  role: 'interviewer' | 'candidate';
  text: string;
  timestamp: string;
}

// 3. Presentation
export interface Slide {
  id: string;
  title: string;
  layout: 'title' | 'content' | 'split' | 'metric';
  contentPoints: string[];
  metricValue?: string;
  metricLabel?: string;
  graphicSuggestion?: string;
}

export interface PresentationDeck {
  title: string;
  subtitle: string;
  slides: Slide[];
  themeColor: string;
}

// 4. Excel Smart Sheets
export interface ExcelCell {
  value: string | number;
  formula?: string;
}

export interface ExcelSheet {
  id: string;
  title: string;
  headers: string[];
  rows: Record<string, ExcelCell>[]; // Array of row objects, keyed by header
  selectedChartType: 'bar' | 'line' | 'pie' | 'area';
  chartXAxis: string;
  chartYAxis: string;
}

// 5. Business
export interface BusinessInvoice {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  issuerName: string;
  issuerAddress: string;
  clientName: string;
  clientAddress: string;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  taxRate: number;
  discount: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
  notes?: string;
}

export interface BusinessContract {
  title: string;
  parties: {
    firstParty: string;
    secondParty: string;
  };
  clauses: string[];
  governingLaw: string;
  effectiveDate: string;
}

// 6. Iraqi Gov Letters
export interface IraqiGovDocument {
  id: string;
  docType: 'official_letter' | 'admin_order' | 'job_application' | 'direct_letter' | 'thanks_letter' | 'official_appeal';
  ministry: string;
  department: string;
  referenceNumber: string;
  dateGregorian: string;
  dateHijri: string;
  recipient: string;
  subject: string;
  openingGreeting: string; // e.g. "م/ كتاب شكر وتقدير" or "إلى/ ..."
  body: string;
  closingStatement: string; // e.g. "مع التقدير..." or "ودمتم لخدمة العراق العظيم..."
  authorityName: string;
  authorityTitle: string;
  stampType: 'standard' | 'minister' | 'urgent' | 'security';
  barcodeValue: string;
  copyTo: string[];
}

// 7. Tasks
export interface TaskItem {
  id: string;
  title: string;
  project: string;
  progress: number;
  date: string;
  priority: 'low' | 'medium' | 'high';
  column: 'todo' | 'in_progress' | 'done';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

