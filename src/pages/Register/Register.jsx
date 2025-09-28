import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import "./Register.scss";
import Input from "@/components/Input/Input";
import { Button } from "@/components";
import registerSchema from "@/schemas/registerSchema";
import { register } from "@/services/authService";

const Register = () => {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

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
    console.log(errors);

    try {
      const validatedData = await registerSchema.validate(formData, {
        abortEarly: false,
      });
      if (validatedData) {
        const res = await register(formData, { withCredentials: true });
        if (!res.success) {
          setErrors(() => ({
            submit: res.message,
          }));
        } else {
          navigate("/login", {
            replace: true,
            state: {
              message: res.data.message,
            },
          });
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

  // Password strength logic giống Blogk
  const getPasswordStrength = () => {
    const { password } = formData;
    if (!password) return { strength: 0, label: "" };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    const labels = ["", "Yếu", "Trung bình", "Tốt", "Mạnh", "Rất mạnh"];
    const colors = ["", "#ef4444", "#f59e0b", "#10b981", "#059669", "#047857"];

    return {
      strength: Math.min(strength, 5),
      label: labels[Math.min(strength, 5)],
      color: colors[Math.min(strength, 5)],
    };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="register-page">
      <div className="register-card" ref={cardRef}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Quay lại
        </button>
        <h1>Đăng ký</h1>
        <form
          onSubmit={handleSubmit}
          className="register-form"
          autoComplete="off"
        >
          <Input
            label="Tên người dùng"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            error={errors.name}
            placeholder="Tên người dùng"
            required
          />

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
          {formData.password && (
            <div
              className="password-strength"
              style={{
                marginTop: 4,
                fontSize: 13,
                color: passwordStrength.color,
              }}
            >
              <div
                style={{
                  background: "#e5e7eb",
                  height: 6,
                  borderRadius: 4,
                  marginBottom: 2,
                  width: "100%",
                }}
              >
                <div
                  style={{
                    width: `${(passwordStrength.strength / 5) * 100}%`,
                    height: 6,
                    background: passwordStrength.color,
                    borderRadius: 4,
                    transition: "width 0.3s",
                  }}
                />
              </div>
              <span>{passwordStrength.label}</span>
            </div>
          )}

          <Input
            label="Xác nhận mật khẩu"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            error={errors.confirmPassword}
            placeholder="Xác nhận mật khẩu"
            required
          />

          {errors.submit && <div className="field-error">{errors.submit}</div>}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Đang đăng ký..." : "Đăng ký"}
          </Button>
        </form>
        <div className="register-helper">
          <span>Đã có tài khoản?</span>
          <a href="/login">Đăng nhập</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
