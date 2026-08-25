import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY is not configured.");
}

const ai= new GoogleGenAI({
    apiKey: API_KEY,
});

export async function generateQuiz(topic,numberOfQuestions){
    const prompt=`
    Generate a quiz about "${topic}",
    Create exactly ${numberOfQuestions} questions with multiple choice answers.
    Return ONLY valid JSON.
    Use this exact format:
    [
    {
      "question": "Question here",
      "options": [
         "Option 1",
         "Option 2",
         "Option 3",
         "Option 4",
      ],
      "answer": "Correct option"
    }
    ]
    
     Rules:
     =Each question must have exactly 4 options.
     =Only one option should be correct.
     =The answer must match exactly one of the options.
     =Do not include markdown.
     =Do not include explaination.
     =Return only the JSON array.
    `;

    try{
        const response=await ai.models.generateContent({
            model:"gemini-3.6-flash",
            contents: prompt,
        });

        const text=response.text;
        const cleanedText=text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();
        
        return JSON.parse(cleanedText)
    }
    catch(error){
        console.error("Gemini Error:", error);
        throw error;
    }
}

