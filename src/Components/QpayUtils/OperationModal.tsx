
import type { Operation } from "../../types/wallet.types";

const EXPLORER_TX_BASE_URL = "https://explorer-test.qday.info/tx";

interface OperationModalProps {
  operation: Operation;
  amount: string;
  setAmount: (value: string) => void;
  accountBalance: string;
  processing: boolean;
  transactionError: string;
  transactionHash: string;
  onClose: () => void;
  onExecute: () => void;
}

export const OperationModal: React.FC<OperationModalProps> = ({
  operation,
  amount,
  setAmount,
  accountBalance,
  processing,
  transactionError,
  transactionHash,
  onClose,
  onExecute,
}) => {
  if (!operation) return null;

  const validAmount =
    amount !== "" &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0;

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
          disabled={processing}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal-logo">
          Q<span>pay</span>
        </div>

        <div className="modal-icon">
          <span>
            {operation === "deposit" ? "↓" : "↗"}
          </span>
        </div>

        <div className="modal-heading">
          <h2>
            {operation === "deposit"
              ? "Deposit TQDAY"
              : "Withdraw TQDAY"}
          </h2>

          <p>
            {operation === "deposit"
              ? "Deposit native TQDAY into your Qpay UserAccount."
              : "Withdraw your UserAccount balance to your connected wallet."}
          </p>
        </div>

        <label htmlFor="tqday-amount">
          Amount (TQDAY)
        </label>

        <input
          id="tqday-amount"
          type="number"
          min="0"
          step="any"
          placeholder="0.00"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          disabled={processing}
        />

        {operation === "withdraw" && (
          <p>
            Available balance: {accountBalance} TQDAY
          </p>
        )}

        {transactionError && (
          <div className="wallet-error">
            {transactionError}
          </div>
        )}

        {transactionHash && (
          <div className="wallet-security">
            <strong>Transaction confirmed!</strong>

            <p>Transaction hash:</p>

            <a
              href={`${EXPLORER_TX_BASE_URL}/${transactionHash}`}
              target="_blank"
              rel="noreferrer"
            >
              View transaction ↗
            </a>
          </div>
        )}

        <button
          className="metamask-btn"
          onClick={onExecute}
          disabled={processing || !validAmount}
        >
          <span className="metamask-text">
            <strong>
              {processing
                ? "Processing transaction..."
                : operation === "deposit"
                  ? "Confirm deposit"
                  : "Confirm withdrawal"}
            </strong>

            <small>
              {processing
                ? "Waiting for blockchain confirmation"
                : "MetaMask secure transaction"}
            </small>
          </span>

          <span className="metamask-arrow">↗</span>
        </button>

        <div className="modal-security">
          <span>✦</span>
          Transactions require your wallet approval.
        </div>
      </div>
    </div>
  );
};
