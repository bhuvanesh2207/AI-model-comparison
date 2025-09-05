import React, { useState, useCallback } from "react";
import "../styles/Home.css";

export default function Home() {
  const [sharedPrompt, setSharedPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePromptChange = useCallback((value) => {
    setSharedPrompt(value);
  }, []);

  const fetchOllamaResponse = useCallback(async (prompt) => {
    try {
      const encodedPrompt = encodeURIComponent(prompt);
      const res = await fetch(
        `http://localhost:8080/api/ollama/${encodedPrompt}`
      );

      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }

      const data = await res.text();
      return data;
    } catch (error) {
      return `Error: ${error.message}`;
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!sharedPrompt.trim()) return;

    setLoading(true);
    setResponse("Loading...");

    try {
      const res = await fetchOllamaResponse(sharedPrompt);
      setResponse(res);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [sharedPrompt, fetchOllamaResponse]);

  return (
    <div className="app-container">
      <h1>Ollama (Local) Playground</h1>

      <div className="shared-prompt-container">
        <div className="shared-prompt-area">
          <textarea
            placeholder="Enter a prompt to send to Ollama..."
            value={sharedPrompt}
            onChange={(e) => handlePromptChange(e.target.value)}
            disabled={loading}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !sharedPrompt.trim()}
            className="submit-all-btn"
          >
            {loading ? "Sending..." : "Ask Ollama"}
          </button>
        </div>
      </div>

      <div className="model-box" style={{ borderColor: "#E67E22" }}>
        <h2 style={{ color: "#E67E22" }}>Ollama (Local)</h2>

        <div className="response-area">
          <h3>Response:</h3>
          <div className="response-content">
            {response ? (
              <div className="response-text">{response}</div>
            ) : (
              <div className="placeholder-text">Response will appear here</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
