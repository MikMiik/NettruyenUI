import "./Loading.scss";

const Loading = ({ text = "", fullscreen = false }) => {
  return fullscreen ? (
    <div className="loading-fullscreen">
      <div className="loading-spinner"></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  ) : (
    <div className="loading">
      <div className="loading-spinner"></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default Loading;
