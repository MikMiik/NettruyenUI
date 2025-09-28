import { Outlet } from "react-router-dom";
import { Header, Footer } from "../../components";
import "./AppLayout.scss";

const AppLayout = () => (
  <div className="app-layout">
    <Header />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default AppLayout;
