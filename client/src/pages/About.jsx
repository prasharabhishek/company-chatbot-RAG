export default function About() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h2 className="text-xl font-semibold">About this project</h2>
      <p className="mt-3 text-slate-600">
        A Retrieval-Augmented Generation chatbot built with React, Express,
        LangChain, Hugging Face embeddings, Pinecone, and Groq.
      </p>
      <ul className="mt-6 space-y-2 text-sm text-slate-600">
        <li>1. A PDF is uploaded, parsed, and split into overlapping chunks.</li>
        <li>2. Each chunk is embedded and stored in a Pinecone vector index.</li>
        <li>3. A question is embedded and matched against those chunks by similarity.</li>
        <li>4. The most relevant chunks are sent to Groq's Llama model to generate a grounded answer.</li>
        <li>5. If nothing relevant is found, the app says so instead of guessing.</li>
      </ul>
    </div>
  );
}
