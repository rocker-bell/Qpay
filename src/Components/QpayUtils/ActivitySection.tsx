
// import { formatEther } from "viem";
// import type { AccountTransaction } from "../../types/wallet.types";


// const EXPLORER_TX_BASE_URL = "https://explorer-test.qday.info/tx";

// interface ActivitySectionProps {
//   transactions: AccountTransaction[];
//   loadingTransactions: boolean;
//   transactionHistoryError: string;
//   onRefresh: () => void;
// }

// export const ActivitySection: React.FC<ActivitySectionProps> = ({
//   transactions,
//   loadingTransactions,
//   transactionHistoryError,
//   onRefresh,
// }) => {
//   return (
//     <section className="success-activity">
//       <div className="section-heading">
//         <div>
//           <small>BLOCKCHAIN HISTORY</small>
//           <h2>Recent activity</h2>
//         </div>

//         <button
//           className="disconnect-btn"
//           onClick={onRefresh}
//           disabled={loadingTransactions}
//         >
//           {loadingTransactions ? "Loading..." : "↻ Refresh"}
//         </button>
//       </div>

//       {transactionHistoryError && (
//         <div className="wallet-error">
//           {transactionHistoryError}
//         </div>
//       )}

//       <div className="activity-list">
//         {loadingTransactions ? (
//           <p>Loading transactions...</p>
//         ) : transactions.length === 0 ? (
//           <p>No transactions found.</p>
//         ) : (
//           transactions.map((tx, index) => (
//             <div
//               className="activity-item"
//               key={`${tx.hash}-${index}`}
//             >
//               <div
//                 className={`activity-icon ${
//                   tx.type === "received" || tx.type === "deposit"
//                     ? "received"
//                     : "sent"
//                 }`}
//               >
//                 {tx.type === "received" || tx.type === "deposit"
//                   ? "↓"
//                   : "↗"}
//               </div>

//               <div className="activity-info">
//                 <strong>
//                   {tx.type === "received"
//                     ? "TQDAY received"
//                     : tx.type === "sent"
//                       ? "TQDAY sent"
//                       : tx.type === "deposit"
//                         ? "TQDAY deposit"
//                         : "TQDAY withdrawal"}
//                 </strong>

//                 <small>
//                   {tx.type === "received" || tx.type === "sent"
//                     ? `${tx.type === "received" ? "From" : "To"}: ${tx.counterparty}`
//                     : "Qpay UserAccount"}
//                 </small>

//                 <small>
//                   {tx.timestamp > 0
//                     ? new Date(tx.timestamp * 1000).toLocaleString()
//                     : "Pending timestamp"}
//                 </small>

//                 <a
//                   href={`${EXPLORER_TX_BASE_URL}/${tx.hash}`}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   View transaction ↗
//                 </a>
//               </div>

//               <strong
//                 className={
//                   tx.type === "received" || tx.type === "deposit"
//                     ? "activity-positive"
//                     : "activity-negative"
//                 }
//               >
//                 {tx.type === "received" || tx.type === "deposit"
//                   ? "+"
//                   : "-"}
//                 {/* {Number(
//                   Number(tx.amount) / 1e18
//                 ).toLocaleString("en-US", {
//                   maximumFractionDigits: 6,
//                 })}{" "}
//                 TQDAY */}
//                 {Number(formatEther(tx.amount)).toLocaleString("en-US", {
//   maximumFractionDigits: 6,
// })}{" "}
// TQDAY
//               </strong>
//             </div>
//           ))
//         )}
//       </div>
//     </section>
//   );
// };



import React, { useState } from "react";
import { formatEther } from "viem";
import type { AccountTransaction } from "../../types/wallet.types";

import ActivityModal from "./ActivityModal";

const EXPLORER_TX_BASE_URL =
  "https://explorer-test.qday.info/tx";

interface ActivitySectionProps {
  transactions: AccountTransaction[];
  loadingTransactions: boolean;
  transactionHistoryError: string;
  onRefresh: () => void;
}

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
            const isIncoming =
              tx.type === "received" ||
              tx.type === "deposit";

            return (
              <div
                className="activity-item"
                key={`${tx.hash}-${index}`}
                onClick={() => setSelectedTransaction(tx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTransaction(tx);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <div
                  className={`activity-icon ${
                    isIncoming ? "received" : "sent"
                  }`}
                >
                  {isIncoming ? "↓" : "↗"}
                </div>

                <div className="activity-info">
                  <strong>
                    {tx.type === "received"
                      ? "TQDAY received"
                      : tx.type === "sent"
                        ? "TQDAY sent"
                        : tx.type === "deposit"
                          ? "TQDAY deposit"
                          : "TQDAY withdrawal"}
                  </strong>

                  <small>
                    {tx.type === "received" || tx.type === "sent"
                      ? `${isIncoming ? "From" : "To"}: ${tx.counterparty}`
                      : "Qpay UserAccount"}
                  </small>

                  <small>
                    {tx.timestamp > 0
                      ? new Date(
                          tx.timestamp * 1000
                        ).toLocaleString()
                      : "Pending timestamp"}
                  </small>

                  <a
                    href={`${EXPLORER_TX_BASE_URL}/${tx.hash}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View transaction ↗
                  </a>
                </div>

                <strong
                  className={
                    isIncoming
                      ? "activity-positive"
                      : "activity-negative"
                  }
                >
                  {isIncoming ? "+" : "-"}
                  {Number(formatEther(tx.amount)).toLocaleString(
                    "en-US",
                    { maximumFractionDigits: 6 }
                  )}{" "}
                  TQDAY
                </strong>
              </div>
            );
          })
        )}
      </div>

      {/* TRANSACTION MODAL */}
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
