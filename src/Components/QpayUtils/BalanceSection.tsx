
interface BalanceSectionProps {
  crdtBalance: string;
  accountBalance: string;
  tusdBalance: string;
  loadingBalance: boolean;
  balanceError: string;
  onRefresh: () => void;
}

export const BalanceSection: React.FC<BalanceSectionProps> = ({
  crdtBalance,
  accountBalance,
  tusdBalance,
  loadingBalance,
  balanceError,
  onRefresh,
}) => {
  return (
    <section className="success-balance">
      <div className="section-heading">
        <div>
          <small>BLOCKCHAIN DATA</small>
          <h2>Your balances</h2>
        </div>

        <button
          className="disconnect-btn"
          onClick={onRefresh}
          disabled={loadingBalance}
        >
          ↻ Refresh
        </button>
      </div>

      {balanceError && (
        <div className="wallet-error">
          {balanceError}
        </div>
      )}

      <div className="balance-panel">
        <div>
          <span>CREDIT TOKEN BALANCE</span>

          <h2>
            {loadingBalance ? "Loading..." : crdtBalance}
            {!loadingBalance && <small> CRDT</small>}
          </h2>

          <p>
            Your available CreditToken balance.
          </p>
        </div>

        <div className="balance-symbol">C</div>
      </div>

      <div className="balance-panel account-balance-panel">
        <div>
          <span>USER ACCOUNT BALANCE</span>

          <h2>
            {loadingBalance ? "Loading..." : accountBalance}
            {!loadingBalance && <small> TQDAY</small>}
          </h2>

          <p>
            Native TQDAY deposited into your Qpay UserAccount.
          </p>
        </div>

        <div className="balance-symbol">Q</div>
      </div>
       <div className="balance-panel account-balance-panel">
      <div>
          <span>tusd TOKEN BALANCE</span>

          <h2>
            {loadingBalance ? "Loading..." : tusdBalance}
            {!loadingBalance && <small> Tusd</small>}
          </h2>

          <p>
            Your available tusdBalance balance.
          </p>
        </div>

        <div className="balance-symbol">tusd</div>
      </div>
    </section>
  );
};
