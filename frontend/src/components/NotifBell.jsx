import { useState, useEffect } from "react";
import axios from "axios";
import { BellIcon, AppIcon } from "../icons";

const API = "http://localhost:8080/api/notifications";
const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export default function NotifBell({ userId }) {
  const [count, setCount] = useState(0);
  const [notifs, setNotifs] = useState([]);
  const [open, setOpen] = useState(false);

  const refreshCount = () => {
    if (!userId) return;
    axios
      .get(`${API}/unread-count/${userId}`, { headers: authHeaders() })
      .then((r) => setCount(r.data))
      .catch(() => {});
  };

  useEffect(() => {
    if (!userId) return;
    refreshCount();
    const interval = setInterval(refreshCount, 10000);
    return () => clearInterval(interval);
  }, [userId]);

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    if (next && userId) {
      axios
        .get(`${API}/${userId}`, { headers: authHeaders() })
        .then((r) => setNotifs(r.data))
        .catch(() => setNotifs([]));
    }
  };

  const markRead = (id) => {
    axios
      .put(`${API}/${id}/read`, null, { headers: authHeaders() })
      .then(() => {
        setNotifs((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
        setCount((c) => Math.max(0, c - 1));
      })
      .catch(() => {});
  };

  if (!userId) return null;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        onClick={toggleOpen}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          position: "relative",
          padding: "4px 8px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Notifications"
      >
        <AppIcon icon={BellIcon} size={22} color="#9E7B7B" />
        {count > 0 && (
          <span
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              background: "#C62828",
              color: "white",
              borderRadius: "50%",
              width: 18,
              height: 18,
              fontSize: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 40,
            width: 300,
            background: "#FAF7F2",
            border: "1px solid #EDE8E0",
            borderRadius: 10,
            boxShadow: "0 4px 16px rgba(92,74,74,0.12)",
            zIndex: 9999,
            maxHeight: 320,
            overflowY: "auto",
          }}
        >
          <div
            style={{
              padding: "12px 16px",
              borderBottom: "1px solid #EDE8E0",
              fontWeight: 600,
              fontSize: 14,
              color: "#5C4A4A",
            }}
          >
            Notifications
          </div>
          {notifs.length === 0 ? (
            <p style={{ padding: 16, color: "#B0A89A", fontSize: 13, margin: 0 }}>
              Aucune notification
            </p>
          ) : (
            notifs.map((n) => (
              <div
                key={n.id}
                onClick={() => !n.isRead && markRead(n.id)}
                style={{
                  padding: "10px 16px",
                  borderBottom: "1px solid #EDE8E0",
                  fontSize: 13,
                  color: "#5C4A4A",
                  background: n.isRead ? "#FAF7F2" : "#F2EDE4",
                  cursor: n.isRead ? "default" : "pointer",
                }}
              >
                {!n.isRead && (
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#9E7B7B",
                      display: "inline-block",
                      marginRight: 8,
                    }}
                  />
                )}
                {n.message}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
