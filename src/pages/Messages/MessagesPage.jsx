import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";
import "./Messages.scss";

export default function MessagesPage() {
  const [conversations, setConversations] = useState([]);
  const navigate = useNavigate();
  console.log("MessagesPage mounted");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/messages/conversations`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem(
                "token"
              )}`
            }
          }
        );

        if (!res.ok) {
          console.error("Erreur serveur :", res.status);
          setConversations([]);
          return;
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          setConversations(data);
        } else {
          console.error("Réponse non valide :", data);
          setConversations([]);
        }
      } catch (err) {
        console.error(
          "Erreur lors du chargement des conversations :",
          err
        );
        setConversations([]);
      }
    };

    load();
  }, []);

  return (
    <div className="messages-page">
      <h1 className="messages-title">Messages</h1>

      {conversations.length === 0 ? (
        <div className="messages-empty">
          <div className="messages-empty__icon">💬</div>
          <h3>Vous n’avez encore aucune conversation</h3>
          <p>
            Contactez un vendeur depuis une annonce pour
            démarrer une discussion
          </p>

          <button
            className="messages-empty__btn"
            onClick={() => navigate("/listings")}
          >
            Aller aux annonces
          </button>
        </div>
      ) : (
        <div className="conversation-list">
          {conversations.map((c) => (
            <div
              key={c.id}
              className={`conversation ${
                c.unreadCount > 0 ? "unread" : ""
              }`}
              onClick={() => navigate(`/messages/${c.id}`)}
            >
              <div className="conversation__title">
                {c.otherUser?.name || "Utilisateur"}
              </div>

              <div className="conversation__last">
                {c.lastMessage || "Aucun message"}
              </div>

              {c.unreadCount > 0 && (
                <span className="badge">
                  {c.unreadCount}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
