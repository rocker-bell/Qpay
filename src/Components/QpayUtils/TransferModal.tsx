
// const EXPLORER_TX_BASE_URL = "https://explorer-test.qday.info/tx";

// interface TransferModalProps {
//   isOpen: boolean;

//   recipientAddress: string;
//   setRecipientAddress: (value: string) => void;

//   transferAmount: string;
//   setTransferAmount: (value: string) => void;

//   accountBalance: string;

//   recipientStatus: string;
//   transferProcessing: boolean;
//   transferStatusMessage: string;
//   transferError: string;
//   transferSuccessMessage: string;
//   transferHash: string;

//   onClose: () => void;
//   onExecute: () => void;
// }

// export const TransferModal: React.FC<TransferModalProps> = ({
//   isOpen,
//   recipientAddress,
//   setRecipientAddress,
//   transferAmount,
//   setTransferAmount,
//   accountBalance,
//   recipientStatus,
//   transferProcessing,
//   transferStatusMessage,
//   transferError,
//   transferSuccessMessage,
//   transferHash,
//   onClose,
//   onExecute,
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div
//       className="wallet-overlay"
//       onClick={onClose}
//     >
//       <div
//         className="wallet-modal"
//         onClick={(event) => event.stopPropagation()}
//       >
//         <button
//           className="modal-close"
//           onClick={onClose}
//           disabled={transferProcessing}
//           aria-label="Close transfer modal"
//         >
//           ×
//         </button>

//         <div className="modal-logo">
//           Q<span>pay</span>
//         </div>

//         <div className="modal-icon">
//           <span>↻</span>
//         </div>

//         <div className="modal-heading">
//           <h2>Transfer TQDAY</h2>

//           <p>
//             Send TQDAY from your Qpay account to a registered Qpay user.
//           </p>
//         </div>

//         <p>
//           Available sender balance: {accountBalance} TQDAY
//         </p>

//         <label htmlFor="transfer-recipient">
//           Recipient Wallet Address
//         </label>

//         <input
//           id="transfer-recipient"
//           type="text"
//           placeholder="0x..."
//           value={recipientAddress}
//           onChange={(event) => {
//             setRecipientAddress(event.target.value);
//           }}
//           disabled={transferProcessing}
//         />

//         {recipientStatus && (
//           <p>Recipient status: {recipientStatus}</p>
//         )}

//         <label htmlFor="transfer-amount">
//           Amount (TQDAY)
//         </label>

//         <input
//           id="transfer-amount"
//           type="number"
//           min="0"
//           step="any"
//           placeholder="0.00"
//           value={transferAmount}
//           onChange={(event) => {
//             setTransferAmount(event.target.value);
//           }}
//           disabled={transferProcessing}
//         />

//         {transferStatusMessage && (
//           <div className="wallet-security">
//             <strong>{transferStatusMessage}</strong>
//           </div>
//         )}

//         {transferError && (
//           <div className="wallet-error">
//             {transferError}
//           </div>
//         )}

//         {transferSuccessMessage && transferHash && (
//           <div className="wallet-security">
//             <strong>{transferSuccessMessage}</strong>

//             <p>Transaction hash: {transferHash}</p>

//             <a
//               href={`${EXPLORER_TX_BASE_URL}/${transferHash}`}
//               target="_blank"
//               rel="noreferrer"
//             >
//               View on Aevum Explorer ↗
//             </a>
//           </div>
//         )}

//         <button
//           className="metamask-btn"
//           onClick={onExecute}
//           disabled={transferProcessing}
//         >
//           <span className="metamask-text">
//             <strong>
//               {transferProcessing
//                 ? "Processing transfer..."
//                 : "Submit Transfer"}
//             </strong>

//             <small>
//               {transferProcessing
//                 ? "Verifying and awaiting confirmation"
//                 : "Verify recipient & send TQDAY"}
//             </small>
//           </span>

//           <span className="metamask-arrow">↗</span>
//         </button>

//         <div className="modal-security">
//           <span>✦</span>
//           Recipient must be registered with Qpay on Aevum Testnet.
//         </div>
//       </div>
//     </div>
//   );
// };



import React from "react";
import type { WalletAsset } from "../../types/wallet.types";

// import "../../Styles/TransferModal.css";

const EXPLORER_TX_BASE_URL =
  "https://explorer-test.qday.info/tx";

interface TransferModalProps {
  isOpen: boolean;

  asset: WalletAsset;
  setAsset: (asset: WalletAsset) => void;

  recipientAddress: string;
  setRecipientAddress: (value: string) => void;

  transferAmount: string;
  setTransferAmount: (value: string) => void;

  accountBalance: string;

  recipientStatus: string;
  transferProcessing: boolean;
  transferStatusMessage: string;
  transferError: string;
  transferSuccessMessage: string;
  transferHash: string;

  onClose: () => void;
  onExecute: () => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  asset,
  setAsset,
  recipientAddress,
  setRecipientAddress,
  transferAmount,
  setTransferAmount,
  accountBalance,
  recipientStatus,
  transferProcessing,
  transferStatusMessage,
  transferError,
  transferSuccessMessage,
  transferHash,
  onClose,
  onExecute,
}) => {
  if (!isOpen) return null;

  const assetLabel =
    asset === "QPAY"
      ? "QPAY"
      : asset === "CRDT"
        ? "CRDT"
        : "tUSDT8";

  const assetDescription =
    asset === "QPAY"
      ? "native tQDAY"
      : asset === "CRDT"
        ? "CreditToken"
        : "tUSDT8 token";

  return (
    <div
      className="wallet-overlay"
      onClick={onClose}
    >
      <div
        className="wallet-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          disabled={transferProcessing}
          aria-label="Close transfer modal"
        >
          ×
        </button>

        <div className="modal-logo">
          Q<span>pay</span>
        </div>

        <div className="modal-icon">
          <span>↻</span>
        </div>

        <div className="modal-heading">
          <h2>Transfer {assetLabel}</h2>

          <p>
            Send {assetLabel} from your Qpay account
            to a registered Qpay user.
          </p>
        </div>

        {/* ASSET SELECTION */}
        <label htmlFor="transfer-asset">
          Select Asset
        </label>

        <select
          id="transfer-asset"
          value={asset}
          onChange={(event) =>
            setAsset(event.target.value as WalletAsset)
          }
          disabled={transferProcessing}
        >
          <option value="QPAY">QPAY (native tQDAY)</option>
          <option value="CRDT">CRDT</option>
          <option value="TUSD8">tUSDT8</option>
        </select>

        <p>
          Available sender balance: {accountBalance} {assetLabel}
        </p>

        <label htmlFor="transfer-recipient">
          Recipient Wallet Address
        </label>

        <input
          id="transfer-recipient"
          type="text"
          placeholder="0x..."
          value={recipientAddress}
          onChange={(event) => {
            setRecipientAddress(event.target.value);
          }}
          disabled={transferProcessing}
        />

        {recipientStatus && (
          <p>Recipient status: {recipientStatus}</p>
        )}

        <label htmlFor="transfer-amount">
          Amount ({assetLabel})
        </label>

        <input
          id="transfer-amount"
          type="number"
          min="0"
          step="any"
          placeholder="0.00"
          value={transferAmount}
          onChange={(event) => {
            setTransferAmount(event.target.value);
          }}
          disabled={transferProcessing}
        />

        {transferStatusMessage && (
          <div className="wallet-security">
            <strong>{transferStatusMessage}</strong>
          </div>
        )}

        {transferError && (
          <div className="wallet-error">
            {transferError}
          </div>
        )}

        {transferSuccessMessage && transferHash && (
          <div className="wallet-security">
            <strong>{transferSuccessMessage}</strong>

            <p>Transaction hash: {transferHash}</p>

            <a
              href={`${EXPLORER_TX_BASE_URL}/${transferHash}`}
              target="_blank"
              rel="noreferrer"
            >
              View on Aevum Explorer ↗
            </a>
          </div>
        )}

        <button
          className="metamask-btn"
          onClick={onExecute}
          disabled={transferProcessing}
        >
          <span className="metamask-text">
            <strong>
              {transferProcessing
                ? "Processing transfer..."
                : "Submit Transfer"}
            </strong>

            <small>
              {transferProcessing
                ? "Verifying and awaiting confirmation"
                : `Verify recipient & send ${assetLabel}`}
            </small>
          </span>

          <span className="metamask-arrow">↗</span>
        </button>

        <div className="modal-security">
          <span>✦</span>
          Recipient must be registered with Qpay on Aevum Testnet.
          Transfer uses the selected {assetDescription}.
        </div>
      </div>
    </div>
  );
};
