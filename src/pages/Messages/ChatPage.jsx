// pages/Messages/ChatPage.jsx
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";
import "./chatPage.scss";

export default function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [otherUser, setOtherUser] = useState(null);
  const [typing, setTyping] = useState(false);

  const bottomRef = useRef(null);
  const token = localStorage.getItem("token");
  let typingTimeout = useRef(null);

  /* =========================
     ЗАГРУЗКА СОБЕСЕДНИКА
  ========================= */
  useEffect(() => {
    const loadHeader = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/messages/conversation/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (res.ok) {
          setOtherUser(await res.json());
        }
      } catch (e) {
        console.error("Ошибка загрузки собеседника");
      }
    };

    loadHeader();
  }, [id]);

  /* =========================
     ЗАГРУЗКА СООБЩЕНИЙ
  ========================= */
  const loadMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/messages/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Ошибка загрузки");
        return;
      }

      setMessages(data);
    } catch {
      setError("Сервер недоступен");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [id]);

  /* =========================
     АВТОСКРОЛЛ
  ========================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  /* =========================
     ОТПРАВКА
  ========================= */
  const sendMessage = async () => {
    if (!text.trim()) return;

    const res = await fetch(`${API_URL}/api/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ conversationId: id, text })
    });

    if (res.ok) {
      setText("");
      loadMessages();
    }
  };

  /* =========================
     TYPING
  ========================= */
  const handleTyping = e => {
    setText(e.target.value);
    setTyping(true);

    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      setTyping(false);
    }, 1200);
  };

  if (loading) return <div className="chat">Загрузка…</div>;
  if (error)
    return (
      <div className="chat chat--error">
        {error}
        <button onClick={() => navigate("/messages")}>Назад</button>
      </div>
    );

  return (
    <div className="chat">
      {/* ===== HEADER ===== */}
      <div className="chat__header">
        <img
          src={otherUser?.avatar || "/avatar-placeholder.png"}
          className="chat__avatar"
        />
        <div>
          <div className="chat__name">{otherUser?.name}</div>
          <div className="chat__status">онлайн</div>
        </div>
      </div>

      {/* ===== MESSAGES ===== */}
      <div className="chat__messages">
        {messages.map(m => (
          <div
            key={m.id}
            className={`message ${
              m.isMine ? "message--mine" : "message--other"
            }`}
          >
            {!m.isMine && (
              <img
                src={otherUser?.avatar || "/avatar-placeholder.png"}
                className="message__avatar"
              />
            )}

            <div className="message__bubble">
              <div className="message__text">{m.text}</div>
              <div className="message__time">
                {new Date(m.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </div>
            </div>
          </div>
        ))}

        {typing && (
          <div className="chat__typing">
            {otherUser?.name} печатает…
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ===== INPUT ===== */}
      <div className="chat__input">
        <input
          value={text}
          onChange={handleTyping}
          placeholder="Введите сообщение…"
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Отправить</button>
      </div>
    </div>
  );
}
