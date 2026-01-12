import { FaBell, FaCheckCircle } from "react-icons/fa";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import "./NotificationsPage.scss";

export default function NotificationItem({ item, onRead }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // 1️⃣ marquer comme lu
    if (!item.isRead) {
      onRead(item.id);
    }

    // 2️⃣ navigation selon le type de notification
    if (item.type === "message" && item.entityId) {
      navigate(`/messages/${item.entityId}`);
    }

    if (item.type === "listing" && item.entityId) {
      navigate(`/listings/${item.entityId}`);
    }
  };

  return (
    <div
      className={`notif-card ${item.isRead ? "read" : ""}`}
      onClick={handleClick}
    >
      <div className="notif-left">
        <FaBell className="notif-icon" />

        <div className="notif-texts">
          <p className="notif-text">{item.text}</p>

          <span className="notif-date">
            {format(
              new Date(item.createdAt),
              "d MMMM yyyy, HH:mm",
              {
                locale: fr
              }
            )}
          </span>
        </div>
      </div>

      {!item.isRead && (
        <FaCheckCircle className="notif-check" />
      )}
    </div>
  );
}
