import Groq from 'groq-sdk';
import { config } from '../config/env.js';

const groq = new Groq({ apiKey: config.groqApiKey });

const SYSTEM_PROMPT = `You are a helpful assistant that answers questions using ONLY the provided context.
Rules:
- If the answer is not contained in the context, say exactly: "I couldn't find relevant information in the uploaded document."
- Do not use outside knowledge. Do not guess or make up information.
- Keep answers concise and directly grounded in the context provided.`;

export async function generateAnswer(question, context) {
  const userMessage = `Context:\n${context}\n\nQuestion: ${question}\n\nAnswer:`;

  const completion = await groq.chat.completions.create({
    model: config.groqModel,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.2,
  });

  return completion.choices[0].message.content;
}
