# RAG Chatbot

Ask questions about your own PDF documents, answered only from what's actually in them.

## Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express (MVC-style: routes → controllers → services)
- **LLM:** Groq (Llama 3.3 70B) — fast, free-tier inference
- **Embeddings:** Hugging Face Inference API (BAAI/bge-small-en-v1.5)
- **Vector DB:** Pinecone
- **PDF parsing:** pdf-parse + LangChain's RecursiveCharacterTextSplitter

## How it works
1. Upload a PDF → parsed → split into overlapping chunks → embedded → stored in Pinecone.
2. Ask a question → question is embedded → Pinecone returns the most similar chunks →
   those chunks + the question are sent to Groq → answer is generated **only** from that context.
3. If nothing relevant is found, the app says so instead of guessing.

## Running locally

Backend:
```bash
cd server
npm install
cp .env.example .env   # fill in your GROQ_API_KEY, HUGGINGFACE_API_KEY, PINECONE_API_KEY, PINECONE_INDEX_NAME
npm run dev
```

Frontend (in a second terminal):
```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173`.

Upload a pdf on the Upload page, then ask questions, on the Chat page.

Note: your Pinecone index must be created with **dimension 384** and **metric cosine** to match the
`BAAI/bge-small-en-v1.5` embedding model.

## Project structure
```
client/   React frontend (pages, components, services)
server/   Express backend (routes, controllers, services, middleware)
```

## API
| Method | Endpoint            | Description                   |
|--------|----------------------|--------------------------------|
| POST   | /api/upload          | Upload + parse + index a PDF  |
| POST   | /api/chat            | Ask a question                |
| GET    | /api/documents        | List uploaded documents       |
| DELETE | /api/documents/:id    | Delete a document + vectors   |
| POST   | /api/reindex          | Re-parse and re-embed a doc   |
| GET    | /api/status           | Health check                  |

## Deployment
- **Backend:** Render (or any Node host) — root directory `server`, build `npm install`, start `npm start`.
  Set all `.env` values as environment variables in the dashboard.
- **Frontend:** Vercel — root directory `client`, framework preset Vite, build `npm run build`, output `dist`.
  Set `VITE_API_URL` to your deployed backend URL + `/api`.
- Update `CLIENT_URL` in the backend's environment variables to your deployed frontend URL (used for CORS).

## Why these choices
- **MVC on the backend** (routes → controllers → services) keeps each file responsible for one thing —
  easy to explain, easy to extend.
- **One service per external API** (`embeddingService.js`, `pineconeService.js`, `groqService.js`) means
  swapping any provider later only touches one file.
- **A similarity threshold + a strict system prompt** together prevent hallucination: weak matches are
  filtered out before they ever reach the LLM, and the LLM is explicitly instructed not to guess.
- **In-memory document metadata** is a deliberate simplicity choice for a portfolio project — a production
  version would swap this for a real database without touching any controller or route.
