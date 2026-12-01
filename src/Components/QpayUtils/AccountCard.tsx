
interface AccountCardProps {
  address: string;
  onCopy: () => void;
}

export const AccountCard: React.FC<AccountCardProps> = ({
  address,
  onCopy,
}) => {
  return (
    <section className="account-card">
      <div className="account-card-top">
        <span>YOUR WALLET</span>
        <span className="account-network">
          Aevum Testnet
        </span>
      </div>

      <div className="account-address">
        <span>{address}</span>

        <button onClick={onCopy}>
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
  );
};
