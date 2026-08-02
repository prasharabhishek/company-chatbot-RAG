import { useState } from 'react';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';
import Toast from '../components/Toast';
import { askQuestion } from '../services/chatService';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [toast, setToast] = useState(null);

  async function handleSend(question) {
    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setIsThinking(true);

    try {
      const { answer, sources } = await askQuestion(question);
      setMessages((prev) => [...prev, { role: 'assistant', content: answer, sources }]);
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Something went wrong. Please try again.',
        type: 'error',
      });
    } finally {
      setIsThinking(false);
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-73px)] max-w-2xl flex-col px-6 py-6">
      <h1 className="text-xl font-semibold tracking-tight">Chat</h1>
      <ChatWindow messages={messages} isThinking={isThinking} />
      <ChatInput onSend={handleSend} disabled={isThinking} />
      <Toast message={toast?.message} type={toast?.type} onDismiss={() => setToast(null)} />
    </div>
  );
}
