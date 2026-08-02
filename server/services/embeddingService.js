import { config } from '../config/env.js';

const HF_API_URL = `https://router.huggingface.co/hf-inference/models/${config.hfEmbeddingModel}/pipeline/feature-extraction`;

export async function generateEmbedding(text) {
  const response = await fetch(HF_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.hfApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: text, options: { wait_for_model: true } }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Hugging Face embedding request failed: ${errorBody}`);
  }

  const result = await response.json();

  // bge-small-en-v1.5 (and similar sentence-embedding models) return a flat
  // array of numbers. Some models return a nested array per token — this
  // guards against that shape without adding a dependency.
  return Array.isArray(result[0]) ? result[0] : result;
}

export async function generateEmbeddings(texts) {
  // Hugging Face's free inference API doesn't reliably batch large arrays,
  // so we embed sequentially. Fine for a portfolio-scale project.
  const embeddings = [];
  for (const text of texts) {
    const embedding = await generateEmbedding(text);
    embeddings.push(embedding);
  }
  return embeddings;
}
