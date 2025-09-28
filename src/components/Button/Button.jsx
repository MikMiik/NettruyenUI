import "./Button.scss";

const Button = ({
  children,
  type = "button",
  onClick,
  className = "",
  disabled = false,
}) => (
  <button
    type={type}
    className={`btn ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

export default Button;
