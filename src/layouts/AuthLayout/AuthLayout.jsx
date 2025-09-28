import { Outlet } from "react-router-dom";
import "./AuthLayout.scss";

const AuthLayout = () => (
  <div className="auth-layout">
    <main className="main-content">
      <Outlet />
    </main>
  </div>
);

export default AuthLayout;
