from ai_engine import ask_codebase
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from github_analyzer import analyze_repository


app = FastAPI(
    title="CodeMind AI API",
    description="Context-Aware Code and Documentation Assistant",
    version="1.0.0"
)


# React frontend permission
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RepositoryRequest(BaseModel):
    url: str
    
class ChatRequest(BaseModel):
    question: str
    documents: list


@app.get("/")
def root():
    return {
        "status": "success",
        "message": "CodeMind AI backend is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/analyze-repository")
def analyze_repo(request: RepositoryRequest):

    try:
        result = analyze_repository(request.url)

        return {
            "status": "success",
            "message": "Repository analyzed successfully",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Repository analysis failed: {str(error)}"
        )

@app.post("/ask")
def ask_ai(request: ChatRequest):

    try:
        answer = ask_codebase(
            request.question,
            request.documents
        )

        return {
            "status": "success",
            "answer": answer
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"AI request failed: {str(error)}"
        )