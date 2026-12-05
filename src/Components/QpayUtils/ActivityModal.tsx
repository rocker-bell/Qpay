
// import React from "react";
// import { formatEther } from "viem";
// import type { AccountTransaction } from "../../types/wallet.types";

// import "../../Styles/ActivityModal.css";

// const EXPLORER_TX_BASE_URL =
//   "https://explorer-test.qday.info/tx";

// interface ActivityModalProps {
//   transaction: AccountTransaction;
//   onClose: () => void;
// }

// const ActivityModal: React.FC<ActivityModalProps> = ({
//   transaction,
//   onClose,
// }) => {
//   const isIncoming =
//     transaction.type === "received" ||
//     transaction.type === "deposit";

//   const amount = Number(
//     formatEther(transaction.amount)
//   ).toLocaleString("en-US", {
//     maximumFractionDigits: 6,
//   });

//   const transactionTitle =
//     transaction.type === "received"
//       ? "TQDAY received"
//       : transaction.type === "sent"
//         ? "TQDAY sent"
//         : transaction.type === "deposit"
//           ? "TQDAY deposit"
//           : "TQDAY withdrawal";

//   const date =
//     transaction.timestamp > 0
//       ? new Date(
//           transaction.timestamp * 1000
//         ).toLocaleString()
//       : "Pending timestamp";

//   return (
//     <div
//       className="activity-modal-overlay"
//       onClick={onClose}
//     >
//       <div
//         className="activity-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* HEADER */}
//         <div className="activity-modal-header">
//           <div className="activity-modal-heading">
//             <div
//               className={`activity-modal-icon ${
//                 isIncoming ? "received" : "sent"
//               }`}
//             >
//               {isIncoming ? "↓" : "↗"}
//             </div>

//             <div>
//               <small>TRANSACTION DETAILS</small>
//               <h2>{transactionTitle}</h2>
//             </div>
//           </div>

//           <button
//             className="activity-modal-close"
//             onClick={onClose}
//             aria-label="Close modal"
//           >
//             ×
//           </button>
//         </div>

//         {/* AMOUNT */}
//         <div className="activity-modal-amount">
//           <h1 className={isIncoming ? "positive" : "negative"}>
//             {isIncoming ? "+" : "-"}{amount}
//           </h1>
//           <span>TQDAY</span>

//           <div className="activity-status">
//             <span className="status-dot" />
//             Transaction recorded
//           </div>
//         </div>

//         {/* DETAILS */}
//         <div className="activity-modal-details">
//           <div className="activity-detail-row">
//             <span>Transaction type</span>
//             <strong>{transaction.type}</strong>
//           </div>

//           <div className="activity-detail-row">
//             <span>
//               {transaction.type === "received" ? "From" :
//                transaction.type === "sent" ? "To" :
//                "Account"}
//             </span>
//             <strong className="detail-address">
//               {transaction.counterparty || "Qpay UserAccount"}
//             </strong>
//           </div>

//           <div className="activity-detail-row">
//             <span>Date</span>
//             <strong>{date}</strong>
//           </div>

//           <div className="activity-detail-row">
//             <span>Asset</span>
//             <strong>TQDAY</strong>
//           </div>

//           <div className="activity-detail-row">
//             <span>Network</span>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div className="activity-detail-row hash-row">
//             <span>Transaction hash</span>
//             <strong>{transaction.hash}</strong>
//           </div>
//         </div>

//         {/* FOOTER */}
//         <a
//           className="activity-explorer-btn"
//           href={`${EXPLORER_TX_BASE_URL}/${transaction.hash}`}
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           View on Explorer ↗
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ActivityModal;


import React from "react";
import { formatUnits } from "viem";
import type { AccountTransaction } from "../../types/wallet.types";

import "../../Styles/ActivityModal.css";

const EXPLORER_TX_BASE_URL =
  "https://explorer-test.qday.info/tx";

interface ActivityModalProps {
  transaction: AccountTransaction;
  onClose: () => void;
}

const ActivityModal: React.FC<ActivityModalProps> = ({
  transaction,
  onClose,
}) => {
  const isIncoming =
    transaction.type === "received" ||
    transaction.type === "deposit" ||
    transaction.type === "tokenDeposit" ||
    transaction.type === "tokenReceived";

  const amount = Number(
    formatUnits(
      transaction.amount,
      transaction.decimals,
    ),
  ).toLocaleString("en-US", {
    maximumFractionDigits:
      transaction.asset === "TUSD8" ? 2 : 6,
  });

  const transactionTitles: Record<
    AccountTransaction["type"],
    string
  > = {
    received: `${transaction.asset} received`,
    sent: `${transaction.asset} sent`,
    deposit: `${transaction.asset} deposit`,
    withdraw: `${transaction.asset} withdrawal`,
    tokenDeposit: `${transaction.asset} deposit`,
    tokenWithdraw: `${transaction.asset} withdrawal`,
    tokenReceived: `${transaction.asset} received`,
    tokenSent: `${transaction.asset} sent`,
  };

  const transactionTitle =
    transactionTitles[transaction.type];

  const counterpartyLabel =
    transaction.type === "received" ||
    transaction.type === "tokenReceived"
      ? "From"
      : transaction.type === "sent" ||
          transaction.type === "tokenSent"
        ? "To"
        : "Account";

  const date =
    transaction.timestamp > 0
      ? new Date(
          transaction.timestamp * 1000,
        ).toLocaleString()
      : "Pending timestamp";

  return (
    <div
      className="activity-modal-overlay"
      onClick={onClose}
    >
      <div
        className="activity-modal"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <div className="activity-modal-header">
          <div className="activity-modal-heading">
            <div
              className={`activity-modal-icon ${
                isIncoming ? "received" : "sent"
              }`}
            >
              {isIncoming ? "↓" : "↗"}
            </div>

            <div>
              <small>TRANSACTION DETAILS</small>
              <h2>{transactionTitle}</h2>
            </div>
          </div>

          <button
            className="activity-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* AMOUNT */}
        <div className="activity-modal-amount">
          <h1
            className={
              isIncoming ? "positive" : "negative"
            }
          >
            {isIncoming ? "+" : "-"}
            {amount}
          </h1>

          <span>{transaction.asset}</span>

          <div className="activity-status">
            <span className="status-dot" />
            Transaction recorded
          </div>
        </div>

        {/* DETAILS */}
        <div className="activity-modal-details">
          <div className="activity-detail-row">
            <span>Transaction type</span>
            <strong>{transaction.type}</strong>
          </div>

          <div className="activity-detail-row">
            <span>{counterpartyLabel}</span>
            <strong className="detail-address">
              {transaction.counterparty ||
                "Qpay UserAccount"}
            </strong>
          </div>

          <div className="activity-detail-row">
            <span>Date</span>
            <strong>{date}</strong>
          </div>

          <div className="activity-detail-row">
            <span>Asset</span>
            <strong>{transaction.asset}</strong>
          </div>

          {transaction.tokenAddress && (
            <div className="activity-detail-row">
              <span>Token contract</span>
              <strong className="detail-address">
                {transaction.tokenAddress}
              </strong>
            </div>
          )}

          <div className="activity-detail-row">
            <span>Network</span>
            <strong>Aevum Testnet</strong>
          </div>

          <div className="activity-detail-row hash-row">
            <span>Transaction hash</span>
            <strong>{transaction.hash}</strong>
          </div>
        </div>

        {/* FOOTER */}
        <a
          className="activity-explorer-btn"
          href={`${EXPLORER_TX_BASE_URL}/${transaction.hash}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Explorer ↗
        </a>
      </div>
    </div>
  );
};

export default ActivityModal;