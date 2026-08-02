// In-memory store. Simple and sufficient for a portfolio-scale project —
// a production version would swap this for a real database without
// touching controllers or routes, since they only import these functions.
const documents = [];

export async function saveDocumentRecord({ originalName, storedName, path, size }) {
  const document = {
    id: storedName,
    originalName,
    path,
    size,
    uploadedAt: new Date().toISOString(),
    status: 'uploaded',
  };
  documents.push(document);
  return document;
}

export async function updateDocumentStatus(id, status, extra = {}) {
  const document = documents.find((doc) => doc.id === id);
  if (!document) return null;
  Object.assign(document, { status, ...extra });
  return document;
}

export function listDocuments() {
  return documents;
}

export function getDocumentById(id) {
  return documents.find((doc) => doc.id === id);
}

export function removeDocumentRecord(id) {
  const index = documents.findIndex((doc) => doc.id === id);
  if (index === -1) return false;
  documents.splice(index, 1);
  return true;
}
