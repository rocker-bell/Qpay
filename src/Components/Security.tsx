
import React from "react";
import "../Styles/Security.css";

const Security: React.FC = () => {
  return (
    <main className="qpay-security-page">

      <div className="qpay-security-heading">
        <span>SECURITY & CONTROL</span>

        <h1>
          Your wallet.
          <br />
          <strong>Your control.</strong>
        </h1>

        <p>
          Qpay uses wallet-based authorization and
          blockchain transactions to give users
          control over their payments.
        </p>
      </div>

      <div className="qpay-security-list">

        <article className="qpay-security-item">
          <span>01</span>
          <div>
            <h3>Wallet authorization</h3>
            <p>
              Transactions require approval from
              your connected wallet.
            </p>
          </div>
        </article>

        <article className="qpay-security-item">
          <span>02</span>
          <div>
            <h3>Network verification</h3>
            <p>
              Qpay checks that your wallet is connected
              to Aevum Testnet before submitting transactions.
            </p>
          </div>
        </article>

        <article className="qpay-security-item">
          <span>03</span>
          <div>
            <h3>Recipient verification</h3>
            <p>
              Transfers check that the recipient has
              a registered Qpay account.
            </p>
          </div>
        </article>

        <article className="qpay-security-item">
          <span>04</span>
          <div>
            <h3>On-chain transparency</h3>
            <p>
              Transaction hashes allow users to
              inspect blockchain activity.
            </p>
          </div>
        </article>

      </div>

    </main>
  );
};

export default Security;
