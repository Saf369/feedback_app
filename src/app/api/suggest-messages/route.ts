import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function POST(req: Request) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Create a list of 3 open-ended and engaging questions for an anonymous social messaging app. Format the output as a single string with questions separated by '||'.",
    });

    return new Response(JSON.stringify({
      success: true,
      text: response.text,
    }), {
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: String(error),
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
