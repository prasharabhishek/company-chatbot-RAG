import fs from 'fs/promises';
import {
  listDocuments,
  getDocumentById,
  removeDocumentRecord,
  updateDocumentStatus,
} from '../services/documentService.js';
import { deleteDocumentVectors, upsertChunks } from '../services/pineconeService.js';
import { parseAndChunkPdf } from '../services/pdfService.js';
import { generateEmbeddings } from '../services/embeddingService.js';

export function handleListDocuments(req, res) {
  res.status(200).json({ documents: listDocuments() });
}

export async function handleDeleteDocument(req, res) {
  try {
    const { id } = req.params;
    const document = getDocumentById(id);

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    await deleteDocumentVectors(id);
    await fs.unlink(document.path).catch(() => {
      // file may already be gone — not fatal, we still remove the record
    });
    removeDocumentRecord(id);

    res.status(200).json({ message: 'Document deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error.message);
    res.status(500).json({ error: 'Failed to delete document' });
  }
}

export async function handleReindexDocument(req, res) {
  try {
    const { id } = req.body;
    const document = getDocumentById(id);

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    await updateDocumentStatus(id, 'reindexing');

    // Clear old vectors first so a reindex never leaves stale + fresh
    // chunks mixed together under the same documentId.
    await deleteDocumentVectors(id);

    const chunks = await parseAndChunkPdf(document.path);
    const embeddings = await generateEmbeddings(chunks);
    await upsertChunks(id, chunks, embeddings);

    const updated = await updateDocumentStatus(id, 'indexed', { chunkCount: chunks.length });

    res.status(200).json({ message: 'Document reindexed successfully', document: updated });
  } catch (error) {
    console.error('Reindex error:', error.message);
    await updateDocumentStatus(req.body.id, 'failed');
    res.status(500).json({ error: 'Failed to reindex document' });
  }
}
