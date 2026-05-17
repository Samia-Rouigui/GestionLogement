import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:8080/api/messages";
const C = {
  light: "#FAF7F2",
  dark: "#5C4A4A",
  mauve: "#9E7B7B",
  border: "#EDE8E0",
};

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export default function ChatBox({ bookingId, rentalRequestId, currentUserId, otherUserId }) {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [sending, setSending] = useState(false);

  // Use rentalRequestId if provided, otherwise fallback to bookingId
  const requestId = rentalRequestId || bookingId;

  const loadMessages = useCallback(() => {
    if (!requestId) return;
    axios
      .get(`${API}/rental-request/${requestId}`, { headers: authHeaders() })
      .then((r) => setMessages(r.data))
      .catch(() => {});
  }, [requestId]);

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 5000);
    return () => clearInterval(interval);
  }, [loadMessages]);

  const send = () => {
    if (!newMsg.trim() || !currentUserId || !otherUserId || !requestId) return;
    setSending(true);
    axios
      .post(
        API,
        {
          senderId: currentUserId,
          receiverId: otherUserId,
          rentalRequestId: requestId,
          content: newMsg.trim(),
        },
        { headers: authHeaders() }
      )
      .then(() => {
        setNewMsg("");
        loadMessages();
      })
      .catch(() => {})
      .finally(() => setSending(false));
  };

  return (
    <div
      style={{
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        overflow: "hidden",
        background: "rgba(255,255,255,0.9)",
        boxShadow: "0 4px 16px rgba(92,74,74,0.06)",
      }}
    >
      <div
        style={{
          height: 280,
          overflowY: "auto",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          background: C.light,
        }}
      >
        {messages.length === 0 && (
          <p style={{ textAlign: "center", color: "#B0A89A", marginTop: 100, fontSize: 14 }}>
            Aucun message pour l'instant
          </p>
        )}
        {messages.map((m) => {
          const mine = m.senderId === currentUserId;
          return (
            <div
              key={m.id}
              style={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start" }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  padding: "10px 14px",
                  borderRadius: 14,
                  background: mine ? C.mauve : C.border,
                  color: mine ? "#fff" : C.dark,
                  borderTopRightRadius: mine ? 4 : 14,
                  borderTopLeftRadius: mine ? 14 : 4,
                }}
              >
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45 }}>{m.content}</p>
                {m.createdAt && (
                  <span style={{ fontSize: 10, opacity: 0.7, marginTop: 4, display: "block" }}>
                    {new Date(m.createdAt).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          padding: 14,
          borderTop: `1px solid ${C.border}`,
          background: "#fff",
        }}
      >
        <input
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !sending && send()}
          placeholder="Écrire un message..."
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            border: `1px solid ${C.border}`,
            fontSize: 14,
            outline: "none",
            background: C.light,
            color: C.dark,
          }}
        />
        <button
          type="button"
          onClick={send}
          disabled={sending || !newMsg.trim()}
          style={{
            padding: "10px 20px",
            borderRadius: 10,
            background: C.mauve,
            color: "#fff",
            border: "none",
            cursor: sending ? "wait" : "pointer",
            fontSize: 13,
            opacity: !newMsg.trim() ? 0.5 : 1,
          }}
        >
          Envoyer
        </button>
      </div>
    </div>
  );
}
