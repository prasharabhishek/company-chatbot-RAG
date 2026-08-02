import { useRef, useState } from 'react';

export default function UploadCard({ onUpload, isUploading }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  function handleFile(file) {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      onUpload(null, 'Only PDF files are allowed');
      return;
    }
    onUpload(file);
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragActive(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      onClick={() => inputRef.current?.click()}
      className={`cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition ${
        dragActive ? 'border-accent bg-accent/5' : 'border-slate-300 bg-white'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      <p className="text-sm font-medium text-slate-700">
        {isUploading ? 'Uploading...' : 'Drag a PDF here, or click to browse'}
      </p>
      <p className="mt-1 text-xs text-slate-400">Only .pdf files are accepted</p>
    </div>
  );
}
