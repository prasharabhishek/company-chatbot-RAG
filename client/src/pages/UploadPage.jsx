import { useEffect, useState, useCallback } from 'react';
import UploadCard from '../components/UploadCard';
import DocumentList from '../components/DocumentList';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import {
  uploadDocument,
  fetchDocuments,
  deleteDocument,
  reindexDocument,
} from '../services/documentService';

export default function UploadPage() {
  const [documents, setDocuments] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState(null);

  const loadDocuments = useCallback(async () => {
    try {
      const docs = await fetchDocuments();
      setDocuments(docs);
    } catch {
      setToast({ message: 'Failed to load documents', type: 'error' });
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  async function handleUpload(file, errorMessage) {
    if (errorMessage) {
      setToast({ message: errorMessage, type: 'error' });
      return;
    }
    setIsUploading(true);
    try {
      await uploadDocument(file);
      setToast({ message: 'Document uploaded and indexed', type: 'success' });
      await loadDocuments();
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Upload failed',
        type: 'error',
      });
    } finally {
      setIsUploading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteDocument(id);
      setToast({ message: 'Document deleted', type: 'success' });
      await loadDocuments();
    } catch {
      setToast({ message: 'Failed to delete document', type: 'error' });
    }
  }

  async function handleReindex(id) {
    try {
      setToast({ message: 'Reindexing...', type: 'success' });
      await reindexDocument(id);
      setToast({ message: 'Document reindexed', type: 'success' });
      await loadDocuments();
    } catch {
      setToast({ message: 'Failed to reindex document', type: 'error' });
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Upload a document</h1>
      <p className="mt-2 text-sm text-slate-500">
        PDF files only. Once uploaded, it's parsed, chunked, embedded, and stored automatically.
      </p>

      <div className="mt-6">
        <UploadCard onUpload={handleUpload} isUploading={isUploading} />
        {isUploading && (
          <div className="mt-3">
            <Loader label="Parsing and indexing your document..." />
          </div>
        )}
      </div>

      <DocumentList documents={documents} onDelete={handleDelete} onReindex={handleReindex} />

      <Toast
        message={toast?.message}
        type={toast?.type}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}
