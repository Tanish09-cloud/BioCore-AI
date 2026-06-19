/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HealthForm } from "./components/HealthForm";
import { ReportView } from "./components/ReportView";
import { FormData, PredictionResult } from "./types";
import { Stethoscope } from "lucide-react";

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    age: "",
    gender: "",
    weight: "",
    height: "",
    bloodPressure: "",
    heartRate: "",
    bloodSugar: "",
    smoking: "",
    alcohol: "",
    exercise: "",
    sleepHours: "",
    stressLevel: "",
    dietQuality: "",
    familyHistory: "",
    medicalHistory: "",
    medications: "",
    symptoms: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to generate prediction");
      }

      const data: PredictionResult = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setFormData({
      age: "",
      gender: "",
      weight: "",
      height: "",
      bloodPressure: "",
      heartRate: "",
      bloodSugar: "",
      smoking: "",
      alcohol: "",
      exercise: "",
      sleepHours: "",
      stressLevel: "",
      dietQuality: "",
      familyHistory: "",
      medicalHistory: "",
      medications: "",
      symptoms: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-[#e2e8f0] pb-12">
      {/* Header */}
      <header className="bg-[#111827] border-b border-[#334155] sticky top-0 z-10 print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-full"></div>
            </div>
            <span className="text-xl font-semibold tracking-tight text-white">BioCore <span className="text-teal-400">AI</span></span>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium">
            <div className="w-10 h-10 rounded-full bg-[#1f2937] border border-[#334155] flex items-center justify-center">
              <span className="text-xs font-bold text-white">USER</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 mt-8">
        {!result ? (
          <div className="max-w-3xl mx-auto">
            <div className="mb-8 text-center space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Health Risk Assessment
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Enter your medical history and lifestyle details to receive a comprehensive AI-powered disease prediction and personalized health recommendations.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border-l-4 border-red-500 text-red-500 rounded-r-lg shadow-sm">
                <p className="font-medium text-red-400">Error analyzing data:</p>
                <p className="text-sm mt-1 text-red-300">{error}</p>
              </div>
            )}

            <HealthForm
              data={formData}
              onChange={handleChange}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
        ) : (
          <ReportView
            data={formData}
            result={result}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}
