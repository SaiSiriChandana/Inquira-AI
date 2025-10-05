# Inquira Dashboard

Modern AI-powered research dashboard with a React (Vite) frontend and a FastAPI backend. Upload PDFs, ask questions, generate structured reports with inline citations, and manage plans — all in a unified dark, modern, AI-dashboard theme.

## ✨ Features
- Upload PDFs and build a simple vector index (FAISS) in memory
- Ask questions against uploaded context and get cited answers
- Generate structured reports with a citations section
- Unified dark UI theme across Workspace, Reports, Plans, Support, Login, and Join pages
- Responsive layout and accessible focus states

## 🧰 Tech Stack
- Frontend: React + Vite
- Styling: Custom CSS (glassmorphism + gradients) in `src/App.css` and `src/index.css`
- Backend: FastAPI, FAISS (CPU), PyMuPDF, NumPy, Requests

## 📁 Project Structure (relevant)
```
inquira-dashboard/
  ├─ backend/
  │  └─ main.py               # FastAPI app (upload, ask, report)
  └─ inquira-dashboard/
     ├─ src/
     │  ├─ App.jsx            # Router + navbar
     │  ├─ App.css            # App-wide theme and components
     │  ├─ index.css          # Root/global resets and link/button defaults
     │  ├─ Workspace.jsx      # Upload, query, history
     │  ├─ Reports.jsx        # View/download reports
     │  ├─ Plans.jsx          # Plans UI
     │  ├─ Support.jsx        # Contact form + FAQ
     │  ├─ Login.jsx          # Auth (demo)
     │  └─ JoinNow.jsx        # Signup (demo)
     └─ README.md             # This file
```

## ✅ Prerequisites
- Node.js 18+
- Python 3.10+

## 🔐 Environment Variables (Backend)
Create a `.env` file in `backend/`:
```env
GROQ_API_KEY=your_groq_api_key_here
```

## 🚀 Getting Started

### 1) Backend (FastAPI)
From the project root:
```powershell
cd backend
python -m venv venv
./venv/Scripts/Activate.ps1
pip install -r requirements.txt
```

Run the server (default: `http://localhost:8000`):
```powershell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend (React + Vite)
In a separate terminal from the project root:
```powershell
cd inquira-dashboard
npm install
npm run dev
```
Vite will start on `http://localhost:5173`.

> Note: CORS in the backend is already configured for `http://localhost:5173`.

## 🧪 How to Use
1. Open the app at `http://localhost:5173`
2. Go to Workspace
3. Upload a PDF (drag/drop or click)
4. Enter a research query and click “Generate Structured Report”
5. View/download results in Reports

## 🧭 API Reference (Backend)
Base URL: `http://localhost:8000`

### POST /upload
Upload and index a PDF.
```
Form-Data: file (PDF)
```
Response:
```json
{ "message": "example.pdf uploaded and indexed successfully!" }
```

### POST /ask
Ask a question against the indexed documents.
```
Content-Type: application/x-www-form-urlencoded
Body: query=Your+question
```
Response:
```json
{ "answer": "Cited answer text ... [1] [2]" }
```

### POST /report
Generate a structured report with citations.
```
Content-Type: application/x-www-form-urlencoded
Body: query=Optional+topic
```
Response:
```json
{ "report": "# Introduction...\n\n# Citations\n[1]: snippet..." }
```

## 🎨 Styling & Theme
All unified styles live in:
- `src/App.css` — cards, buttons, forms, inputs, modals, sections
- `src/index.css` — root defaults, link/button base styles

Key theme tokens:
- Accent gradient: `#a855f7 → #6366f1 → #8b5cf6`
- Background: deep dark gradient (`#0a0a0a`, `#1a1a1a`)
- Components use subtle glassmorphism with `backdrop-filter` and soft borders

To customize the theme, adjust variables and sections in those two files (look for “Primary Button”, “Cards”, “Form Elements”, “Modal”, and responsive media queries).

## 📦 Scripts
Frontend:
```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run preview   # Preview production build
```

Backend:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 🐛 Troubleshooting
- If PDFs don’t parse: ensure files are valid PDFs; PyMuPDF (`fitz`) is installed
- If FAISS fails to install on Windows: use `faiss-cpu` (already included) and Python 3.10
- CORS errors: make sure frontend is on `http://localhost:5173` and backend CORS allows it
- Ports in use: change Vite or Uvicorn port as needed and update CORS in `backend/main.py`

## 🔐 Notes on Data & Keys
This demo keeps vectors and chunks in memory. For production, persist storage and secure secrets with a proper secret manager.

## 📄 License
This project is provided as-is for educational/demo purposes.

