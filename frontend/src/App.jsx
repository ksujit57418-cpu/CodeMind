import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [repoUrl, setRepoUrl] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    files: 0,
    chunks: 0,
    repository: "",
  });

  const [documents, setDocuments] = useState([]);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const analyzeRepository = async () => {
    if (!repoUrl.trim()) {
      setError("Please enter a GitHub repository URL.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalyzed(false);
    setChatHistory([]);
    setDocuments([]);

    try {
      const response = await fetch(`${API_URL}/analyze-repository`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: repoUrl,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "Repository analysis failed."
        );
      }

      setStats({
        files: result.data.files_indexed,
        chunks: result.data.code_chunks,
        repository: result.data.repository,
      });

      setDocuments(result.data.documents || []);
      setAnalyzed(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const askQuestion = async () => {
    if (!message.trim()) return;

    if (!analyzed) {
      setError("Please analyze a repository first.");
      return;
    }

    if (!documents.length) {
      setError("No repository code is available.");
      return;
    }

    setChatLoading(true);
    setError("");
    

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: message,
          documents: documents,
        }),
      });
const result = await response.json();
console.log("AI RESPONSE:", result);

if (!response.ok) {
  throw new Error(
    result.detail || "AI request failed."
  );
}

console.log("AI RESPONSE:", result);

let answerText = "";

if (typeof result === "string") {
  answerText = result;
} else if (result.answer) {
  answerText = result.answer;
} else if (result.response) {
  answerText = result.response;
} else if (result.data?.answer) {
  answerText = result.data.answer;
} else {
  answerText = JSON.stringify(result, null, 2);
}

setChatHistory((prev) => [
  ...prev,
  {
    question: message,
    answer: answerText,
  },
]);

setMessage("");

} catch (err) {
    setError(err.message);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">&lt;/&gt;</div>

          <div>
            <h2>CodeMind</h2>
            <span>AI Developer Assistant</span>
          </div>
        </div>

        <nav>
          <button className="nav-item active">
            <span>⌂</span>
            Dashboard
          </button>

          <button className="nav-item">
            <span>◈</span>
            Code Assistant
          </button>

          <button
  className="nav-item"
  onClick={() => {
    if (!analyzed) {
      setError("Please analyze a repository first.");
      return;
    }

    setMessage("Find potential bugs");
  }}
>
  <span>⚡</span>
  Bug Detector
</button>
          <button className="nav-item">
            <span>▣</span>
            Documentation
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="status-dot"></div>

          <div>
            <strong>AI Engine</strong>
            <small>Ready to assist</small>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">

        <header className="topbar">
          <div>
            <h1>Context-Aware Code Assistant</h1>

            <p>
              Understand, debug and improve your codebase with AI.
            </p>
          </div>

          <div className="top-actions">
            <button className="icon-btn">⌘</button>

            <div className="avatar">SK</div>
          </div>
        </header>

        {/* Repository */}
        <section className="repo-card">

          <div className="repo-header">
            <div>
              <h2>Connect your repository</h2>

              <p>
                Add a GitHub repository and let CodeMind understand your
                entire codebase.
              </p>
            </div>

            <div className="github-icon">◉</div>
          </div>

          <div className="repo-input-area">

            <input
              type="text"
              placeholder="https://github.com/username/repository"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  analyzeRepository();
                }
              }}
            />

            <button
              onClick={analyzeRepository}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze Repository"}
            </button>

          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {analyzed && (
            <div className="success-message">
              ✓ Repository "{stats.repository}" analyzed successfully.
            </div>
          )}

          <div className="upload-row">
            <span>or</span>

            <button className="upload-btn">
              ↑ Upload Documentation PDF
            </button>
          </div>

        </section>

        {/* Stats */}
        <section className="stats">

          <div className="stat-card">
            <span className="stat-icon">⌘</span>

            <div>
              <small>Files Indexed</small>

              <strong>
                {analyzed ? stats.files : "—"}
              </strong>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">◇</span>

            <div>
              <small>Code Chunks</small>

              <strong>
                {analyzed ? stats.chunks : "—"}
              </strong>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">⚡</span>

            <div>
              <small>AI Status</small>

              <strong className="ready">
                {analyzed ? "Ready" : "Waiting"}
              </strong>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">◉</span>

            <div>
              <small>Repository</small>

              <strong>
                {analyzed ? "Connected" : "Not connected"}
              </strong>
            </div>
          </div>

        </section>

        {/* Workspace */}
        <section className="workspace">

          <div className="workspace-header">

            <div>
              <h2>AI Workspace</h2>

              <p>
                Ask questions about your codebase.
              </p>
            </div>

            {analyzed && (
              <span className="connected-badge">
                ● Repository connected
              </span>
            )}

          </div>

          {/* Chat */}
          <div className="chat-area">

            {!analyzed ? (

              <div className="empty-state">

                <div className="empty-icon">
                  &lt;/&gt;
                </div>

                <h3>
                  Connect a repository to get started
                </h3>

                <p>
                  CodeMind will analyze your code and answer
                  questions using the actual project context.
                </p>

              </div>

            ) : (

              <>

                {/* Repository ready message */}
                <div className="welcome-message">

                  <div className="ai-avatar">
                    AI
                  </div>

                  <div className="message-content">

                    <strong>CodeMind AI</strong>

                    <p>
                      Repository analyzed successfully. Your
                      codebase is ready for AI-powered analysis.
                    </p>

                    <div className="sources">

                      <span>
                        📦 {stats.repository}
                      </span>

                      <span>
                        📄 {stats.files} files
                      </span>

                      <span>
                        ◇ {stats.chunks} chunks
                      </span>

                    </div>

                  </div>

                </div>

                {/* Loading */}
                {chatLoading && (

                  <div className="welcome-message">

                    <div className="ai-avatar">
                      AI
                    </div>

                    <div className="message-content">

                      <strong>CodeMind AI</strong>

                      <p>
                        Analyzing your codebase...
                      </p>

                    </div>

                  </div>

                )}

                {/* AI Answer */}
                {chatHistory.map((chat, index) => (
  <div key={index}>

    <div className="welcome-message">

      <div className="ai-avatar">
        You
      </div>

      <div className="message-content">

        <strong>You</strong>

        <p style={{ whiteSpace: "pre-wrap" }}>
          {chat.question}
        </p>

      </div>

    </div>

    <div className="welcome-message">

      <div className="ai-avatar">
        AI
      </div>

      <div className="message-content">

        <strong>CodeMind AI</strong>

        <ReactMarkdown>
  {chat.answer}
</ReactMarkdown>

      </div>

    </div>

  </div>
))}
              </>

            )}

          </div>

          {/* Chat Input */}
          <div className="chat-input">

            <input
              type="text"
              placeholder={
                chatLoading
                  ? "AI is thinking..."
                  : "Ask anything about your codebase..."
              }
              value={message}
              disabled={chatLoading}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  askQuestion();
                }
              }}
            />

            <button
              onClick={askQuestion}
              disabled={chatLoading}
            >
              {chatLoading ? "" : "↑"}
            </button>

          </div>

          {/* Suggestions */}
          <div className="suggestions">

          <button
  onClick={() => {
    if (!analyzed) {
      setError("Please analyze a repository first.");
      return;
    }

    setMessage("Explain authentication flow");
  }}
>
  Explain authentication flow
</button>

            <button
              onClick={() =>
                setMessage("Find potential bugs")
              }
            >
              Find potential bugs
            </button>

            <button
  onClick={() => {
    if (!analyzed) {
      setError("Please analyze a repository first.");
      return;
    }

    setMessage("Generate API integration");
  }}
>
  Generate API integration
</button>

            <button
  onClick={() => {
    if (!analyzed) {
      setError("Please analyze a repository first.");
      return;
    }

    setMessage("Generate tests");
  }}
>
  Generate tests
</button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;