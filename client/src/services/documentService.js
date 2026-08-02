import api from './api';

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function fetchDocuments() {
  const { data } = await api.get('/documents');
  return data.documents;
}

export async function deleteDocument(id) {
  const { data } = await api.delete(`/documents/${id}`);
  return data;
}

export async function reindexDocument(id) {
  const { data } = await api.post('/reindex', { id });
  return data;
}
