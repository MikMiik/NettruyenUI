import { useNavigate } from "react-router-dom";
import "./ErrorMessage.scss";

const ErrorMessage = ({ 
  title = "Đã có lỗi xảy ra", 
  message = "Không thể tải dữ liệu. Vui lòng thử lại sau.",
  showRetry = true,
  onRetry,
  showBackHome = true
}) => {
  const navigate = useNavigate();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <div className="error-message">
      <div className="error-content">
        <div className="error-icon">
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h2 className="error-title">{title}</h2>
        <p className="error-description">{message}</p>
        <div className="error-actions">
          {showRetry && (
            <button className="btn btn-primary" onClick={handleRetry}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 4 23 10 17 10" />
                <polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              Thử lại
            </button>
          )}
          {showBackHome && (
            <button className="btn btn-secondary" onClick={handleBackHome}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Về trang chủ
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;

