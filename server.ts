import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini prediction
  app.post("/api/predict", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      
      const {
        age, gender, weight, height,
        bloodPressure, heartRate, bloodSugar,
        smoking, alcohol, exercise,
        sleepHours, stressLevel, dietQuality,
        familyHistory, medicalHistory, medications,
        symptoms
      } = req.body;

      const prompt = `Analyze the following patient data and provide a detailed health risk assessment and disease prediction.

Patient Profile:
- Age: ${age}
- Gender: ${gender}
- Weight: ${weight} kg
- Height: ${height} cm
- BMI: ${weight && height ? (weight / Math.pow(height / 100, 2)).toFixed(2) : "Unknown"}

Clinical Metrics:
- Blood Pressure: ${bloodPressure || "Not provided"}
- Resting Heart Rate: ${heartRate ? heartRate + " bpm" : "Not provided"}
- Fasting Blood Sugar: ${bloodSugar ? bloodSugar + " mg/dL" : "Not provided"}

Lifestyle Habits:
- Smoking: ${smoking}
- Alcohol Consumption: ${alcohol}
- Exercise Frequency: ${exercise}
- Sleep: ${sleepHours ? sleepHours + " hours/night" : "Not provided"}
- Stress Level: ${stressLevel || "Not provided"}
- Diet Quality: ${dietQuality || "Not provided"}

Medical History:
- Pre-existing Conditions: ${medicalHistory || "None reported"}
- Family History: ${familyHistory || "None reported"}

Current Medications:
${medications || "None"}

Current Symptoms:
${symptoms || "None reported"}

Based on this information, provide a risk assessment including potential likelihood of diseases, risk factors, and actionable recommendations. Provide it in JSON format conforming to the requested schema.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallRiskLevel: {
                type: Type.STRING,
                description: "Overall health risk level (Low, Moderate, High, Critical)",
              },
              summary: {
                type: Type.STRING,
                description: "A brief 2-3 sentence summary of the patient's health status",
              },
              potentialDiseases: {
                type: Type.ARRAY,
                description: "List of diseases the patient is at risk for",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    likelihood: { type: Type.STRING, description: "Low, Moderate, High" },
                    reason: { type: Type.STRING, description: "Why this risk exists" }
                  },
                  required: ["name", "likelihood", "reason"]
                }
              },
              recommendations: {
                type: Type.ARRAY,
                description: "List of actionable lifestyle/medical recommendations",
                items: { type: Type.STRING }
              }
            },
            required: ["overallRiskLevel", "summary", "potentialDiseases", "recommendations"]
          }
        }
      });

      if (!response.text) {
         return res.status(500).json({ error: "Failed to generate prediction" });
      }

      res.json(JSON.parse(response.text));

    } catch (error: any) {
      console.error("Prediction error:", error);
      res.status(500).json({ error: error.message || "An error occurred" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
