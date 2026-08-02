import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">
        Ask questions about your documents
      </h1>
      <p className="mt-4 text-slate-600">
        Upload a PDF, and this app finds the relevant passages and answers your
        questions using only what's in the document — no guessing.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/upload"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
        >
          Upload a document
        </Link>
        <Link
          to="/chat"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium hover:bg-slate-100"
        >
          Start chatting
        </Link>
      </div>
    </div>
  );
}
