import React from "react";

interface BalanceSectionProps {
  crdtBalance: string;
  accountBalance: string;
  tusdBalance: string;
  internalCrdtBalance: string;
  internalTusdBalance: string;
  loadingBalance: boolean;
  balanceError: string;
  onRefresh: () => void;
}

export const BalanceSection: React.FC<BalanceSectionProps> = ({
  crdtBalance,
  accountBalance,
  tusdBalance,
  internalCrdtBalance,
  internalTusdBalance,
  loadingBalance,
  balanceError,
  onRefresh,
}) => {
  const display = (value: string) =>
    loadingBalance ? "Loading..." : value;

  const assets = [
    {
      id: "crdt-wallet",
      name: "CRDT",
      description: "Available in connected wallet",
      value: crdtBalance,
      symbol: "C",
      location: "WALLET",
      color: "gold",
    },
    {
      id: "crdt-account",
      name: "CRDT",
      description: "Deposited into your QPay UserAccount",
      value: internalCrdtBalance,
      symbol: "C",
      location: "USERACCOUNT",
      color: "gold",
    },
    {
      id: "qpay-account",
      name: "QPAY",
      description: "Native tQDAY deposited into your UserAccount",
      value: accountBalance,
      symbol: "Q",
      location: "USERACCOUNT",
      color: "primary",
    },
    {
      id: "tusd-wallet",
      name: "tUSDT8",
      description: "Available in connected wallet",
      value: tusdBalance,
      symbol: "T",
      location: "WALLET",
      color: "green",
    },
    {
      id: "tusd-account",
      name: "tUSDT8",
      description: "Deposited into your QPay UserAccount",
      value: internalTusdBalance,
      symbol: "T",
      location: "USERACCOUNT",
      color: "green",
    },
  ];

  return (
    <section className="success-balance">

      {/* SECTION HEADER */}
      <div className="section-heading balance-section-heading">
        <div>
          <small>PORTFOLIO</small>
          <h2>Your assets</h2>
          <p>Manage your wallet and account balances.</p>
        </div>

        <button
          className="balance-refresh-btn"
          onClick={onRefresh}
          disabled={loadingBalance}
        >
          <span className={loadingBalance ? "refresh-spinning" : ""}>
            ↻
          </span>
          {loadingBalance ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ERROR */}
      {balanceError && (
        <div className="wallet-error">
          {balanceError}
        </div>
      )}

      {/* ASSET OVERVIEW */}
      <div className="balance-overview">

        <div className="balance-overview-info">
          <div className="balance-overview-icon">
            Q
          </div>

          <div>
            <span>QPAY WALLET</span>
            <strong>Multi-asset portfolio</strong>
            <small>
              Your digital assets, all in one place.
            </small>
          </div>
        </div>

        <div className="balance-overview-status">
          <span className="balance-status-dot" />
          Blockchain connected
        </div>

      </div>

      {/* ASSET GRID */}
      <div className="balance-assets-grid">

        {assets.map((asset) => (
          <article
            className={`balance-asset-card ${asset.color}`}
            key={asset.id}
          >

            <div className="balance-asset-top">

              <div className={`balance-asset-icon ${asset.color}`}>
                {asset.symbol}
              </div>

              <span className="balance-asset-location">
                {asset.location === "WALLET"
                  ? "EXTERNAL WALLET"
                  : "QPAY ACCOUNT"}
              </span>

            </div>

            <div className="balance-asset-details">

              <span className="balance-asset-name">
                {asset.name}
              </span>

              <h3>
                {display(asset.value)}
                {!loadingBalance && (
                  <small>{asset.name}</small>
                )}
              </h3>

              <p>{asset.description}</p>

            </div>

            <div className="balance-asset-bottom">
              <span>
                {asset.location === "WALLET"
                  ? "Wallet balance"
                  : "Internal balance"}
              </span>

              <span className="balance-asset-arrow">
                ↗
              </span>
            </div>

          </article>
        ))}

      </div>

      <div className="balance-disclaimer">
        <span>ⓘ</span>
        Balances are retrieved directly from the QDay Aevum Testnet.
      </div>

    </section>
  );
};
