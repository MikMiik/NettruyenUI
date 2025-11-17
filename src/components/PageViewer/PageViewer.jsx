import FallbackImage from "../FallbackImage/FallbackImage";
import EmptyState from "../EmptyState/EmptyState";
import "./PageViewer.scss";

const PageViewer = ({ pages }) => {
  // Validate pages prop
  if (!pages || !Array.isArray(pages)) {
    return (
      <EmptyState
        icon="📄"
        title="Không có trang nào"
        message="Chương này không có trang nào để hiển thị."
      />
    );
  }

  if (pages.length === 0) {
    return (
      <EmptyState
        icon="📄"
        title="Chương trống"
        message="Chương này chưa có nội dung."
      />
    );
  }

  return (
    <div className="page-viewer">
      {pages.map((url, index) => (
        <div key={`${url}-${index}`} className="page-container">
          <FallbackImage
            src={`${import.meta.env.VITE_API_URL}/${url}`}
            alt={`Trang ${index + 1}`}
            className="page-img"
          />
          <div className="page-number">Trang {index + 1} / {pages.length}</div>
        </div>
      ))}
    </div>
  );
};

export default PageViewer;
