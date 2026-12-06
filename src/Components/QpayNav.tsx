
import React from "react";
import "../Styles/QpayNav.css";

export type Page = "home" | "features" | "about" | "security" | "contact"  | "track";

interface QpayNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogin: () => void;
  onRegister: () => void;
}

const QpayNav: React.FC<QpayNavProps> = ({
  currentPage,
  onNavigate,
  onLogin,
  onRegister,
}) => {
  const navItems: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "Features", page: "features" },
    { label: "About", page: "about" },
    { label: "Security", page: "security" },
    
  ];

  return (
    <header className="qpay-header">

      <button
        className="qpay-logo"
        onClick={() => onNavigate("home")}
      >
        Q<span>pay</span>
        <div className="logo-dot" />
      </button>

      <nav className="qpay-nav">
        {navItems.map((item) => (
          <button
            key={item.page}
            className={`qpay-nav-link ${
              currentPage === item.page ? "active" : ""
            }`}
            onClick={() => onNavigate(item.page)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="qpay-actions">
        <button className="login-btn" onClick={onLogin}>
          Log in
        </button>

        <button className="signup-btn" onClick={onRegister}>
          Create account <span>↗</span>
        </button>
      </div>

    </header>
  );
};

export default QpayNav;
