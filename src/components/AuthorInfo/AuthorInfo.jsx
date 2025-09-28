import "./AuthorInfo.scss";

const AuthorInfo = ({ author }) => (
  <div className="author-info">
    <span>
      Tác giả: <b>{author}</b>
    </span>
  </div>
);

export default AuthorInfo;
