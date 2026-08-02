import { saveDocumentRecord, updateDocumentStatus } from '../services/documentService.js';
import { parseAndChunkPdf } from '../services/pdfService.js';
import { generateEmbeddings } from '../services/embeddingService.js';
import { upsertChunks } from '../services/pineconeService.js';

export async function handleUpload(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const document = await saveDocumentRecord({
      originalName: req.file.originalname,
      storedName: req.file.filename,
      path: req.file.path,
      size: req.file.size,
    });

    const chunks = await parseAndChunkPdf(document.path);
    const embeddings = await generateEmbeddings(chunks);
    await upsertChunks(document.id, chunks, embeddings);

    await updateDocumentStatus(document.id, 'indexed', { chunkCount: chunks.length });

    res.status(201).json({
      message: 'File uploaded, parsed, and indexed successfully',
      document: { ...document, status: 'indexed', chunkCount: chunks.length },
    });
  } catch (error) {
    console.error('Upload error:', error.message);
    res.status(500).json({ error: error.message || 'Failed to process upload' });
  }
}
