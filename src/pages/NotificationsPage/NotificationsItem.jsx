import { FaBell, FaCheckCircle } from "react-icons/fa";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import "./NotificationsPage.scss";

export default function NotificationItem({ item, onRead }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // 1️⃣ отмечаем как прочитанное
    if (!item.isRead) {
      onRead(item.id);
    }

    // 2️⃣ навигация по типу уведомления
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
            {format(new Date(item.createdAt), "d MMMM yyyy, HH:mm", {
              locale: ru
            })}
          </span>
        </div>
      </div>

      {!item.isRead && <FaCheckCircle className="notif-check" />}
    </div>
  );
}
