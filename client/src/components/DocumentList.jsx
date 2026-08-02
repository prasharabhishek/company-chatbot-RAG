const statusStyles = {
  uploaded: 'bg-slate-100 text-slate-600',
  parsed: 'bg-amber-100 text-amber-700',
  indexed: 'bg-emerald-100 text-emerald-700',
  reindexing: 'bg-amber-100 text-amber-700',
  failed: 'bg-red-100 text-red-700',
};

export default function DocumentList({ documents, onDelete, onReindex }) {
  if (documents.length === 0) {
    return <p className="mt-8 text-sm text-slate-500">No documents uploaded yet.</p>;
  }

  return (
    <ul className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {documents.map((doc) => (
        <li key={doc.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm font-medium text-slate-800">{doc.originalName}</p>
            <span
              className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-medium ${
                statusStyles[doc.status] || statusStyles.uploaded
              }`}
            >
              {doc.status}
            </span>
          </div>
          <div className="flex gap-3 text-sm">
            <button onClick={() => onReindex(doc.id)} className="text-accent hover:underline">
              Reindex
            </button>
            <button
              onClick={() => onDelete(doc.id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
