import dotenv from 'dotenv';
dotenv.config();

const requiredVars = [
  'GROQ_API_KEY',
  'HUGGINGFACE_API_KEY',
  'PINECONE_API_KEY',
  'PINECONE_INDEX_NAME',
];

function validateEnv() {
  const missing = requiredVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

export const config = {
  port: process.env.PORT || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  groqApiKey: process.env.GROQ_API_KEY,
  groqModel: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  hfApiKey: process.env.HUGGINGFACE_API_KEY,
  hfEmbeddingModel: process.env.HUGGINGFACE_EMBEDDING_MODEL || 'BAAI/bge-small-en-v1.5',
  pineconeApiKey: process.env.PINECONE_API_KEY,
  pineconeIndexName: process.env.PINECONE_INDEX_NAME,
};

validateEnv();
