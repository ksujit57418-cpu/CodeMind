import os
import tempfile
import shutil
from urllib.parse import urlparse

from git import Repo


# Files/folders that should not be analyzed
IGNORED_DIRS = {
    ".git",
    "node_modules",
    "venv",
    "__pycache__",
    "dist",
    "build",
    ".next",
    ".idea",
    ".vscode",
}

ALLOWED_EXTENSIONS = {
    ".py",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".java",
    ".c",
    ".cpp",
    ".h",
    ".hpp",
    ".html",
    ".css",
    ".scss",
    ".json",
    ".md",
    ".sql",
    ".yml",
    ".yaml",
    ".xml",
    ".txt",
}


def validate_github_url(url: str):
    parsed = urlparse(url)

    if parsed.scheme not in {"http", "https"}:
        raise ValueError("Please provide a valid GitHub HTTPS URL.")

    if parsed.netloc.lower() not in {"github.com", "www.github.com"}:
        raise ValueError("Only GitHub repositories are supported.")

    return True


def create_chunks(text: str, chunk_size: int = 1500):
    chunks = []

    for i in range(0, len(text), chunk_size):
        chunk = text[i:i + chunk_size]

        if chunk.strip():
            chunks.append(chunk)

    return chunks


def analyze_repository(repo_url: str):
    validate_github_url(repo_url)

    temp_dir = tempfile.mkdtemp(prefix="codemind_")

    try:
        # Clone only the latest commit to make it faster
        Repo.clone_from(
            repo_url,
            temp_dir,
            depth=1
        )

        files = []
        total_chunks = 0
        languages = {}

        for root, dirs, filenames in os.walk(temp_dir):

            # Remove ignored directories from traversal
            dirs[:] = [
                d for d in dirs
                if d not in IGNORED_DIRS
            ]

            for filename in filenames:

                extension = os.path.splitext(filename)[1].lower()

                if extension not in ALLOWED_EXTENSIONS:
                    continue

                file_path = os.path.join(root, filename)

                try:
                    with open(
                        file_path,
                        "r",
                        encoding="utf-8",
                        errors="ignore"
                    ) as file:
                        content = file.read(100000)

                except Exception:
                    continue

                relative_path = os.path.relpath(
                    file_path,
                    temp_dir
                )

                chunks = create_chunks(content)

                files.append({
                    "path": relative_path.replace("\\", "/"),
                    "extension": extension,
                    "chunks": len(chunks),
                    "content": content
                })

                total_chunks += len(chunks)

                languages[extension] = (
                    languages.get(extension, 0) + 1
                )

        repository_name = repo_url.rstrip("/").split("/")[-1]

        if repository_name.endswith(".git"):
            repository_name = repository_name[:-4]

        return {
            "repository": repository_name,
            "files_indexed": len(files),
            "code_chunks": total_chunks,
            "languages": languages,
            "files": [
                {
                    "path": item["path"],
                    "extension": item["extension"],
                    "chunks": item["chunks"]
                }
                for item in files
            ],
            "documents": files,
        }

    finally:
        # Remove temporary cloned repository
        shutil.rmtree(temp_dir, ignore_errors=True)