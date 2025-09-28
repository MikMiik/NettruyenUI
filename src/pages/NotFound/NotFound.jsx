import "./NotFound.scss";

const NotFound = () => (
  <div className="notfound-page">
    <div className="notfound-icon">
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="40" cy="40" r="40" fill="#e3f0ff" />
        <path
          d="M28 50c2-4 6-6 12-6s10 2 12 6"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <ellipse cx="30" cy="36" rx="3" ry="4" fill="#3b82f6" />
        <ellipse cx="50" cy="36" rx="3" ry="4" fill="#3b82f6" />
      </svg>
    </div>
    <h1>404</h1>
    <p>Trang bạn tìm kiếm không tồn tại hoặc đã bị di chuyển.</p>
    <a className="notfound-home-btn" href="/">
      Quay về trang chủ
    </a>
  </div>
);

export default NotFound;
