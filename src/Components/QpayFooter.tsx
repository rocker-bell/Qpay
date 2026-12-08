import React from "react";
import "../Styles/QpayFooter.css";

interface QpayFooterProps {
  onContact: () => void;
  onTrackRequest: () => void
}

const QpayFooter: React.FC<QpayFooterProps> = ({ onContact, onTrackRequest }) => {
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
       <button
          className="footer-contact-link"
          onClick={onTrackRequest}
        >
          Track request ↗
        </button>
    </footer>
  );
};

export default QpayFooter;