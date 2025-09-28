import "./EmptyState.scss";

const EmptyState = ({ text = "Không có dữ liệu", icon = null }) => (
  <div className="empty-state">
    {icon && <div className="empty-icon">{icon}</div>}
    <p className="empty-text">{text}</p>
  </div>
);

export default EmptyState;
