import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeImage = async (file: File): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const base64Data = await fileToGenerativePart(file);

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      transcription: {
        type: Type.STRING,
        description: "The rewritten text content from the image. Follows strict line-break rules. If original has 4 lines, it extends to 5 lines.",
      },
      youtubeTitle: {
        type: Type.STRING,
        description: "A Japanese YouTube title (60-70 characters), sensational and curiosity-inducing.",
      },
    },
    required: ["transcription", "youtubeTitle"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: `
              Analyze the provided image and generate a structured response.

              1. **Transcription (Rewritten Version)**:
                 - Extract the text strictly maintaining the original order and meaning.
                 - **Line Breaks**: Maintain line breaks exactly as they appear in the image (Xuống dòng đầy đủ như trong hình).
                 - **Extension Rule**: If the image contains only 4 lines of text, you **MUST** add content to extend it to 5 lines, ensuring the meaning remains correct and complete (ảnh nào chỉ có 4 dòng thì viết thêm cho đúng ý nghĩa thành 5 dòng).

              2. **YouTube Title**:
                 - Create a sensational, curiosity-inducing Japanese YouTube title.
                 - Length: **60–70 characters** (Strictly within this range).
            `,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text received from Gemini.");
    }

    const parsedResult = JSON.parse(resultText) as AnalysisResult;
    return parsedResult;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};