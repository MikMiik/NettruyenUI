import "./Header.scss";

import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import NotificationDropdown from "../NotificationDropdown/NotificationDropdown";
import { useSelector, useDispatch } from "react-redux";
import { removeCurrentUser } from "@/features/auth/authSlice";
import { logout } from "@/services/authService";

const Header = () => {
  const currentUser = useSelector((state) => state.auth?.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(
    currentUser?.notifications || []
  );

  const notifRef = useRef(null);
  const notifBtnRef = useRef(null);
  const userDropdownRef = useRef(null);
  const userBtnRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    if (!notifOpen) return;
    function handleClickOutside(event) {
      if (
        notifRef.current &&
        !notifRef.current.contains(event.target) &&
        notifBtnRef.current &&
        !notifBtnRef.current.contains(event.target)
      ) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notifOpen]);

  useEffect(() => {
    if (!dropdownOpen) return;
    function handleClickOutside(event) {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target) &&
        userBtnRef.current &&
        !userBtnRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleClickOutside(event) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      await logout({ refreshToken });
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
    } else {
      localStorage.removeItem("token");
    }
    if (dispatch && typeof dispatch === "function") {
      dispatch(removeCurrentUser());
    }
    setDropdownOpen(false);
    setNotifOpen(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          NettruyenUI
        </Link>

        {/* Mobile menu toggle button */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation */}
        <nav
          ref={mobileMenuRef}
          className={`nav${mobileMenuOpen ? " mobile-open" : ""}`}
          style={{ alignItems: "center", gap: "1.2rem" }}
        >
          {/* Thông báo */}
          {currentUser ? (
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                className="nav-item"
                id="notification-btn"
                ref={notifBtnRef}
                style={{
                  background: "none",
                  boxShadow: "none",
                  padding: "0.5rem 1rem",
                }}
                onClick={() => setNotifOpen((v) => !v)}
              >
                <span className="nav-icon" role="img" aria-label="notification">
                  🔔
                </span>
                <span className="nav-label">Thông báo</span>
                <span
                  style={{
                    background: "red",
                    color: "#fff",
                    borderRadius: "50%",
                    fontSize: 12,
                    padding: "0 6px",
                    marginLeft: 6,
                    display: notifications.length > 0 ? "inline-block" : "none",
                  }}
                >
                  {notifications.length}
                </span>
              </button>
              {notifOpen && (
                <div
                  ref={notifRef}
                  style={{
                    position: "absolute",
                    left: "-100%",
                    top: "80%",
                    zIndex: 10,
                  }}
                >
                  <NotificationDropdown
                    notifications={notifications}
                    unreadCount={notifications.length}
                    isOpen={notifOpen}
                    onToggle={() => setNotifOpen(false)}
                  />
                </div>
              )}
            </div>
          ) : null}
          {/* User menu hoặc Auth actions */}
          {currentUser ? (
            <div style={{ position: "relative" }}>
              <button
                className="nav-item"
                ref={userBtnRef}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "none",
                  boxShadow: "none",
                  padding: "0.5rem 1rem",
                }}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <img
                  src={
                    currentUser.avatar ||
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz96lltKDWQDeWpEaSJPDI69DSzjTzW_rHCQ&s"
                  }
                  alt="avatar"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    marginRight: 8,
                    objectFit: "cover",
                  }}
                />
                <span className="nav-label user-name">
                  {currentUser.name || ""}
                </span>
                <span style={{ fontSize: 14, marginLeft: 4, color: "#333" }}>
                  ▼
                </span>
              </button>
              <div
                ref={userDropdownRef}
                className={`user-dropdown${dropdownOpen ? " open" : ""}`}
                style={{
                  position: "absolute",
                  right: 0,
                  top: "110%",
                  background: "#fff",
                  color: "#222",
                  borderRadius: 8,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
                  minWidth: 160,
                  zIndex: 20,
                  pointerEvents: dropdownOpen ? "auto" : "none",
                }}
                aria-hidden={!dropdownOpen}
              >
                <Link
                  to="/profile"
                  style={{
                    display: "block",
                    padding: "10px 18px",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                  onClick={closeMobileMenu}
                >
                  Trang cá nhân
                </Link>
                <Link
                  to="/settings"
                  style={{
                    display: "block",
                    padding: "10px 18px",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                  onClick={closeMobileMenu}
                >
                  Cài đặt
                </Link>
                <button
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "10px 18px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    color: "#e74c3c",
                    cursor: "pointer",
                  }}
                  onClick={handleLogout}
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons" style={{ display: "flex", gap: 8 }}>
              <Link
                to="/login"
                className="nav-item"
                style={{ fontWeight: 600 }}
                onClick={closeMobileMenu}
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="nav-item"
                style={{ fontWeight: 600 }}
                onClick={closeMobileMenu}
              >
                Đăng ký
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
