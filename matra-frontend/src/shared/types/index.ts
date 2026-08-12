export type LanguageCode = 'en' | 'hi' | 'kn';

export interface CareTask {
  id: string;
  title: string;
  time: string;
  category: 'SUPPLEMENT' | 'NUTRITION' | 'WELLNESS' | 'CHECKUP';
  completed: boolean;
}

export interface SymptomLog {
  id: string;
  userId: string;
  inputMode: 'VOICE' | 'TEXT';
  transcription: string;
  language: LanguageCode;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH';
  flaggedSymptoms?: string[];
  timestamp: string;
}

export interface ScanResult {
  id: string;
  userId: string;
  scanType: string;
  confidence: number;
  aiFindings: {
    pallorScore: string;
    estimatedHbRange: string;
    recommendation: string;
  };
  reviewedByAsha: boolean;
  timestamp: string;
}

export interface AshaCase {
  id: string;
  patientName: string;
  gestationalWeek: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  lastScanDate: string;
  symptomFlag: string;
  status: 'NEEDS_REVIEW' | 'URGENT_VISIT' | 'ROUTINE';
}

export type TranslationDictionary = Record<string, string>;
