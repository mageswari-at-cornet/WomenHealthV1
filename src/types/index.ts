export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'Female' | 'Other';
  weight: number;
  height: number;
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widowed' | 'Other';
  photoUrl?: string;
  lastVisit: string;
  pregnancies: number;
  miscarriages: { has: boolean; count: number };
  periodCycleLength: number;
  periodDuration: number;
  lastMenstrualPeriod: string;
  flowIntensity: 'Mild' | 'Moderate' | 'Heavy';
  tryingToConceive: boolean;
  pcosPhenotype?: PCOSPhenotype;
  endometriosisAssessment?: EndometriosisAssessment;
}

export interface PCOSPhenotype {
  phenotypeA: { percentage: number; confidence: number };
  phenotypeB: { percentage: number; confidence: number };
  phenotypeC: { percentage: number; confidence: number };
  phenotypeD: { percentage: number; confidence: number };
  classification: 'A' | 'B' | 'C' | 'D' | 'Unclassified';
  lastUpdated: string;
}

export interface EndometriosisAssessment {
  suspicionPercentage: number;
  stage: 'Minimal' | 'Mild' | 'Moderate' | 'Severe' | 'Unknown';
  riskFactors: RiskFactor[];
  symptoms: string[];
  recommendations: string[];
}

export interface RiskFactor {
  name: string;
  present: boolean;
  weight: number;
}

export interface LabResult {
  id: string;
  testDate: string;
  category: 'hormonal' | 'thyroid' | 'imaging';
  testName: string;
  value: number;
  unit: string;
  referenceRange: { min: number; max: number };
  status: 'normal' | 'high' | 'low' | 'critical';
  labName?: string;
  technicianId?: string;
  fileUrl?: string;
}

export interface Symptom {
  id: string;
  name: string;
  category: 'pcos' | 'endometriosis' | 'general';
  severity: number;
  frequency: 'Never' | 'Rarely' | 'Sometimes' | 'Often' | 'Always';
  dateRecorded: string;
  notes?: string;
  photos?: string[];
}

export interface PCOSSymptomData {
  irregularPeriods: { present: boolean; frequency?: string };
  painfulPeriods: { present: boolean; painScale: number };
  weightChanges: { type: 'Gaining' | 'Losing' | 'Stable'; amount?: number };
  anxietyLevel: number;
  stressLevel: number;
  moodSwings: 'Never' | 'Rarely' | 'Sometimes' | 'Often' | 'Always';
  acneSeverity: 'None' | 'Mild' | 'Moderate' | 'Severe';
  facialHairGrowth: 'None' | 'Mild' | 'Moderate' | 'Severe';
  hairThinning: 'None' | 'Mild' | 'Moderate' | 'Severe';
  pigmentation: 'None' | 'Mild' | 'Moderate' | 'Severe';
}

export interface EndometriosisSymptomData {
  heavyPeriodPain: number;
  heavyBleeding: { present: boolean; description?: string };
  painDuringIntercourse: number;
  bloating: { frequency: string; severity: number };
  chronicPelvicPain: { severity: number; duration: string };
}