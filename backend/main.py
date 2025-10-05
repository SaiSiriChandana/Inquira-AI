from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict
import fitz  # PyMuPDF
import faiss
import numpy as np
import requests
from dotenv import load_dotenv
import os

# --- Load API Key from .env ---
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL = "llama-3.1-8b-instant"
API_URL = "https://api.groq.com/openai/v1/chat/completions"

# --- FastAPI app ---
app = FastAPI()

# CORS
origins = ["http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- In-memory storage ---
vector_index = None
doc_chunks: List[str] = []

# --- Helper functions ---
def embed_text(text: str, max_len: int = 512) -> np.ndarray:
    vec = [ord(c) for c in text[:max_len]]
    if len(vec) < max_len:
        vec += [0] * (max_len - len(vec))
    return np.array(vec, dtype=np.float32).reshape(1, -1)

def build_index(chunks: List[str]):
    vectors = [embed_text(ch) for ch in chunks]
    dim = vectors[0].shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(np.vstack(vectors))
    return index

def search(query: str, index, chunks, top_k=5):
    q_vec = embed_text(query)
    D, I = index.search(q_vec, top_k)
    return [(i, chunks[i]) for i in I[0]]

def query_groq(prompt: str, max_tokens: int = 1200):
    payload = {
        "model": MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": max_tokens,
    }
    resp = requests.post(API_URL, headers={"Authorization": f"Bearer {GROQ_API_KEY}"}, json=payload)
    data = resp.json()
    if "choices" in data and len(data["choices"]) > 0:
        return data["choices"][0]["message"]["content"]
    else:
        print("Groq API Error:", data)
        return "Error: Could not get answer from Groq API."

def extract_text_from_pdf(file_bytes) -> List[str]:
    """Extract ~1000-char chunks with page numbers."""
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    chunks = []
    for page_num, page in enumerate(doc, start=1):
        text = page.get_text("text")
        page_chunks = [text[i:i+1000] for i in range(0, len(text), 1000)]
        for ch in page_chunks:
            if ch.strip():
                chunks.append(f"[Page {page_num}] {ch.strip()}")
    return chunks

# --- Endpoints ---
@app.post("/upload")
async def upload(file: UploadFile = File(...)):
    global vector_index, doc_chunks
    content = await file.read()
    chunks = extract_text_from_pdf(content)
    doc_chunks.extend(chunks)
    vector_index = build_index(doc_chunks)
    return {"message": f"{file.filename} uploaded and indexed successfully!"}

@app.post("/ask")
async def ask(query: str = Form(...)):
    if not vector_index:
        return {"answer": "No documents uploaded yet."}

    top_chunks = search(query, vector_index, doc_chunks, top_k=5)
    context = "\n\n".join([f"[{i+1}] {chunk}" for i, chunk in top_chunks])

    answer = query_groq(
        f"""
        You are an assistant that answers ONLY from the provided context.
        Each claim MUST be followed by the exact citation (like [1], [2]).
        Never fabricate citations.

        Context:
        {context}

        Question: {query}

        Provide a clear, direct answer with citations.
        """,
        max_tokens=600,
    )
    return {"answer": answer}

@app.post("/report")
async def report(query: str = Form("General report")):
    if not vector_index:
        return {"report": "No documents uploaded yet."}

    # Step 1: Retrieve relevant chunks
    top_chunks = search(query, vector_index, doc_chunks, top_k=10)
    numbered_chunks = [f"[{i+1}] {chunk}" for i, chunk in top_chunks]

    context = "\n\n".join(numbered_chunks)

    # Step 2: Generate report with placeholders for citations
    draft_report = query_groq(
        f"""
        Generate a structured report from the following context.

        Format:
        # Introduction
        Brief overview of the context.

        # Key Findings
        - Bullet points with explanations.
        - Each point MUST cite sources like [1], [2].

        # Recommendations
        - Actionable insights.

        Do NOT invent new citations, only use those given.

        Context:
        {context}
        """,
        max_tokens=1000,
    )

    # Step 3: Build citation list (real text snippets)
    citations: Dict[str, str] = {}
    for idx, chunk in enumerate(top_chunks, start=1):
        citations[f"[{idx}]"] = chunk[1][:200] + "..."  # show snippet (first 200 chars)

    citation_section = "\n".join([f"{k}: {v}" for k, v in citations.items()])

    final_report = f"""{draft_report}

# Citations
{citation_section}
"""
    return {"report": final_report}

