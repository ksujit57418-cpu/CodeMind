# CodeMind

> **Context-Aware AI Developer Assistant**

CodeMind is an AI-powered developer assistant that connects to a GitHub repository, analyzes its actual codebase, and lets developers ask questions about the project using the repository context.

## Problem

Developers often spend significant time understanding unfamiliar codebases, finding potential bugs, writing tests, and figuring out how different parts of a project work together.

Generic AI assistants can help with code, but they may not automatically have the complete context of a developer's repository.

## Solution

CodeMind analyzes a GitHub repository and creates a structured representation of its supported source files and code chunks. The developer can then ask questions about the analyzed codebase and receive AI-generated answers based on the repository context.

## Key Features

- GitHub repository analysis
- Codebase file indexing
- Code chunking for AI context
- Context-aware AI Q&A
- Bug detection prompts
- Test generation prompts
- API integration generation prompts
- Authentication-flow explanation prompts
- Repository statistics dashboard
- Chat history for AI responses
- FastAPI backend with Swagger/OpenAPI documentation
- React-based developer dashboard

## How It Works

```text
GitHub Repository
       |
       v
Repository Analyzer
       |
       v
Supported Files + Code Chunks
       |
       v
Context sent to AI Engine
       |
       v
Gemini API
       |
       v
CodeMind AI Response
       |
       v
React Frontend
```

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend

- Python
- FastAPI
- Uvicorn
- GitPython
- python-dotenv

### AI

- Google Gemini API
- Gemini Flash model

## Project Structure

```text
CodeMind/
├── backend/
│   ├── main.py
│   ├── ai_engine.py
│   ├── github_analyzer.py
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ksujit57418-cpu/CodeMind.git
cd CodeMind
```

### 2. Backend setup

Open a terminal in the backend directory:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi uvicorn python-dotenv gitpython google-genai
```

Create a `.env` file inside `backend/`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Usage

1. Open CodeMind.
2. Enter a public GitHub repository URL.
3. Click **Analyze Repository**.
4. CodeMind clones and analyzes the repository.
5. The dashboard shows indexed files and code chunks.
6. Ask questions about the codebase.
7. Use quick actions such as:
   - Explain authentication flow
   - Find potential bugs
   - Generate API integration
   - Generate tests

## Security

API keys must never be committed to GitHub.

The project uses environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

The `.gitignore` excludes `.env`, virtual environments, Python cache files, and frontend dependencies.

## Why CodeMind?

CodeMind is designed around **repository context** rather than only asking an AI generic coding questions.

The goal is to make AI assistance more useful for developers working with real projects by grounding responses in the codebase being analyzed.

## Current MVP

The current MVP demonstrates:

- Repository connection
- Repository analysis
- File and chunk statistics
- Context-aware AI questions
- AI-generated recommendations
- Developer-focused quick actions
- React frontend
- FastAPI backend
- Gemini-powered AI engine

## Future Scope

- Vector database and semantic code search
- Hybrid retrieval
- Cross-encoder reranking
- Better code dependency analysis
- Inline code citations
- Pull-request review
- Automated test execution
- CI/CD integration
- Authentication and user accounts
- Private repository support
- Documentation/PDF ingestion
- Deployment as a cloud application

## Hackathon Demo

**Demo flow:**

```text
Connect GitHub Repository
        ↓
Analyze Codebase
        ↓
View Files & Code Chunks
        ↓
Ask a Code Question
        ↓
AI Understands Repository Context
        ↓
Find Bugs / Generate Tests / Improve Code
```

## Team

**Project:** CodeMind  
**Category:** AI Developer Tools

## License

This project is developed as a hackathon MVP.
