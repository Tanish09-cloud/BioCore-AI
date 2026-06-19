import React from "react";
import { FormData } from "../types";
import { Activity, User, HeartPulse, Stethoscope } from "lucide-react";

interface HealthFormProps {
  data: FormData;
  onChange: (field: keyof FormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export function HealthForm({ data, onChange, onSubmit, isLoading }: HealthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-8 bg-[#111827] p-8 rounded-xl shadow-sm border border-[#1e293b]">
      
      {/* Basic Metrics */}
      <div>
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4 flex items-center gap-2">
          <User className="w-5 h-5" /> Basic Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Age</span>
            <input
              required
              type="number"
              min="1"
              max="120"
              value={data.age}
              onChange={(e) => onChange("age", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 35"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Gender</span>
            <select
              required
              value={data.gender}
              onChange={(e) => onChange("gender", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Weight (kg)</span>
            <input
              required
              type="number"
              step="0.1"
              min="1"
              value={data.weight}
              onChange={(e) => onChange("weight", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 70"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Height (cm)</span>
            <input
              required
              type="number"
              min="1"
              value={data.height}
              onChange={(e) => onChange("height", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 175"
            />
          </label>
        </div>
      </div>

      {/* Lifestyle Habits */}
      <div>
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" /> Lifestyle Habits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Smoking</span>
            <select
              required
              value={data.smoking}
              onChange={(e) => onChange("smoking", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select...</option>
              <option value="Never">Never</option>
              <option value="Former">Former</option>
              <option value="Current (Light)">Current (Light)</option>
              <option value="Current (Heavy)">Current (Heavy)</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Alcohol Consumption</span>
            <select
              required
              value={data.alcohol}
              onChange={(e) => onChange("alcohol", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select...</option>
              <option value="Never">Never</option>
              <option value="Occasional">Occasional</option>
              <option value="Moderate">Moderate</option>
              <option value="Heavy">Heavy</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Exercise Frequency</span>
            <select
              required
              value={data.exercise}
              onChange={(e) => onChange("exercise", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select...</option>
              <option value="None">None</option>
              <option value="1-2 times/week">1-2 times/week</option>
              <option value="3-4 times/week">3-4 times/week</option>
              <option value="5+ times/week">5+ times/week</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Sleep (Hours/Night)</span>
            <input
              type="number"
              step="0.5"
              min="0"
              max="24"
              value={data.sleepHours}
              onChange={(e) => onChange("sleepHours", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 7.5"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Stress Level</span>
            <select
              value={data.stressLevel}
              onChange={(e) => onChange("stressLevel", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select...</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
              <option value="Severe">Severe</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Diet Quality</span>
            <select
              value={data.dietQuality}
              onChange={(e) => onChange("dietQuality", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
            >
              <option value="">Select...</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </label>
        </div>
      </div>

      {/* Clinical Metrics */}
      <div>
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4 flex items-center gap-2">
          <HeartPulse className="w-5 h-5" /> Clinical Metrics (Optional)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Blood Pressure</span>
            <input
              type="text"
              value={data.bloodPressure}
              onChange={(e) => onChange("bloodPressure", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 120/80"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Resting Heart Rate</span>
            <input
              type="number"
              value={data.heartRate}
              onChange={(e) => onChange("heartRate", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 72 bpm"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Fasting Blood Sugar</span>
            <input
              type="number"
              value={data.bloodSugar}
              onChange={(e) => onChange("bloodSugar", e.target.value)}
              className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 font-mono"
              placeholder="e.g. 95 md/dL"
            />
          </label>
        </div>
      </div>

      {/* Medical History */}
      <div>
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4 flex items-center gap-2">
          <Stethoscope className="w-5 h-5" /> Medical Context
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Pre-existing Conditions</span>
              <textarea
                value={data.medicalHistory}
                onChange={(e) => onChange("medicalHistory", e.target.value)}
                className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 min-h-[100px] font-mono"
                placeholder="e.g., Hypertension, Asthma..."
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Family Medical History</span>
              <textarea
                value={data.familyHistory}
                onChange={(e) => onChange("familyHistory", e.target.value)}
                className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 min-h-[100px] font-mono"
                placeholder="e.g., Mother had Type 2 Diabetes..."
              />
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Current Medications</span>
              <textarea
                value={data.medications}
                onChange={(e) => onChange("medications", e.target.value)}
                className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 min-h-[100px] font-mono"
                placeholder="e.g., Lisinopril 10mg daily..."
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Current Symptoms</span>
              <textarea
                value={data.symptoms}
                onChange={(e) => onChange("symptoms", e.target.value)}
                className="mt-1 block w-full rounded border-[#334155] shadow-sm focus:border-teal-400 focus:ring-teal-400 bg-[#0a0c10] text-[#e2e8f0] border p-2.5 min-h-[100px] font-mono"
                placeholder="e.g., frequent headaches, fatigue..."
              />
            </label>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-black font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
      >
        {isLoading ? (
          <span className="animate-pulse flex items-center gap-2">
            <HeartPulse className="w-5 h-5 animate-spin" /> Analyzing Health Data...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <HeartPulse className="w-5 h-5" /> Generate Health Assessment
          </span>
        )}
      </button>
    </form>
  );
}
