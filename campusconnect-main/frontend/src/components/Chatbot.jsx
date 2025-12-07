import { useState } from "react";
import API from "../api/axiosConfig"; // using your existing axios instance

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I am your CampusConnect assistant. How can I help you?" },
  ]);
  const [loading, setLoading] = useState(false);

  const toggleOpen = () => setOpen(!open);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await API.post("/ai/query", { message: userMsg });
      const botReply = res.data?.reply || "Sorry, I couldn't understand that.";
      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    } catch (err) {
      console.error("AI chat error:", err);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Server error. Please try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <div
        onClick={toggleOpen}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4f46e5, #2563eb)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 20px rgba(15,23,42,0.4)",
          cursor: "pointer",
          zIndex: 1000,
          fontSize: "24px",
        }}
        title="Ask AI Assistant"
      >
        💬
      </div>

      {/* Chat window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            maxHeight: "420px",
            background: "#ffffff",
            borderRadius: "14px",
            boxShadow: "0 12px 30px rgba(15,23,42,0.35)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1000,
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "10px 12px",
              background: "linear-gradient(135deg, #4b6cb7, #182848)",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: "600", fontSize: "14px" }}>CampusConnect AI</div>
              <div style={{ fontSize: "11px", opacity: 0.9 }}>Ask anything about events</div>
            </div>
            <button
              onClick={toggleOpen}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "10px",
              overflowY: "auto",
              background: "#f3f4f6",
              fontSize: "13px",
            }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "8px",
                  display: "flex",
                  justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    background: msg.from === "user" ? "#2563eb" : "#e5e7eb",
                    color: msg.from === "user" ? "#fff" : "#111827",
                    fontSize: "12px",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ fontSize: "11px", color: "#6b7280" }}>Assistant is typing...</div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            style={{
              padding: "8px",
              borderTop: "1px solid #e5e7eb",
              background: "#fff",
              display: "flex",
              gap: "6px",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              style={{
                flex: 1,
                fontSize: "12px",
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "8px 10px",
                borderRadius: "8px",
                border: "none",
                background: "#4f46e5",
                color: "#fff",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
