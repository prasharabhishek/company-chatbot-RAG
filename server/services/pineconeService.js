import { Pinecone } from '@pinecone-database/pinecone';
import { config } from '../config/env.js';

const pinecone = new Pinecone({ apiKey: config.pineconeApiKey });
const index = pinecone.index(config.pineconeIndexName);

export async function upsertChunks(documentId, chunks, embeddings) {
  const vectors = chunks.map((chunk, i) => ({
    id: `${documentId}-chunk-${i}`,
    values: embeddings[i],
    metadata: {
      documentId,
      text: chunk,
      chunkIndex: i,
    },
  }));

  // Pinecone recommends batching upserts in groups of ~100
  const BATCH_SIZE = 100;
  for (let i = 0; i < vectors.length; i += BATCH_SIZE) {
    const batch = vectors.slice(i, i + BATCH_SIZE);
    await index.upsert(batch);
  }
}

export async function queryTopChunks(queryEmbedding, topK = 3) {
  const results = await index.query({
    vector: queryEmbedding,
    topK,
    includeMetadata: true,
  });
  return results.matches || [];
}

export async function deleteDocumentVectors(documentId) {
  await index.deleteMany({ filter: { documentId } });
}
