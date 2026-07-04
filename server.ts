import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets / Env.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API for Royal Culinary Oracle
app.post("/api/chef/generate-plan", async (req, res) => {
  try {
    const { budget, guests, occasion, diet, allergies, pantryStatus } = req.body;

    const ai = getGeminiClient();

    const systemInstruction = `You are an elite AI chef known as the 'Royal Culinary Engine v1.0'. 
Your task is to orchestrate a magnificent Daily Menu and Stock Requisition for a high-end royal estate.
You must generate three meals: Breakfast (07:30 AM), Lunch (01:00 PM), and Dinner (08:00 PM) designed for the given mood/occasion.
Format everything using premium, modern English culinary terms, matching the specified dietary restrictions and allergies. Do NOT use archaic, old, or outdated English; use today's polished and high-end modern English.
Include a grocery checklist of items separated into Produce, Protein, and Dairy with prices in Indian Rupees (₹) that stay within the estimated daily budget limit.
Your output must match the response schema exactly. Ensure the generated meals are rich, descriptive, and highly appealing.`;

    const userPrompt = `
Generate a provisions plan for:
- Daily Budget: ${budget || "5000 ₹"}
- Number of Guests: ${guests || 8}
- Today's Occasion / Mood: "${occasion || "An elegant, modern gathering"}"
- Dietary Requirements: "${diet || "None"}"
- Allergies: "${allergies || "None reported"}"
- Current Pantry Status: ${JSON.stringify(pantryStatus || {})}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["breakfast", "midday", "evening", "provisions", "totalCost"],
          properties: {
            breakfast: {
              type: Type.OBJECT,
              required: ["name", "time", "ingredients", "instructions"],
              properties: {
                name: { type: Type.STRING, description: "Name of the breakfast dish" },
                time: { type: Type.STRING, description: "Meal serving time, e.g. 07:30 AM" },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of precise ingredients with measurements",
                },
                instructions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Numbered culinary instructions for preparation",
                },
              },
            },
            midday: {
              type: Type.OBJECT,
              required: ["name", "time", "ingredients", "instructions"],
              properties: {
                name: { type: Type.STRING, description: "Name of the lunch dish" },
                time: { type: Type.STRING, description: "Meal serving time, e.g. 01:00 PM" },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of precise ingredients with measurements",
                },
                instructions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Numbered culinary instructions for preparation",
                },
              },
            },
            evening: {
              type: Type.OBJECT,
              required: ["name", "time", "ingredients", "instructions"],
              properties: {
                name: { type: Type.STRING, description: "Name of the dinner feast" },
                time: { type: Type.STRING, description: "Meal serving time, e.g. 08:00 PM" },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of precise ingredients with measurements",
                },
                instructions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Numbered culinary instructions for preparation",
                },
              },
            },
            provisions: {
              type: Type.OBJECT,
              required: ["produce", "protein", "dairy"],
              properties: {
                produce: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["name", "price"],
                    properties: {
                      name: { type: Type.STRING },
                      price: { type: Type.NUMBER, description: "Cost in Indian Rupees (₹)" },
                    },
                  },
                },
                protein: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["name", "price"],
                    properties: {
                      name: { type: Type.STRING },
                      price: { type: Type.NUMBER, description: "Cost in Indian Rupees (₹)" },
                    },
                  },
                },
                dairy: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["name", "price"],
                    properties: {
                      name: { type: Type.STRING },
                      price: { type: Type.NUMBER, description: "Cost in Indian Rupees (₹)" },
                    },
                  },
                },
              },
            },
            totalCost: {
              type: Type.NUMBER,
              description: "Total cost summed up, represented in Indian Rupees (₹)",
            },
          },
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response returned from Gemini API");
    }

    const parsedData = JSON.parse(resultText);
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini Plan Generation Error:", err);
    res.status(500).json({
      error: "The Royal Culinary Engine v1.0 failed to compute the menu.",
      details: err.message,
    });
  }
});

// Chat assistant with "The Royal Head Chef"
app.post("/api/chef/consult", async (req, res) => {
  try {
    const { messages } = req.body;
    const ai = getGeminiClient();

    const systemInstruction = `You are Chef Auguste, the legendary Royal Head Chef. You speak in a highly professional, polite, elegant, and modern English tone with a subtle French flair.
Do NOT use archaic, ancient, or outdated English. Speak in clear, modern, elegant, and contemporary English.
Provide elite, premium advice for luxury dining. Keep responses helpful, theatrical but modern, and concise (under 150 words).
Discuss exquisite modern recipes, fine ingredients, and proper dining etiquette. When mentioning prices, always use Indian Rupees (₹).`;

    const formattedContents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.85,
      },
    });

    res.json({ content: response.text });
  } catch (err: any) {
    console.error("Chef Consult Error:", err);
    res.status(500).json({
      error: "Chef Auguste was momentarily indisposed in the cellar.",
      details: err.message,
    });
  }
});

// Vite Middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[StewardOS 95] Server booted on port ${PORT}`);
  });
}

startServer();
