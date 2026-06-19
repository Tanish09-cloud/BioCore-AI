export interface FormData {
  age: string;
  gender: string;
  weight: string;
  height: string;
  bloodPressure: string;
  heartRate: string;
  bloodSugar: string;
  smoking: string;
  alcohol: string;
  exercise: string;
  sleepHours: string;
  stressLevel: string;
  dietQuality: string;
  familyHistory: string;
  medicalHistory: string;
  medications: string;
  symptoms: string;
}

export interface DiseaseRisk {
  name: string;
  likelihood: "Low" | "Moderate" | "High";
  reason: string;
}

export interface PredictionResult {
  overallRiskLevel: "Low" | "Moderate" | "High" | "Critical";
  summary: string;
  potentialDiseases: DiseaseRisk[];
  recommendations: string[];
}
