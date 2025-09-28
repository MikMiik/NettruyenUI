import GenreBadge from "../GenreBadge/GenreBadge";
import FallbackImage from "../FallbackImage/FallbackImage";
import "./ComicCard.scss";
import { format } from "timeago.js";
import "@/utils/locale";
import { Link } from "react-router-dom";

const ComicCard = ({ comic, variant = "featured" }) => {
  return (
    <Link className={`comic-card ${variant}`} to={`/comics/${comic.slug}`}>
      <div className="comic-cover-container">
        <FallbackImage
          src={`${import.meta.env.VITE_API_URL}/${comic.thumbnail}`}
          alt={comic.name}
          className="comic-cover"
        />
        <div className="comic-overlay">
          {comic.status && (
            <span
              className={`status-badge ${
                comic.status === "Hoàn thành" ? "completed" : "ongoing"
              }`}
            >
              {comic.status}
            </span>
          )}
          {comic.ratingCount >= 0 && (
            <div className="rating">
              <span className="star">⭐</span>
              <span>{comic.ratingCount}</span>
            </div>
          )}
        </div>
      </div>
      <div className="comic-info">
        <h3 className="comic-title">{comic.name}</h3>
        <div className="comic-author">
          Tác giả: {comic.author?.name || "Đang cập nhật"}
        </div>
        {comic.genres && (
          <div className="comic-genres">
            {comic.genres.map((g) => (
              <GenreBadge key={g.name} genre={g.name} />
            ))}
          </div>
        )}
        {variant === "featured" && (
          <div className="comic-meta">
            {comic.viewCount >= 0 && (
              <span className="views">{comic.viewCount} lượt xem</span>
            )}
            {comic.updatedAt && (
              <span className="updated-at">
                {format(comic.updatedAt, "vi")}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ComicCard;
