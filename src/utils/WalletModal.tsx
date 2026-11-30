// import React, { useState } from "react";

// export type ModalMode = "login" | "register";

// interface EthereumProvider {
//   request: (args: {
//     method: string;
//     params?: unknown[];
//   }) => Promise<unknown>;
//   isMetaMask?: boolean;
//   providers?: EthereumProvider[];
// }

// declare global {
//   interface Window {
//     ethereum?: EthereumProvider;
//   }
// }

// interface WalletModalProps {
//   mode: ModalMode;
//   onClose: () => void;
//   onConnected: (address: string) => void;
//   onSwitchMode: (mode: ModalMode) => void;
// }

// const WalletModal: React.FC<WalletModalProps> = ({
//   mode,
//   onClose,
//   onConnected,
//   onSwitchMode,
// }) => {
//   const [connecting, setConnecting] = useState(false);
//   const [error, setError] = useState("");

//   const connectWallet = async () => {
//     if (connecting) return;

//     setError("");

//     const injected = window.ethereum;

//     if (!injected) {
//       setError("No wallet detected. Please install MetaMask.");
//       return;
//     }

//     const provider = injected.providers?.find(
//       (item) => item.isMetaMask
//     ) ?? (injected.isMetaMask ? injected : undefined);

//     if (!provider) {
//       setError(
//         "MetaMask was not detected. Please unlock MetaMask and try again."
//       );
//       return;
//     }

//     try {
//       setConnecting(true);

//       const result = await provider.request({
//         method: "eth_requestAccounts",
//       });

//       const accounts = result as string[];

//       if (!accounts || accounts.length === 0) {
//         throw new Error("No wallet account was returned.");
//       }

//       onConnected(accounts[0]);
//     } catch (err: unknown) {
//       const walletError = err as {
//         code?: number;
//         message?: string;
//       };

//       if (walletError.code === 4001) {
//         setError("Connection rejected. Please approve the request.");
//       } else if (walletError.code === -32002) {
//         setError(
//           "A wallet request is already pending. Open MetaMask and check it."
//         );
//       } else {
//         setError(
//           walletError.message || "Unable to connect wallet. Try again."
//         );
//       }
//     } finally {
//       setConnecting(false);
//     }
//   };

//   return (
//     <div
//       className="wallet-overlay"
//       onClick={() => !connecting && onClose()}
//     >
//       <div
//         className="wallet-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           className="modal-close"
//           onClick={onClose}
//           disabled={connecting}
//           aria-label="Close modal"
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
//               {connecting ? "Connecting..." : "Connect MetaMask"}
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
//                 onClick={() => onSwitchMode("register")}
//                 disabled={connecting}
//               >
//                 Create account
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <button
//                 onClick={() => onSwitchMode("login")}
//                 disabled={connecting}
//               >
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




// import React, { useState } from "react";
// import type { Address, EIP1193Provider } from "viem";

// import {
//   createWalletClient,
//   custom,
// } from "viem";

// import { aevumTestnet } from "../lib/aevum/index.ts";

// import {
//   isUserRegistered,
//   registerUser,
// } from "../lib/aevum/userAccount";

// export type ModalMode = "login" | "register";

// interface EthereumProvider {
//   request: (args: {
//     method: string;
//     params?: unknown[];
//   }) => Promise<unknown>;

//   isMetaMask?: boolean;
//   providers?: EthereumProvider[];
// }

// declare global {
//   interface Window {
//     ethereum?: EthereumProvider;
//   }
// }

// interface WalletModalProps {
//   mode: ModalMode;
//   onClose: () => void;
//   onConnected: (address: string) => void;
//   onSwitchMode: (mode: ModalMode) => void;
// }

// const WalletModal: React.FC<WalletModalProps> = ({
//   mode,
//   onClose,
//   onConnected,
//   onSwitchMode,
// }) => {
//   const [connecting, setConnecting] = useState(false);
//   const [error, setError] = useState("");

//   const connectWallet = async () => {
//     if (connecting) return;

//     setError("");

//     const injected = window.ethereum;

//     if (!injected) {
//       setError("MetaMask not detected. Please install MetaMask.");
//       return;
//     }

//     const provider =
//       injected.providers?.find((item) => item.isMetaMask) ??
//       (injected.isMetaMask ? injected : undefined);

//     if (!provider) {
//       setError("MetaMask not detected. Please unlock your wallet.");
//       return;
//     }

//     try {
//       setConnecting(true);

//       // 1. CONNECT WALLET
//       const result = await provider.request({
//         method: "eth_requestAccounts",
//       });

//       const accounts = result as string[];

//       if (!accounts?.length) {
//         throw new Error("No wallet account found.");
//       }

//       const address = accounts[0] as Address;

//       // 2. CHECK NETWORK
//       const walletClient = createWalletClient({
//         account: address,
//         chain: aevumTestnet,
//         transport: custom(
//           provider as unknown as EIP1193Provider
//         ),
//       });

//       const chainId = await walletClient.getChainId();

//       if (chainId !== 44005) {
//         throw new Error(
//           "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
//         );
//       }

//       // 3. CHECK REGISTRATION STATUS
//       const registered = await isUserRegistered(address);

//       if (mode === "login") {
//         // LOGIN FLOW
//         if (!registered) {
//           throw new Error(
//             "This wallet is not registered with Qpay. Please create an account first."
//           );
//         }

//         onConnected(address);
//         return;
//       }

//       // REGISTER FLOW
//       if (mode === "register") {
//         if (registered) {
//           throw new Error(
//             "This wallet already has a Qpay account. Please log in instead."
//           );
//         }

//         // 4. CALL SMART CONTRACT REGISTER()
//         await registerUser(
//           provider as unknown as EIP1193Provider,
//           address
//         );

//         // 5. SUCCESS
//         onConnected(address);
//       }

//     } catch (err: unknown) {
//       const walletError = err as {
//         code?: number;
//         message?: string;
//       };

//       if (walletError.code === 4001) {
//         setError("Wallet connection or transaction rejected.");
//       } else if (walletError.code === -32002) {
//         setError(
//           "A wallet request is already pending. Check MetaMask."
//         );
//       } else {
//         setError(
//           walletError.message || "Something went wrong. Please try again."
//         );
//       }
//     } finally {
//       setConnecting(false);
//     }
//   };

//   return (
//     <div
//       className="wallet-overlay"
//       onClick={() => !connecting && onClose()}
//     >
//       <div
//         className="wallet-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           className="modal-close"
//           onClick={onClose}
//           disabled={connecting}
//           aria-label="Close modal"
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
//               ? "Connect your wallet to verify your Qpay account."
//               : "Connect your wallet and register on Qpay."}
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
//                 ? mode === "register"
//                   ? "Processing registration..."
//                   : "Checking account..."
//                 : mode === "login"
//                   ? "Connect MetaMask"
//                   : "Register with MetaMask"}
//             </strong>

//             <small>Ethereum wallet · Aevum Testnet</small>
//           </span>

//           <span className="metamask-arrow">
//             {connecting ? "..." : "↗"}
//           </span>
//         </button>

//         {error && (
//           <div className="wallet-error">
//             {error}
//           </div>
//         )}

//         <div className="modal-separator">
//           <span>SECURE BLOCKCHAIN CONNECTION</span>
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
//                 onClick={() => {
//                   setError("");
//                   onSwitchMode("register");
//                 }}
//                 disabled={connecting}
//               >
//                 Create account
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <button
//                 onClick={() => {
//                   setError("");
//                   onSwitchMode("login");
//                 }}
//                 disabled={connecting}
//               >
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





// last


// import React, { useState } from "react";
// import type { Address } from "viem";
// import { createWalletClient, custom } from "viem";

// import { aevumTestnet } from "../lib/aevum/index";

// import {
//   isUserRegistered,
//   registerUser,
// } from "../lib/aevum/userAccount";

// export type ModalMode = "login" | "register";

// interface WalletModalProps {
//   mode: ModalMode;
//   onClose: () => void;
//   onConnected: (address: string) => void;
//   onSwitchMode: (mode: ModalMode) => void;
// }

// const WalletModal: React.FC<WalletModalProps> = ({
//   mode,
//   onClose,
//   onConnected,
//   onSwitchMode,
// }) => {
//   const [connecting, setConnecting] = useState(false);
//   const [error, setError] = useState("");

//   const connectWallet = async () => {
//     if (connecting) return;

//     setError("");

//     // const injected = window.ethereum;

//     // if (!injected) {
//     //   setError("MetaMask not detected. Please install MetaMask.");
//     //   return;
//     // }

//     // const provider =
//     //   injected.providers?.find((item) => item.isMetaMask) ??
//     //   (injected.isMetaMask ? injected : undefined);

//     // if (!provider) {
//     //   setError("MetaMask not detected. Please unlock your wallet.");
//     //   return;
//     // }
//     const injected = window.ethereum;

// if (!injected) {
//   setError("No injected wallet detected. Please install MetaMask.");
//   return;
// }

// const provider = injected.providers?.find(
//   (item) => item.isMetaMask
// ) ?? (injected.isMetaMask ? injected : undefined);

// if (!provider) {
//   setError("MetaMask was not detected. Please unlock MetaMask.");
//   return;
// }

//     try {
//       setConnecting(true);

//       // 1. CONNECT WALLET
//       const result = await provider.request({
//         method: "eth_requestAccounts",
//       });

//       const accounts = result as string[];

//       if (!accounts?.length) {
//         throw new Error("No wallet account found.");
//       }

//       const address = accounts[0] as Address;

//       // 2. CHECK NETWORK
//       const walletClient = createWalletClient({
//         account: address,
//         chain: aevumTestnet,
//         transport: custom(provider),
//       });

//       const chainId = await walletClient.getChainId();

//       if (chainId !== 44005) {
//         throw new Error(
//           "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
//         );
//       }

//       // 3. CHECK REGISTRATION
//       const registered = await isUserRegistered(address);

//       if (mode === "login") {
//         if (!registered) {
//           throw new Error(
//             "This wallet is not registered with Qpay. Please create an account first."
//           );
//         }

//         onConnected(address);
//         return;
//       }

//       // 4. REGISTER NEW USER
//       if (mode === "register") {
//         if (registered) {
//           throw new Error(
//             "This wallet already has a Qpay account. Please log in instead."
//           );
//         }

//         await registerUser(provider, address);

//         // 5. CONNECT AFTER SUCCESSFUL REGISTRATION
//         onConnected(address);
//       }
//     } catch (err: unknown) {
//       const walletError = err as {
//         code?: number;
//         message?: string;
//       };

//       if (walletError.code === 4001) {
//         setError("Wallet connection or transaction rejected.");
//       } else if (walletError.code === -32002) {
//         setError(
//           "A wallet request is already pending. Check MetaMask."
//         );
//       } else {
//         setError(
//           walletError.message ||
//             "Something went wrong. Please try again."
//         );
//       }
//     } finally {
//       setConnecting(false);
//     }
//   };

//   return (
//     <div
//       className="wallet-overlay"
//       onClick={() => !connecting && onClose()}
//     >
//       <div
//         className="wallet-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           className="modal-close"
//           onClick={onClose}
//           disabled={connecting}
//           aria-label="Close modal"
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
//               ? "Connect your wallet to verify your Qpay account."
//               : "Connect your wallet and register on Qpay."}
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
//                 ? mode === "register"
//                   ? "Processing registration..."
//                   : "Checking account..."
//                 : mode === "login"
//                   ? "Connect MetaMask"
//                   : "Register with MetaMask"}
//             </strong>

//             <small>Ethereum wallet · Aevum Testnet</small>
//           </span>

//           <span className="metamask-arrow">
//             {connecting ? "..." : "↗"}
//           </span>
//         </button>

//         {error && (
//           <div className="wallet-error">
//             {error}
//           </div>
//         )}

//         <div className="modal-separator">
//           <span>SECURE BLOCKCHAIN CONNECTION</span>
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
//                 onClick={() => {
//                   setError("");
//                   onSwitchMode("register");
//                 }}
//                 disabled={connecting}
//               >
//                 Create account
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <button
//                 onClick={() => {
//                   setError("");
//                   onSwitchMode("login");
//                 }}
//                 disabled={connecting}
//               >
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

import type {
  Address,
  EIP1193Provider,
} from "viem";

import {
  createWalletClient,
  custom,
} from "viem";

import { aevumTestnet } from "../lib/aevum/index";

import {
  isUserRegistered,
  registerUser,
} from "../lib/aevum/userAccount";

export type ModalMode = "login" | "register";

interface WalletModalProps {
  mode: ModalMode;
  onClose: () => void;

  onConnected: (
    address: string,
    provider: EIP1193Provider
  ) => void;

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

  // ==========================================
  // CONNECT WALLET
  // ==========================================

  const connectWallet = async () => {
    if (connecting) return;

    setError("");

    const injected = window.ethereum;

    if (!injected) {
      setError(
        "No injected wallet detected. Please install MetaMask."
      );
      return;
    }

    // Select MetaMask instead of an arbitrary injected wallet.
    const provider = injected.providers?.find(
      (item) => item.isMetaMask
    ) ?? (injected.isMetaMask ? injected : undefined);

    if (!provider) {
      setError(
        "MetaMask was not detected. Please unlock MetaMask."
      );
      return;
    }

    try {
      setConnecting(true);

      // ======================================
      // 1. REQUEST WALLET CONNECTION
      // ======================================

      const result = await provider.request({
        method: "eth_requestAccounts",
      });

      const accounts = result as string[];

      if (!accounts?.length) {
        throw new Error("No wallet account found.");
      }

      const address = accounts[0] as Address;

      // ======================================
      // 2. VERIFY NETWORK
      // ======================================

      const walletClient = createWalletClient({
        account: address,
        chain: aevumTestnet,
        transport: custom(provider),
      });

      const chainId = await walletClient.getChainId();

      if (chainId !== 44005) {
        throw new Error(
          "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
        );
      }

      // ======================================
      // 3. CHECK REGISTRATION
      // ======================================

      const registered = await isUserRegistered(address);

      if (mode === "login") {
        if (!registered) {
          throw new Error(
            "This wallet is not registered with Qpay. Please create an account first."
          );
        }

        onConnected(address, provider);
        return;
      }

      // ======================================
      // 4. REGISTER NEW USER
      // ======================================

      if (mode === "register") {
        if (registered) {
          throw new Error(
            "This wallet already has a Qpay account. Please log in instead."
          );
        }

        await registerUser(provider, address);

        // ====================================
        // 5. CONNECT AFTER REGISTRATION
        // ====================================

        onConnected(address, provider);
      }
    } catch (err: unknown) {
      console.error("Wallet connection failed:", err);

      const walletError = err as {
        code?: number;
        message?: string;
      };

      if (walletError.code === 4001) {
        setError(
          "Wallet connection or transaction rejected."
        );
      } else if (walletError.code === -32002) {
        setError(
          "A wallet request is already pending. Check MetaMask."
        );
      } else {
        setError(
          walletError.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setConnecting(false);
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div
      className="wallet-overlay"
      onClick={() => !connecting && onClose()}
    >
      <div
        className="wallet-modal"
        onClick={(event) => event.stopPropagation()}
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
              ? "Connect your wallet to verify your Qpay account."
              : "Connect your wallet and register on Qpay."}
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
              {connecting
                ? mode === "register"
                  ? "Processing registration..."
                  : "Checking account..."
                : mode === "login"
                  ? "Connect MetaMask"
                  : "Register with MetaMask"}
            </strong>

            <small>
              Ethereum wallet · Aevum Testnet
            </small>
          </span>

          <span className="metamask-arrow">
            {connecting ? "..." : "↗"}
          </span>
        </button>

        {error && (
          <div className="wallet-error">
            {error}
          </div>
        )}

        <div className="modal-separator">
          <span>SECURE BLOCKCHAIN CONNECTION</span>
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
                onClick={() => {
                  setError("");
                  onSwitchMode("register");
                }}
                disabled={connecting}
              >
                Create account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => {
                  setError("");
                  onSwitchMode("login");
                }}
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



