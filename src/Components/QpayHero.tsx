
// import React from "react";
// // import "../Styles/QpayHero.css";

// interface QpayHeroProps {
//   onGetStarted: () => void;
//   onExplore: () => void;
// }

// const QpayHero: React.FC<QpayHeroProps> = ({
//   onGetStarted,
//   onExplore,
// }) => {
//   return (
//     <>
//       <section className="qpay-hero">

//         <div className="hero-content">

//           <div className="hero-label">
//             <span className="status-dot" />
//             SIMPLE. FAST. SECURE.
//           </div>

//           <h1>
//             Money moves.
//             <br />
//             <span>Without limits.</span>
//           </h1>

//           <p>
//             A simpler way to send, receive and manage
//             your money. Welcome to a new way of paying.
//           </p>

//           <div className="hero-buttons">
//             <button
//               className="primary-btn"
//               onClick={onGetStarted}
//             >
//               Get started <span>↗</span>
//             </button>

//             <button
//               className="secondary-btn"
//               onClick={onExplore}
//             >
//               Explore Qpay
//             </button>
//           </div>

//           <div className="hero-trust">
//             <span className="trust-icon">✦</span>
//             Payments made simple.
//           </div>

//         </div>

//         {/* Keep your existing dashboard preview here */}
//         <div className="hero-visual">

//           <div className="visual-glow" />

//           <div className="dashboard-card">
//             {/* Move your existing dashboard-card contents here */}
//           </div>

//           <div className="floating-tag">
//             <span>✦</span> Fast payments
//           </div>

//         </div>

//       </section>

//       <section className="qpay-bottom">
//         <div>
//           <span className="bottom-number">01</span>
//           <h3>Instant transfers</h3>
//           <p>Move money with ease.</p>
//         </div>

//         <div>
//           <span className="bottom-number">02</span>
//           <h3>Simple payments</h3>
//           <p>Less friction, more freedom.</p>
//         </div>

//         <div>
//           <span className="bottom-number">03</span>
//           <h3>Built for everyone</h3>
//           <p>Your money, your control.</p>
//         </div>
//       </section>
//     </>
//   );
// };

// export default QpayHero;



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

        {/* ANIMATED DASHBOARD PREVIEW */}
        <div className="hero-visual">

          <div className="visual-glow" />

          <div className="dashboard-card transaction-preview">

            <div className="preview-header">
              <div>
                <span className="preview-label">
                  QPAY WALLET
                </span>

                <div className="preview-title">
                  Transaction activity
                </div>
              </div>

              <span className="live-indicator">
                <i />
                LIVE
              </span>
            </div>

            <div className="preview-balance">
              <span>Available balance</span>

              <div>
                $tsud8 <strong>2,450</strong><small>.00</small>
              </div>

              <span className="balance-change">
                ↗ Wallet overview
              </span>
            </div>

            <div className="preview-divider" />

            <div className="preview-transactions-heading">
              Recent activity
              <span>DEMO</span>
            </div>

            <div className="animated-transactions">

              {/* DEPOSIT */}
              <div className="preview-transaction deposit">
                <div className="preview-transaction-icon deposit-icon">
                  ↓
                </div>

                <div className="preview-transaction-info">
                  <strong>Deposit</strong>
                  <small>Wallet funding</small>
                </div>

                <div className="preview-transaction-amount">
                  <strong>+$tsud8 250.00</strong>
                  <small>Completed</small>
                </div>
              </div>

              {/* SEND */}
              <div className="preview-transaction send">
                <div className="preview-transaction-icon send-icon">
                  ↗
                </div>

                <div className="preview-transaction-info">
                  <strong>Send payment</strong>
                  <small>To 0x84...A921</small>
                </div>

                <div className="preview-transaction-amount">
                  <strong>-$tsud8 75.00</strong>
                  <small>Completed</small>
                </div>
              </div>

              {/* WITHDRAW */}
              <div className="preview-transaction withdraw">
                <div className="preview-transaction-icon withdraw-icon">
                  ↑
                </div>

                <div className="preview-transaction-info">
                  <strong>Withdraw</strong>
                  <small>Wallet transfer</small>
                </div>

                <div className="preview-transaction-amount">
                  <strong>-$tsud8 40.00</strong>
                  <small>Completed</small>
                </div>
              </div>

            </div>

            <div className="preview-footer">
              <span className="footer-pulse" />
              Powered by QPay blockchain
            </div>

          </div>

          <div className="floating-confirmation">
            <span>✓</span>
            Transaction confirmed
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
