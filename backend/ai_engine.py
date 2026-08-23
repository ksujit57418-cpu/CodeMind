import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY is missing in .env")

client = genai.Client(api_key=API_KEY)

MODEL = "gemini-3.6-flash"


def ask_codebase(question: str, documents: list):

    if not documents:
        return "No repository code is available."

    context = ""

    for document in documents[:40]:
        path = document.get("path", "unknown")
        content = document.get("content", "")[:5000]

        context += f"""
FILE: {path}

{content}

----------------
"""

    prompt = f"""
You are CodeMind, an AI code assistant.

Repository code:
{context}

User question:
{question}

Explain the answer clearly and use the repository code as context.
"""

    response = client.models.generate_content(
        model=MODEL,
        contents=prompt
    )

    return response.text