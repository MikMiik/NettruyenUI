import FallbackImage from "../FallbackImage/FallbackImage";
import "./PageViewer.scss";

const PageViewer = ({ pages }) => (
  <div className="page-viewer">
    {pages.map((url) => (
      <FallbackImage
        key={url}
        src={`${import.meta.env.VITE_API_URL}/${url}`}
        alt={`Trang ${url}`}
        className="page-img"
      />
    ))}
  </div>
);

export default PageViewer;
