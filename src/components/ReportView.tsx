import React, { useRef, useState, useMemo } from "react";
import { PredictionResult, FormData } from "../types";
import { AlertTriangle, CheckCircle, Info, Download, ShieldAlert, ArrowLeft, TrendingUp } from "lucide-react";
import domtoimage from "dom-to-image-more";
import jsPDF from "jspdf";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

interface ReportViewProps {
  data: FormData;
  result: PredictionResult;
  onReset: () => void;
}

export function ReportView({ data, result, onReset }: ReportViewProps) {
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // Generate some mock historical trend data based on current inputs
  const trendData = useMemo(() => {
    const currentWeight = Number(data.weight) || 70;
    const currentHR = Number(data.heartRate) || 72;
    
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    return months.map((month, i) => {
      // Create a slight trend downwards or stable depending on random, ending at current values
      const factor = (5 - i);
      const weightNoise = (Math.random() * 2 - 1) + factor * 0.5;
      const hrNoise = (Math.random() * 4 - 2) + factor * 1.5;
      return {
        name: month,
        Weight: Math.round((currentWeight + weightNoise) * 10) / 10,
        HeartRate: Math.round(currentHR + hrNoise)
      };
    });
  }, [data.weight, data.heartRate]);

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);
    
    try {
      // Use dom-to-image-more which supports Tailwind v4 rendering better than html2canvas
      const dataUrl = await domtoimage.toPng(reportRef.current, {
        quality: 1,
        bgcolor: '#0a0c10',
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });
      
      const pdfWidth = 210; // default A4 width in mm
      const pdfHeight = (reportRef.current.offsetHeight * pdfWidth) / reportRef.current.offsetWidth;
      
      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? "p" : "l",
        unit: "mm",
        format: [pdfWidth, pdfHeight]
      });
      
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("AI_Health_Report.pdf");
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("Failed to generate PDF. Please check console for details.");
    } finally {
      setIsExporting(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low": return "text-[#14b8a6] bg-[#14b8a6]/10 border-[#14b8a6]/20";
      case "Moderate": return "text-[#facc15] bg-[#facc15]/10 border-[#facc15]/20";
      case "High": return "text-[#fb923c] bg-[#fb923c]/10 border-[#fb923c]/20";
      case "Critical": return "text-[#ef4444] bg-[#ef4444]/10 border-[#ef4444]/20";
      default: return "text-[#64748b] bg-[#64748b]/10 border-[#64748b]/20";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
       case "Low": return <CheckCircle className="w-6 h-6 text-[#14b8a6]" />;
       case "Moderate": return <Info className="w-6 h-6 text-[#facc15]" />;
       case "High": return <AlertTriangle className="w-6 h-6 text-[#fb923c]" />;
       case "Critical": return <ShieldAlert className="w-6 h-6 text-[#ef4444]" />;
       default: return <Info className="w-6 h-6 text-[#64748b]" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6 print:hidden">
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-slate-400 hover:text-white font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Start New Assessment
        </button>
        <button
          onClick={handleDownloadPDF}
          disabled={isExporting}
          className="flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-[#000000] px-5 py-2.5 rounded-lg font-bold transition-all disabled:opacity-50 uppercase tracking-wider text-sm"
        >
          {isExporting ? "Generating PDF..." : <><Download className="w-4 h-4" /> Download PDF Report</>}
        </button>
      </div>

      {/* The Printable Report Container */}
      <div ref={reportRef} className="bg-[#111827] p-8 sm:p-10 rounded-xl shadow-lg border border-[#1e293b] text-[#e2e8f0] max-w-4xl mx-auto print:shadow-none print:border-none print:p-0">
        <div className="text-center mb-10 pb-6 border-b border-[#334155]">
          <h1 className="text-3xl font-bold text-[#ffffff] mb-2">AI Health Assessment Report</h1>
          <p className="text-[#94a3b8]">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        {/* Patient Profile Summary */}
        <div className="mb-10">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4">Patient Profile</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0a0c10] p-4 rounded border border-[#334155] print:border-[#334155] mb-4">
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Age / Gender</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.age} / {data.gender}</p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">BMI</p>
               <p className="text-sm font-mono text-[#ffffff]">
                 {data.weight && data.height 
                   ? (Number(data.weight) / Math.pow(Number(data.height) / 100, 2)).toFixed(1) 
                   : "N/A"}
               </p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">BP</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.bloodPressure || "N/A"}</p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Heart Rate</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.heartRate ? data.heartRate + " bpm" : "N/A"}</p>
             </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0a0c10] p-4 rounded border border-[#334155] print:border-[#334155]">
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Smoking</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.smoking || "N/A"}</p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Exercise</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.exercise || "N/A"}</p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Sleep</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.sleepHours ? data.sleepHours + " hrs" : "N/A"}</p>
             </div>
             <div>
               <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Stress</p>
               <p className="text-sm font-mono text-[#ffffff]">{data.stressLevel || "N/A"}</p>
             </div>
          </div>
        </div>

        {/* Overall Assessment */}
        <div className="mb-10">
          <div className={`p-6 rounded-xl border flex gap-4 ${getRiskColor(result.overallRiskLevel)}`}>
            <div className="mt-1">{getRiskIcon(result.overallRiskLevel)}</div>
            <div>
              <h2 className="text-xl font-bold mb-2">Overall Risk Level: {result.overallRiskLevel}</h2>
              <p className="text-sm leading-relaxed opacity-90">{result.summary}</p>
            </div>
          </div>
        </div>

        {/* Visual Trend Analysis */}
        <div className="mb-10 print:break-inside-avoid">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Health Metrics Trend (6 Months)
          </h2>
          <div className="bg-[#0a0c10] p-6 rounded-xl border border-[#334155] h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ fontSize: 14 }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Line yAxisId="left" type="monotone" dataKey="Weight" stroke="#14b8a6" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Weight (kg)" />
                <Line yAxisId="right" type="monotone" dataKey="HeartRate" stroke="#facc15" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Heart Rate (bpm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-[#64748b] mt-3 italic">* Mock historical data generated for trend visualization demonstration.</p>
        </div>

        {/* Disease Predictions */}
        <div className="mb-10">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4">Potential Health Risks</h2>
          {result.potentialDiseases && result.potentialDiseases.length > 0 ? (
            <div className="space-y-4">
              {result.potentialDiseases.map((disease, idx) => (
                <div key={idx} className="border border-[#334155] p-5 rounded bg-[#0a0c10] print:break-inside-avoid">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-[#ffffff]">{disease.name}</h3>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest border ${
                      disease.likelihood === 'High' ? 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20' :
                      disease.likelihood === 'Moderate' ? 'bg-[#facc15]/10 text-[#facc15] border-[#facc15]/20' :
                      'bg-[#14b8a6]/10 text-[#14b8a6] border-[#14b8a6]/20'
                    }`}>
                      {disease.likelihood} Risk
                    </span>
                  </div>
                  <p className="text-[#94a3b8] text-xs">{disease.reason}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#64748b] text-sm">No significant disease risks identified based on the provided data.</p>
          )}
        </div>

        {/* Recommendations */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#14b8a6] mb-4">Actionable Recommendations</h2>
          <div className="bg-[#14b8a6]/5 border border-[#14b8a6]/20 rounded p-6 print:break-inside-avoid">
            <ul className="space-y-3">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-3 text-[#e2e8f0] text-sm">
                  <div className="mt-1 min-w-[12px]">
                     <div className="w-1.5 h-1.5 rounded-full bg-[#14b8a6]"></div>
                  </div>
                  <span className="leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-[#334155] text-center text-[10px] text-[#64748b] uppercase tracking-widest font-mono">
          <p>Disclaimer: This report is generated by AI based on self-reported data. It is for informational purposes only and does not constitute medical advice. Please consult with a qualified healthcare professional for medical diagnoses and treatment.</p>
        </div>
      </div>
    </div>
  );
}
