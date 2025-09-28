import { useEffect, useRef, useState } from "react";
import { useNavigate, Link, useSearchParams, Navigate } from "react-router-dom";
import Input from "@/components/Input/Input";
import { Button } from "@/components";
import "./Login.scss";
import * as yup from "yup";
import { login, verifyEmailToken } from "@/services/authService";
import { getCurrentUser } from "@/features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import loginSchema from "@/schemas/loginSchema";

const Login = () => {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [params] = useSearchParams();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: true,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState(null);

  const token = searchParams.get("token");

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    const verifyToken = async () => {
      try {
        const res = await verifyEmailToken(token);
        if (res.success) {
          setIsTokenValid(true);
          localStorage.setItem("token", res.data.accessToken);
          dispatch(getCurrentUser());
        } else {
          setIsTokenValid(false);
        }
      } catch (err) {
        console.error(err);
        setIsTokenValid(null);
      }
    };

    verifyToken();
  }, [token, dispatch]);

  useEffect(() => {
    const localToken = localStorage.getItem("token");
    if (!token && localToken) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, token]);

  const currentUser = useSelector((state) => state.auth.currentUser);

  if ((currentUser && localStorage.getItem("token")) || isTokenValid === true) {
    return <Navigate to={params.get("continue") || "/"} />;
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const validatedData = await loginSchema.validate(formData, {
        abortEarly: false,
      });
      if (validatedData) {
        const res = await login(formData);
        if (res.success) {
          setErrors({});
          localStorage.setItem("token", res.data.accessToken);
          localStorage.setItem("refreshToken", res.data.refreshToken || "");
          dispatch(getCurrentUser());
          navigate(params.get("continue") || "/");
        } else {
          setErrors({ submit: res.message || "Login error" });
        }
      }
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        err.inner.forEach((error) => {
          setErrors((prev) => ({
            ...prev,
            [error.path]: error.message,
          }));
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="login-page">
      <div className="login-card" ref={cardRef}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Quay lại
        </button>
        <h1>Đăng nhập</h1>
        <form onSubmit={handleSubmit} className="login-form" autoComplete="off">
          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            error={errors.email}
            placeholder="Email"
            required
          />
          <Input
            label="Mật khẩu"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            placeholder="Mật khẩu"
            required
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              margin: "8px 0 16px 0",
            }}
          >
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              style={{ marginRight: 8 }}
            />
            <label
              htmlFor="rememberMe"
              style={{ fontSize: 14, cursor: "pointer" }}
            >
              Ghi nhớ đăng nhập
            </label>
          </div>
          {errors.submit && <div className="field-error">{errors.submit}</div>}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </form>
        <div className="login-helper">
          <span>Bạn chưa có tài khoản?</span>
          <Link to="/register">Đăng ký ngay</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
