
// import React, { useState } from "react";

// export type ModalMode = "login" | "register";

// interface EthereumProvider {
//   request: (args: {
//     method: string;
//     params?: unknown[];
//   }) => Promise<unknown>;
//   isMetaMask?: boolean;
// }

// interface WalletModalProps {
//   mode: ModalMode;
//   onClose: () => void;
//   onConnected: (address: string) => void;
// }

// declare global {
//   interface Window {
//     ethereum?: EthereumProvider;
//   }
// }

// const WalletModal: React.FC<WalletModalProps> = ({
//   mode,
//   onClose,
//   onConnected,
// }) => {
//   const [connecting, setConnecting] = useState(false);
//   const [error, setError] = useState("");

//   const connectWallet = async () => {
//     setError("");

//     if (!window.ethereum) {
//       setError("MetaMask not detected. Please install MetaMask first.");
//       return;
//     }

//     try {
//       setConnecting(true);

//       const accounts = await window.ethereum.request({
//         method: "eth_requestAccounts",
//       }) as string[];

//       if (accounts.length > 0) {
//         onConnected(accounts[0]);
//         onClose();
//       } else {
//         setError("No wallet account found.");
//       }
//     } catch (err: unknown) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Wallet connection failed."
//       );
//     } finally {
//       setConnecting(false);
//     }
//   };

//   return (
//     <div
//       className="wallet-overlay"
//       onClick={onClose}
//     >
//       <div
//         className="wallet-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           className="modal-close"
//           onClick={onClose}
//           aria-label="Close modal"
//           disabled={connecting}
//         >
//           ×
//         </button>

//         <div className="modal-logo">
//           Q<span>pay</span>
//         </div>

//         <div className="modal-icon">
//           <span>◇</span>
//         </div>

//         <div className="modal-heading">
//           <h2>
//             {mode === "login"
//               ? "Welcome back"
//               : "Create your account"}
//           </h2>

//           <p>
//             {mode === "login"
//               ? "Connect your Ethereum wallet to access your Qpay account."
//               : "Get started with Qpay by connecting your Ethereum wallet."}
//           </p>
//         </div>

//         <button
//           className="metamask-btn"
//           onClick={connectWallet}
//           disabled={connecting}
//         >
//           <span className="metamask-icon">🦊</span>

//           <span className="metamask-text">
//             <strong>
//               {connecting
//                 ? "Connecting..."
//                 : "Connect MetaMask"}
//             </strong>
//             <small>Ethereum wallet</small>
//           </span>

//           <span className="metamask-arrow">↗</span>
//         </button>

//         {error && (
//           <div className="wallet-error">
//             {error}
//           </div>
//         )}

//         <div className="modal-separator">
//           <span>SECURE CONNECTION</span>
//         </div>

//         <div className="modal-security">
//           <span>✦</span>
//           Your wallet stays under your control.
//           Qpay never asks for your recovery phrase.
//         </div>

//         <div className="modal-switch">
//           {mode === "login" ? (
//             <>
//               New to Qpay?{" "}
//               <button
//                 onClick={() => onClose()}
//               >
//                 Create account
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <button onClick={onClose}>
//                 Log in
//               </button>
//             </>
//           )}
//         </div>

//         <a
//           className="install-link"
//           href="https://metamask.io/download/"
//           target="_blank"
//           rel="noreferrer"
//         >
//           Don't have MetaMask? Install it ↗
//         </a>
//       </div>
//     </div>
//   );
// };

// export default WalletModal;



import React, { useState } from "react";

export type ModalMode = "login" | "register";

interface EthereumProvider {
  request: (args: {
    method: string;
    params?: unknown[];
  }) => Promise<unknown>;
  isMetaMask?: boolean;
  providers?: EthereumProvider[];
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

interface WalletModalProps {
  mode: ModalMode;
  onClose: () => void;
  onConnected: (address: string) => void;
  onSwitchMode: (mode: ModalMode) => void;
}

const WalletModal: React.FC<WalletModalProps> = ({
  mode,
  onClose,
  onConnected,
  onSwitchMode,
}) => {
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState("");

  const connectWallet = async () => {
    if (connecting) return;

    setError("");

    const injected = window.ethereum;

    if (!injected) {
      setError("No wallet detected. Please install MetaMask.");
      return;
    }

    const provider = injected.providers?.find(
      (item) => item.isMetaMask
    ) ?? (injected.isMetaMask ? injected : undefined);

    if (!provider) {
      setError(
        "MetaMask was not detected. Please unlock MetaMask and try again."
      );
      return;
    }

    try {
      setConnecting(true);

      const result = await provider.request({
        method: "eth_requestAccounts",
      });

      const accounts = result as string[];

      if (!accounts || accounts.length === 0) {
        throw new Error("No wallet account was returned.");
      }

      onConnected(accounts[0]);
    } catch (err: unknown) {
      const walletError = err as {
        code?: number;
        message?: string;
      };

      if (walletError.code === 4001) {
        setError("Connection rejected. Please approve the request.");
      } else if (walletError.code === -32002) {
        setError(
          "A wallet request is already pending. Open MetaMask and check it."
        );
      } else {
        setError(
          walletError.message || "Unable to connect wallet. Try again."
        );
      }
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div
      className="wallet-overlay"
      onClick={() => !connecting && onClose()}
    >
      <div
        className="wallet-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          disabled={connecting}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal-logo">
          Q<span>pay</span>
        </div>

        <div className="modal-icon">
          <span>◇</span>
        </div>

        <div className="modal-heading">
          <h2>
            {mode === "login"
              ? "Welcome back"
              : "Create your account"}
          </h2>

          <p>
            {mode === "login"
              ? "Connect your Ethereum wallet to access your Qpay account."
              : "Get started with Qpay by connecting your Ethereum wallet."}
          </p>
        </div>

        <button
          className="metamask-btn"
          onClick={connectWallet}
          disabled={connecting}
        >
          <span className="metamask-icon">🦊</span>

          <span className="metamask-text">
            <strong>
              {connecting ? "Connecting..." : "Connect MetaMask"}
            </strong>
            <small>Ethereum wallet</small>
          </span>

          <span className="metamask-arrow">↗</span>
        </button>

        {error && (
          <div className="wallet-error">
            {error}
          </div>
        )}

        <div className="modal-separator">
          <span>SECURE CONNECTION</span>
        </div>

        <div className="modal-security">
          <span>✦</span>
          Your wallet stays under your control.
          Qpay never asks for your recovery phrase.
        </div>

        <div className="modal-switch">
          {mode === "login" ? (
            <>
              New to Qpay?{" "}
              <button
                onClick={() => onSwitchMode("register")}
                disabled={connecting}
              >
                Create account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => onSwitchMode("login")}
                disabled={connecting}
              >
                Log in
              </button>
            </>
          )}
        </div>

        <a
          className="install-link"
          href="https://metamask.io/download/"
          target="_blank"
          rel="noreferrer"
        >
          Don't have MetaMask? Install it ↗
        </a>
      </div>
    </div>
  );
};

export default WalletModal;
