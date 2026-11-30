
import React from "react";
import "../Styles/Features.css";

const Features: React.FC = () => {
  return (
    <main className="qpay-features-page">

      <div className="qpay-features-heading">
        <span>WHAT YOU CAN DO</span>
        <h1>Payments built around you.</h1>
        <p>
          Everything you need to manage and move
          digital payments on Aevum.
        </p>
      </div>

      <div className="qpay-features-grid">

        <article className="qpay-feature-card">
          <span>↗</span>
          <h3>Instant transfers</h3>
          <p>
            Send TQDAY to other registered Qpay users
            through your UserAccount.
          </p>
        </article>

        <article className="qpay-feature-card">
          <span>↓</span>
          <h3>Easy deposits</h3>
          <p>
            Deposit native TQDAY into your Qpay account
            directly from your connected wallet.
          </p>
        </article>

        <article className="qpay-feature-card">
          <span>↑</span>
          <h3>Simple withdrawals</h3>
          <p>
            Withdraw your available balance back
            to your connected wallet.
          </p>
        </article>

        <article className="qpay-feature-card">
          <span>◈</span>
          <h3>Blockchain history</h3>
          <p>
            Track deposits, withdrawals and transfers
            through blockchain transactions.
          </p>
        </article>

      </div>

    </main>
  );
};

export default Features;
