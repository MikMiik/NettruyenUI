import React, { useEffect, useState } from "react";
import ChapterList from "../../components/ChapterList/ChapterList";
import GenreBadge from "../../components/GenreBadge/GenreBadge";
import FallbackImage from "../../components/FallbackImage/FallbackImage";
import CommentSection from "../../components/CommentSection/CommentSection";
import "./ComicDetail.scss";
import { Link, useParams } from "react-router-dom";
import { useCurrentUser } from "@/utils/useCurrentUser";
import { useGetComicDetailQuery } from "@/features/comicApi";

// Sample comments data
const comments = [
  {
    id: 1,
    user: { name: "MikMiik", avatar: "https://i.imgur.com/5.jpg" },
    content: "Truyện rất hay, mong ra chap mới!",
    createdAt: "1 giờ trước",
  },
  {
    id: 2,
    user: { name: "Ẩn danh" },
    content: "Cốt truyện hấp dẫn quá.",
    createdAt: "2 giờ trước",
  },
];

const ComicDetail = () => {
  const { slug } = useParams();
  const currentUser = useCurrentUser();
  const isAuthenticated = Boolean(currentUser);

  const { data: { comic, relatedComics } = {}, isSuccess: isSuccessComic } =
    useGetComicDetailQuery(slug, {
      refetchOnMountOrArgChange: true,
    });

  // Like state
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  // Set initial like count when comic loads
  useEffect(() => {
    if (comic) {
      setLikeCount(comic.ratingCount || 0);
    }
  }, [comic]);

  const handleLikeComic = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
      // TODO: Call API to like comic here if needed
    } else {
      setLiked(false);
      setLikeCount((prev) => (prev > 0 ? prev - 1 : 0));
      // TODO: Call API to unlike comic here if needed
    }
  };

  if (isSuccessComic) {
    return (
      <div className="comic-detail container">
        <div className="main-detail-layout">
          <div className="main-content">
            <div className="detail-header">
              <FallbackImage
                src={`${import.meta.env.VITE_API_URL}/${comic.thumbnail}`}
                alt={comic.name}
                className="cover"
              />
              <div className="info">
                <h1>{comic.name}</h1>
                <div className="meta-row">
                  <span className="meta-label">Tác giả :</span>
                  <span className="meta-value status">
                    {comic.author || "Đang Cập Nhật"}
                  </span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Tình trạng :</span>
                  <span className="meta-value status">{comic.status}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Thể loại :</span>
                  <span className="meta-value genres">
                    {comic.genres.map((g) => (
                      <GenreBadge key={g.name} genre={g.name} />
                    ))}
                  </span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Lượt xem :</span>
                  <span className="meta-value views">
                    <span role="img" aria-label="views">
                      👁️
                    </span>{" "}
                    {comic.viewCount}
                  </span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Lượt thích :</span>
                  <span className="meta-value likes">
                    <button
                      onClick={handleLikeComic}
                      className="like-btn"
                      aria-label={liked ? "Bỏ thích" : "Thích"}
                    >
                      <span
                        className={`star-icon${liked ? " liked" : ""}`}
                        role="img"
                        aria-label="star"
                      >
                        ★
                      </span>
                    </button>
                    <span className="like-count">{likeCount}</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="description-block">
              <div className="desc-label">Nội dung truyện</div>
              <p className="description">{comic.content}</p>
            </div>
            <ChapterList chapters={comic.pages || []} comicSlug={comic.slug} />
            {/* Bình luận */}
            <CommentSection
              comments={comments}
              count={comments.length}
              comicId={comic.id}
              isAuthenticated={isAuthenticated}
            />
          </div>
          <aside className="related-sidebar">
            <h3>Các truyện liên quan</h3>
            <div className="related-list">
              {relatedComics.map((rel) => (
                <Link
                  to={`/comics/${rel.slug}`}
                  className="comic-card related-card"
                  key={rel.id}
                >
                  <div className="comic-cover-container">
                    <FallbackImage
                      src={`${import.meta.env.VITE_API_URL}/${rel.thumbnail}`}
                      alt={rel.name}
                      className="comic-cover"
                    />
                  </div>
                  <div className="comic-info">
                    <div className="comic-title">{rel.name}</div>
                    <div className="comic-meta">
                      <div>
                        <span className="meta-label">Tác giả: </span>
                        <span className="meta-value ">
                          {rel.author?.name || "Đang Cập Nhật"}
                        </span>
                      </div>

                      <span className="views">{rel.viewCount} lượt xem</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    );
  }
};

export default ComicDetail;
