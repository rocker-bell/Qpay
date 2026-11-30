
import React from "react";
// import "../Styles/QpayHero.css";

interface QpayHeroProps {
  onGetStarted: () => void;
  onExplore: () => void;
}

const QpayHero: React.FC<QpayHeroProps> = ({
  onGetStarted,
  onExplore,
}) => {
  return (
    <>
      <section className="qpay-hero">

        <div className="hero-content">

          <div className="hero-label">
            <span className="status-dot" />
            SIMPLE. FAST. SECURE.
          </div>

          <h1>
            Money moves.
            <br />
            <span>Without limits.</span>
          </h1>

          <p>
            A simpler way to send, receive and manage
            your money. Welcome to a new way of paying.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={onGetStarted}
            >
              Get started <span>↗</span>
            </button>

            <button
              className="secondary-btn"
              onClick={onExplore}
            >
              Explore Qpay
            </button>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✦</span>
            Payments made simple.
          </div>

        </div>

        {/* Keep your existing dashboard preview here */}
        <div className="hero-visual">

          <div className="visual-glow" />

          <div className="dashboard-card">
            {/* Move your existing dashboard-card contents here */}
          </div>

          <div className="floating-tag">
            <span>✦</span> Fast payments
          </div>

        </div>

      </section>

      <section className="qpay-bottom">
        <div>
          <span className="bottom-number">01</span>
          <h3>Instant transfers</h3>
          <p>Move money with ease.</p>
        </div>

        <div>
          <span className="bottom-number">02</span>
          <h3>Simple payments</h3>
          <p>Less friction, more freedom.</p>
        </div>

        <div>
          <span className="bottom-number">03</span>
          <h3>Built for everyone</h3>
          <p>Your money, your control.</p>
        </div>
      </section>
    </>
  );
};

export default QpayHero;
