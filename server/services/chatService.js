import { generateEmbedding } from './embeddingService.js';
import { queryTopChunks } from './pineconeService.js';
import { generateAnswer } from './groqService.js';

const SIMILARITY_THRESHOLD = 0.55; // cosine similarity floor; tune per embedding model
const TOP_K = 3;

const NO_MATCH_RESPONSE = "I couldn't find relevant information in the uploaded document.";

export async function answerQuestion(question) {
  const queryEmbedding = await generateEmbedding(question);
  const matches = await queryTopChunks(queryEmbedding, TOP_K);

  const relevantMatches = matches.filter((match) => match.score >= SIMILARITY_THRESHOLD);

  if (relevantMatches.length === 0) {
    return {
      answer: NO_MATCH_RESPONSE,
      sources: [],
    };
  }

  const context = relevantMatches.map((match) => match.metadata.text).join('\n\n---\n\n');
  const answer = await generateAnswer(question, context);

  return {
    answer,
    sources: relevantMatches.map((match) => ({
      documentId: match.metadata.documentId,
      chunkIndex: match.metadata.chunkIndex,
      score: match.score,
    })),
  };
}
