import { useEffect, useRef } from 'react';
import ChatBubble from './ChatBubble';
import Loader from './Loader';

export default function ChatWindow({ messages, isThinking }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (messages.length === 0 && !isThinking) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-slate-400">
        Ask a question about your uploaded document to get started.
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-3 overflow-y-auto px-1 py-4">
      {messages.map((msg, i) => (
        <ChatBubble key={i} role={msg.role} content={msg.content} sources={msg.sources} />
      ))}
      {isThinking && (
        <div className="flex justify-start">
          <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-2.5">
            <Loader label="Thinking..." />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
