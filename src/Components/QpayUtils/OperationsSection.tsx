
import type { Operation } from "../../types/wallet.types";

interface OperationsSectionProps {
  onOpenOperation: (type: Operation) => void;
  onOpenTransfer: () => void;
}

export const OperationsSection: React.FC<OperationsSectionProps> = ({
  onOpenOperation,
  onOpenTransfer,
}) => {
  return (
    <section className="success-operations">
      <div className="section-heading">
        <div>
          <small>QUICK ACTIONS</small>
          <h2>Manage your TQDAY</h2>
        </div>
      </div>

      <div className="operation-grid">
        <button
          className="operation-card"
          onClick={() => onOpenOperation("deposit")}
        >
          <span className="operation-icon gold">↓</span>
          <strong>Deposit TQDAY/CRDT/tusd8</strong>
          <small>Add funds to your Qpay account</small>
        </button>

        <button
          className="operation-card"
          onClick={() => onOpenOperation("withdraw")}
        >
          <span className="operation-icon blue">↗</span>
          <strong>Withdraw TQDAY/CRDT/tusd8</strong>
          <small>Return funds to your connected wallet</small>
        </button>

        <button
          className="operation-card"
          onClick={onOpenTransfer}
        >
          <span className="operation-icon purple">↻</span>
          <strong>Transactions</strong>
          <small>Send TQDAY to registered users</small>
        </button>
      </div>
    </section>
  );
};
