export default function Toast({ message, type = 'success', onDismiss }) {
  if (!message) return null;

  const styles =
    type === 'error'
      ? 'bg-red-50 text-red-700 border-red-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

  return (
    <div
      className={`fixed bottom-6 right-6 flex items-center gap-3 rounded-lg border px-4 py-3 text-sm shadow-sm ${styles}`}
    >
      <span>{message}</span>
      <button onClick={onDismiss} className="font-medium opacity-60 hover:opacity-100">
        ✕
      </button>
    </div>
  );
}
