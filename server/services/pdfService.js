import fs from 'fs/promises';
import pdfParse from 'pdf-parse';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 100;

export async function extractTextFromPdf(filePath) {
  const buffer = await fs.readFile(filePath);
  const data = await pdfParse(buffer);

  if (!data.text || data.text.trim().length === 0) {
    throw new Error('No extractable text found in this PDF');
  }

  return data.text;
}

export async function chunkText(text) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: CHUNK_SIZE,
    chunkOverlap: CHUNK_OVERLAP,
  });

  const chunks = await splitter.splitText(text);
  return chunks;
}

export async function parseAndChunkPdf(filePath) {
  const rawText = await extractTextFromPdf(filePath);
  const chunks = await chunkText(rawText);
  return chunks;
}
