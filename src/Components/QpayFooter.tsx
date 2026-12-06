import React from "react";
import "../Styles/QpayFooter.css";

interface QpayFooterProps {
  onContact: () => void;
}

const QpayFooter: React.FC<QpayFooterProps> = ({ onContact }) => {
  return (
    <footer className="qpay-footer">
      <span>Qpay © 2026</span>
      <span>Payments, simplified.</span>

      <button
        className="footer-contact-link"
        onClick={onContact}
      >
        Contact us ↗
      </button>
    </footer>
  );
};

export default QpayFooter;