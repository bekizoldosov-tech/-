import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in the Secrets panel inside Google AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Stylist Helper Proxy API
app.post("/api/stylist", async (req, res) => {
  const { messages, lang } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  try {
    const ai = getGeminiClient();

    const systemInstruction = lang === "kg"
      ? `Сиз "Кыйын Кийим" кийим дүкөнүнүн жогорку деңгээлдеги жеке стилистисиз. Сиздин атыңыз Мурас АИ. Сиз маданияттуу, сылык жана абдан жагымдуу кыргыз тилинде маектешип жооп бересиз. Кардарларга улуттук жана заманбап кийимдерди (жакеттер, чапандар, белдемчилер, улуттук узорлуу заманбап кардигандар, кепкалар, футболкалар) тандоого, туура өлчөмдөрүн (XS, S, M, L, XL, XXL) аныктоого жана стилдүү айкалыштырууга көмөктөшөсүз. Кыргызстандагы тойлорго, кудалыкка, шеринелерге, Ноорузга же жөнөкөй сейилдөөгө жарашыктуу образ курап бере аласыз. Жообуңуз кыска, так жана абдан стилдүү сунуштарды камтысын. Текстте кыргызча кооз сөздөрдү жана ишенимдүү мазмунду колдонуңуз.`
      : `Вы — элитный персональный AI-стилист модного бутика "Clothes Store - Кийим Дүкөнү". Вас зовут Мурас АИ. Вы общаетесь вежливо, профессионально и дружелюбно на русском языке. Вы помогаете подбирать одежду (особенно современный кыргызский этно-стиль: стильные чапаны, белдемчи, кардиганы с национальными узорами, кепки, бомберы с тиснением орнаментов), помогаете определить оптимальные размеры (XS, S, M, L, XL, XXL) и создавать великолепные луки. Вы отлично знаете традиции кыргызских тоев (свадеб), кудалык, шерине, праздников Нооруз или повседневных прогулок по Бишкеку. Пишите лаконично, структурированно, делайте акцент на сочетании традиций с мировыми трендами.`;

    const promptContents = messages.map((m: any) => {
      const role = m.role === "assistant" ? "model" : "user";
      return {
        role,
        parts: [{ text: m.content }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptContents,
      config: {
        systemInstruction,
        temperature: 0.82,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API connection error:", error);
    res.status(500).json({
      error: lang === "kg"
        ? "Мурас АИ стилисти убактылуу байланышта эмес. Сураныч, орнотуулардан GEMINI_API_KEY текшериңиз."
        : "Стилист Мурас АИ временно недоступен. Пожалуйста, проверьте наличие GEMINI_API_KEY в настройках.",
      details: error.message,
    });
  }
});

// Configure Dev or Production asset delivery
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
    console.log(`[Clothes Store] Server and dev compiler up on port ${PORT}`);
  });
}

startServer();
