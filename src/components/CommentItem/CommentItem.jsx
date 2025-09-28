import React from "react";
import styles from "./CommentItem.module.scss";

const CommentItem = ({ comment }) => {
  return (
    <div className={styles.commentItem} id={"comment-" + comment.id}>
      <div className={styles.avatar}>
        <img
          src={comment.user?.avatar || "/default-avatar.png"}
          alt={comment.user?.name || "User"}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.header}>
          <span className={styles.username}>
            {comment.user?.name || "Ẩn danh"}
          </span>
          <span className={styles.time}>{comment.createdAt}</span>
        </div>
        <div className={styles.content}>{comment.content}</div>
      </div>
    </div>
  );
};

export default CommentItem;
