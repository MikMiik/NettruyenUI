import { Link } from "react-router-dom";
import "./EmptyState.scss";

const EmptyState = ({
  icon,
  title = "Không có dữ liệu",
  message = "Hiện tại chưa có nội dung để hiển thị.",
  actionText,
  actionLink,
  onAction
}) => {
  return (
    <div className="empty-state">
      <div className="empty-content">
        {icon ? (
          <div className="empty-icon">{icon}</div>
        ) : (
          <div className="empty-icon">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
              <path d="M11 8v6" />
              <path d="M8 11h6" />
            </svg>
          </div>
        )}
        <h3 className="empty-title">{title}</h3>
        <p className="empty-message">{message}</p>
        {(actionText && (actionLink || onAction)) && (
          <div className="empty-action">
            {actionLink ? (
              <Link to={actionLink} className="btn btn-primary">
                {actionText}
              </Link>
            ) : (
              <button onClick={onAction} className="btn btn-primary">
                {actionText}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
