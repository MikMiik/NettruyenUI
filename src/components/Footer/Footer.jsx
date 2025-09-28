import "./Footer.scss";

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <span>
        © {new Date().getFullYear()} NettruyenUI. All rights reserved.
      </span>
    </div>
  </footer>
);

export default Footer;
