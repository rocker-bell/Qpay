import React, { useState } from "react";
import { formatUnits } from "viem";
import type { AccountTransaction } from "../../types/wallet.types";

import ActivityModal from "./ActivityModal";

import "../../Styles/ActivityModal.css";

const EXPLORER_TX_BASE_URL =
  "https://explorer-test.qday.info/tx";

interface ActivitySectionProps {
  transactions: AccountTransaction[];
  loadingTransactions: boolean;
  transactionHistoryError: string;
  onRefresh: () => void;
}

const TRANSACTION_TITLES: Record<string, string> = {
  received: "QPAY received",
  sent: "QPAY sent",
  deposit: "QPAY deposit",
  withdraw: "QPAY withdrawal",
  tokenDeposit: "Token deposit",
  tokenWithdraw: "Token withdrawal",
  tokenReceived: "Token received",
  tokenSent: "Token sent",
};

const isIncoming = (type: string) =>
  ["received", "deposit", "tokenDeposit", "tokenReceived"].includes(type);

const formatAmount = (tx: AccountTransaction) =>
  Number(formatUnits(tx.amount, tx.decimals)).toLocaleString("en-US", {
    maximumFractionDigits: tx.asset === "TUSD8" ? 2 : 6,
  });

const getCounterpartyLabel = (tx: AccountTransaction) => {
  switch (tx.type) {
    case "received":
    case "tokenReceived":
      return `From: ${tx.counterparty}`;

    case "sent":
    case "tokenSent":
      return `To: ${tx.counterparty}`;

    default:
      return "QPay UserAccount";
  }
};

export const ActivitySection: React.FC<ActivitySectionProps> = ({
  transactions,
  loadingTransactions,
  transactionHistoryError,
  onRefresh,
}) => {
  const [selectedTransaction, setSelectedTransaction] =
    useState<AccountTransaction | null>(null);

  return (
    <section className="success-activity">
      <div className="section-heading">
        <div>
          <small>BLOCKCHAIN HISTORY</small>
          <h2>Recent activity</h2>
        </div>

        <button
          type="button"
          className="disconnect-btn"
          onClick={onRefresh}
          disabled={loadingTransactions}
        >
          {loadingTransactions ? "Loading..." : "↻ Refresh"}
        </button>
      </div>

      {transactionHistoryError && (
        <div className="wallet-error">
          {transactionHistoryError}
        </div>
      )}

      <div className="activity-list">
        {loadingTransactions ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          transactions.map((tx, index) => {
            const incoming = isIncoming(tx.type);

            return (
              <div
                className="activity-item"
                key={`${tx.hash}-${index}`}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedTransaction(tx)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTransaction(tx);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <div
                  className={`activity-icon ${
                    incoming ? "received" : "sent"
                  }`}
                >
                  {incoming ? "↓" : "↗"}
                </div>

                <div className="activity-info">
                  <strong>
                    {TRANSACTION_TITLES[tx.type] ?? "QPay transaction"}
                  </strong>

                  <small>{getCounterpartyLabel(tx)}</small>

                  <small>
                    {tx.timestamp > 0
                      ? new Date(tx.timestamp * 1000).toLocaleString()
                      : "Timestamp unavailable"}
                  </small>

                  <a
                    href={`${EXPLORER_TX_BASE_URL}/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                  >
                    View transaction ↗
                  </a>
                </div>

                <strong
                  className={
                    incoming
                      ? "activity-positive"
                      : "activity-negative"
                  }
                >
                  {incoming ? "+" : "-"}
                  {formatAmount(tx)} {tx.asset}
                </strong>
              </div>
            );
          })
        )}
      </div>

      {selectedTransaction && (
        <ActivityModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </section>
  );
};

export default ActivitySection;

