import React from "react";
import CommentItem from "../CommentItem/CommentItem";
import styles from "./CommentSection.module.scss";

const CommentSection = ({
  comments = [],
  count = 0,
  comicId,
  isAuthenticated,
}) => {
  return (
    <div className={styles.commentSection}>
      <h3 className={styles.title}>Bình luận ({count})</h3>
      <div className={styles.commentList}>
        {comments.length === 0 ? (
          <div className={styles.empty}>Chưa có bình luận nào.</div>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </div>
      {/* Form nhập bình luận */}
      <div className={styles.commentForm}>
        {isAuthenticated ? (
          <textarea
            className={styles.input}
            placeholder="Nhập bình luận của bạn..."
          />
        ) : (
          <div className={styles.loginPrompt}>
            Vui lòng đăng nhập để bình luận.
          </div>
        )}
        <button className={styles.submitBtn} disabled={!isAuthenticated}>
          Gửi
        </button>
      </div>
    </div>
  );
};

export default CommentSection;
