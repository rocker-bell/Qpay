
interface SuccessHeaderProps {
  onDisconnect: () => void;
}

export const SuccessHeader: React.FC<SuccessHeaderProps> = ({
  onDisconnect,
}) => {
  return (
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
  );
};
