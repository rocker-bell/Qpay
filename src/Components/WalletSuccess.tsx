
import React from "react";
import "../Styles/WalletSuccess.css";

interface WalletSuccessProps {
  address: string;
  onDisconnect: () => void;
}

const WalletSuccess: React.FC<WalletSuccessProps> = ({
  address,
  onDisconnect,
}) => {
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      console.error("Could not copy wallet address.");
    }
  };

  return (
    <main className="success-page">

      {/* HEADER */}
      <header className="success-header">
        <div className="qpay-logo">
          Q<span>pay</span>
          <div className="logo-dot" />
        </div>

        <div className="success-header-right">
          <span className="connected-status">
            <span /> Connected
          </span>

          <button
            className="disconnect-btn"
            onClick={onDisconnect}
          >
            Disconnect
          </button>
        </div>
      </header>

      {/* WELCOME */}
      <section className="success-welcome">
        <div className="success-badge">
          <span>✓</span> WALLET CONNECTED
        </div>

        <h1>
          Welcome to <span>Qpay.</span>
        </h1>

        <p>
          Your wallet is connected. You're ready to explore Qpay.
        </p>
      </section>

      {/* ACCOUNT */}
      <section className="account-card">
        <div className="account-card-top">
          <span>YOUR WALLET</span>
          <span className="account-network">
            Ethereum wallet
          </span>
        </div>

        <div className="account-address">
          <span>{address}</span>

          <button onClick={copyAddress}>
            Copy ↗
          </button>
        </div>

        <div className="account-divider" />

        <div className="account-card-bottom">
          <div>
            <small>ACCOUNT STATUS</small>
            <strong className="active-status">
              ● Active
            </strong>
          </div>

          <div>
            <small>NETWORK</small>
            <strong>Aevum Testnet</strong>
          </div>

          <div>
            <small>CHAIN ID</small>
            <strong>44005</strong>
          </div>
        </div>
      </section>

      {/* BALANCE */}
      <section className="success-balance">
        <div className="section-heading">
          <div>
            <small>OVERVIEW</small>
            <h2>Your balance</h2>
          </div>

          <span className="mock-label">DEMO DATA</span>
        </div>

        <div className="balance-panel">
          <div>
            <span>AVAILABLE BALANCE</span>
            <h2>1,250.00 <small>tUSD8</small></h2>
            <p>Mock balance · Not live blockchain data</p>
          </div>

          <div className="balance-symbol">Q</div>
        </div>
      </section>

      {/* OPERATIONS */}
      <section className="success-operations">
        <div className="section-heading">
          <div>
            <small>QUICK ACTIONS</small>
            <h2>What would you like to do?</h2>
          </div>
        </div>

        <div className="operation-grid">
          <button
            className="operation-card"
            onClick={() => alert("Send operation coming soon.")}
          >
            <span className="operation-icon gold">↗</span>
            <strong>Send money</strong>
            <small>Transfer tUSD8</small>
          </button>

          <button
            className="operation-card"
            onClick={() => alert("Receive operation coming soon.")}
          >
            <span className="operation-icon blue">↓</span>
            <strong>Receive money</strong>
            <small>Get paid in tUSD8</small>
          </button>

          <button
            className="operation-card"
            onClick={() => alert("Transaction history coming soon.")}
          >
            <span className="operation-icon purple">↻</span>
            <strong>Transactions</strong>
            <small>View your activity</small>
          </button>
        </div>
      </section>

      {/* RECENT ACTIVITY */}
      <section className="success-activity">
        <div className="section-heading">
          <div>
            <small>HISTORY</small>
            <h2>Recent activity</h2>
          </div>
          <span className="mock-label">SAMPLE</span>
        </div>

        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon received">↓</div>
            <div className="activity-info">
              <strong>Payment received</strong>
              <small>Sample transaction</small>
            </div>
            <strong className="activity-positive">
              +120.00 tUSD8
            </strong>
          </div>

          <div className="activity-item">
            <div className="activity-icon sent">↗</div>
            <div className="activity-info">
              <strong>Payment sent</strong>
              <small>Sample transaction</small>
            </div>
            <strong className="activity-negative">
              -45.00 tUSD8
            </strong>
          </div>

          <div className="activity-item">
            <div className="activity-icon received">↓</div>
            <div className="activity-info">
              <strong>Payment received</strong>
              <small>Sample transaction</small>
            </div>
            <strong className="activity-positive">
              +300.00 tUSD8
            </strong>
          </div>
        </div>
      </section>

      <footer className="success-footer">
        <span>Qpay © 2026</span>
        <span>Payments, simplified.</span>
      </footer>

    </main>
  );
};

export default WalletSuccess;
