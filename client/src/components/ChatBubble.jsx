export default function ChatBubble({ role, content, sources }) {
  const isUser = role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
          isUser
            ? 'bg-accent text-white rounded-br-sm'
            : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
        }`}
      >
        <p className="whitespace-pre-wrap">{content}</p>

        {sources?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2">
            {sources.map((s, i) => (
              <span
                key={i}
                className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500"
                title={`Similarity score: ${s.score.toFixed(2)}`}
              >
                chunk #{s.chunkIndex}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
