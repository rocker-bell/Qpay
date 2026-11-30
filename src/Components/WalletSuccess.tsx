
// import React from "react";
// import "../Styles/WalletSuccess.css";

// interface WalletSuccessProps {
//   address: string;
//   onDisconnect: () => void;
// }

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   onDisconnect,
// }) => {
//   const copyAddress = async () => {
//     try {
//       await navigator.clipboard.writeText(address);
//     } catch {
//       console.error("Could not copy wallet address.");
//     }
//   };

//   return (
//     <main className="success-page">

//       {/* HEADER */}
//       <header className="success-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <div className="success-header-right">
//           <span className="connected-status">
//             <span /> Connected
//           </span>

//           <button
//             className="disconnect-btn"
//             onClick={onDisconnect}
//           >
//             Disconnect
//           </button>
//         </div>
//       </header>

//       {/* WELCOME */}
//       <section className="success-welcome">
//         <div className="success-badge">
//           <span>✓</span> WALLET CONNECTED
//         </div>

//         <h1>
//           Welcome to <span>Qpay.</span>
//         </h1>

//         <p>
//           Your wallet is connected. You're ready to explore Qpay.
//         </p>
//       </section>

//       {/* ACCOUNT */}
//       <section className="account-card">
//         <div className="account-card-top">
//           <span>YOUR WALLET</span>
//           <span className="account-network">
//             Ethereum wallet
//           </span>
//         </div>

//         <div className="account-address">
//           <span>{address}</span>

//           <button onClick={copyAddress}>
//             Copy ↗
//           </button>
//         </div>

//         <div className="account-divider" />

//         <div className="account-card-bottom">
//           <div>
//             <small>ACCOUNT STATUS</small>
//             <strong className="active-status">
//               ● Active
//             </strong>
//           </div>

//           <div>
//             <small>NETWORK</small>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div>
//             <small>CHAIN ID</small>
//             <strong>44005</strong>
//           </div>
//         </div>
//       </section>

//       {/* BALANCE */}
//       <section className="success-balance">
//         <div className="section-heading">
//           <div>
//             <small>OVERVIEW</small>
//             <h2>Your balance</h2>
//           </div>

//           <span className="mock-label">DEMO DATA</span>
//         </div>

//         <div className="balance-panel">
//           <div>
//             <span>AVAILABLE BALANCE</span>
//             <h2>1,250.00 <small>tUSD8</small></h2>
//             <p>Mock balance · Not live blockchain data</p>
//           </div>

//           <div className="balance-symbol">Q</div>
//         </div>
//       </section>

//       {/* OPERATIONS */}
//       <section className="success-operations">
//         <div className="section-heading">
//           <div>
//             <small>QUICK ACTIONS</small>
//             <h2>What would you like to do?</h2>
//           </div>
//         </div>

//         <div className="operation-grid">
//           <button
//             className="operation-card"
//             onClick={() => alert("Send operation coming soon.")}
//           >
//             <span className="operation-icon gold">↗</span>
//             <strong>Send money</strong>
//             <small>Transfer tUSD8</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Receive operation coming soon.")}
//           >
//             <span className="operation-icon blue">↓</span>
//             <strong>Receive money</strong>
//             <small>Get paid in tUSD8</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Transaction history coming soon.")}
//           >
//             <span className="operation-icon purple">↻</span>
//             <strong>Transactions</strong>
//             <small>View your activity</small>
//           </button>
//         </div>
//       </section>

//       {/* RECENT ACTIVITY */}
//       <section className="success-activity">
//         <div className="section-heading">
//           <div>
//             <small>HISTORY</small>
//             <h2>Recent activity</h2>
//           </div>
//           <span className="mock-label">SAMPLE</span>
//         </div>

//         <div className="activity-list">
//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>
//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-positive">
//               +120.00 tUSD8
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon sent">↗</div>
//             <div className="activity-info">
//               <strong>Payment sent</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-negative">
//               -45.00 tUSD8
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>
//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-positive">
//               +300.00 tUSD8
//             </strong>
//           </div>
//         </div>
//       </section>

//       <footer className="success-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//     </main>
//   );
// };

// export default WalletSuccess;




// import React, { useEffect, useState } from "react";
// import { formatEther, formatUnits, type Address } from "viem";

// import "../Styles/WalletSuccess.css";

// import {
//   getCreditTokenBalance,
//   getTokenDecimals,
// } from "../lib/aevum/creditToken";

// import {
//   getUserBalance,
// } from "../lib/aevum/userAccount";

// interface WalletSuccessProps {
//   address: string;
//   onDisconnect: () => void;
// }

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   onDisconnect,
// }) => {
//   const [crdtBalance, setCrdtBalance] = useState("0");
//   const [accountBalance, setAccountBalance] = useState("0");

//   const [loadingBalance, setLoadingBalance] = useState(true);
//   const [balanceError, setBalanceError] = useState("");

//   // ==========================================
//   // LOAD BOTH ON-CHAIN BALANCES
//   // ==========================================

//   useEffect(() => {
//     let active = true;

//     // const loadBalances = async () => {
//     //   try {
//     //     setLoadingBalance(true);
//     //     setBalanceError("");

//     //     const walletAddress = address as Address;

//     //     const [
//     //       tokenBalance,
//     //       tokenDecimals,
//     //       userAccount,
//     //     ] = await Promise.all([
//     //       getCreditTokenBalance(walletAddress),
//     //       getTokenDecimals(),
//     //       getUserBalance(walletAddress),
//     //     ]);

//     //     if (!active) return;

//     //     // CreditToken balance
//     //     setCrdtBalance(
//     //       Number(
//     //         formatUnits(tokenBalance, tokenDecimals)
//     //       ).toLocaleString("en-US", {
//     //         maximumFractionDigits: 4,
//     //       })
//     //     );

//     //     // UserAccount native currency balance (wei -> ETH)
//     //     setAccountBalance(
//     //       Number(
//     //         formatEther(userAccount.balance)
//     //       ).toLocaleString("en-US", {
//     //         maximumFractionDigits: 6,
//     //       })
//     //     );

//     //     if (!userAccount.registered) {
//     //       setBalanceError(
//     //         "This wallet is not registered on Qpay."
//     //       );
//     //     }

//     //   } catch (error) {
//     //     console.error("Balance loading failed:", error);

//     //     if (active) {
//     //       setBalanceError(
//     //         error instanceof Error
//     //           ? error.message
//     //           : "Unable to load wallet balances."
//     //       );
//     //     }
//     //   } finally {
//     //     if (active) {
//     //       setLoadingBalance(false);
//     //     }
//     //   }
//     // };
    
// const loadBalances = async () => {
//   try {
//     setLoadingBalance(true);
//     setBalanceError("");

//     const walletAddress = address as Address;

//     const [
//       tokenBalance,
//       tokenDecimals,
//       userAccount,
//     ] = await Promise.all([
//       getCreditTokenBalance(walletAddress),
//       getTokenDecimals(),
//       getUserBalance(walletAddress),
//     ]);

//     if (!active) return;

//     // CRDT TOKEN BALANCE
//     setCrdtBalance(
//       Number(formatUnits(tokenBalance, tokenDecimals))
//         .toLocaleString("en-US", {
//           maximumFractionDigits: 4,
//         })
//     );

//     // USER ACCOUNT DATA
//     const registered = userAccount[1];
//     const nativeBalance = userAccount[3];

//     setAccountBalance(
//       Number(formatEther(nativeBalance))
//         .toLocaleString("en-US", {
//           maximumFractionDigits: 6,
//         })
//     );

//     if (!registered) {
//       setBalanceError(
//         "This wallet is not registered on Qpay."
//       );
//     }

//   } catch (error) {
//     console.error("Balance loading failed:", error);

//     if (active) {
//       setBalanceError(
//         error instanceof Error
//           ? error.message
//           : "Unable to load wallet balances."
//       );
//     }
//   } finally {
//     if (active) {
//       setLoadingBalance(false);
//     }
//   }
// };

//     loadBalances();

//     return () => {
//       active = false;
//     };
//   }, [address]);

//   // ==========================================
//   // COPY WALLET ADDRESS
//   // ==========================================

//   const copyAddress = async () => {
//     try {
//       await navigator.clipboard.writeText(address);
//     } catch {
//       console.error("Could not copy wallet address.");
//     }
//   };

//   return (
//     <main className="success-page">

//       {/* HEADER */}
//       <header className="success-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <div className="success-header-right">
//           <span className="connected-status">
//             <span /> Connected
//           </span>

//           <button
//             className="disconnect-btn"
//             onClick={onDisconnect}
//           >
//             Disconnect
//           </button>
//         </div>
//       </header>

//       {/* WELCOME */}
//       <section className="success-welcome">
//         <div className="success-badge">
//           <span>✓</span> WALLET CONNECTED
//         </div>

//         <h1>
//           Welcome to <span>Qpay.</span>
//         </h1>

//         <p>
//           Your wallet is connected. You're ready to explore Qpay.
//         </p>
//       </section>

//       {/* ACCOUNT */}
//       <section className="account-card">
//         <div className="account-card-top">
//           <span>YOUR WALLET</span>

//           <span className="account-network">
//             Aevum Testnet
//           </span>
//         </div>

//         <div className="account-address">
//           <span>{address}</span>

//           <button onClick={copyAddress}>
//             Copy ↗
//           </button>
//         </div>

//         <div className="account-divider" />

//         <div className="account-card-bottom">
//           <div>
//             <small>ACCOUNT STATUS</small>
//             <strong className="active-status">
//               ● Active
//             </strong>
//           </div>

//           <div>
//             <small>NETWORK</small>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div>
//             <small>CHAIN ID</small>
//             <strong>44005</strong>
//           </div>
//         </div>
//       </section>

//       {/* LIVE BALANCES */}
//       <section className="success-balance">

//         <div className="section-heading">
//           <div>
//             <small>BLOCKCHAIN DATA</small>
//             <h2>Your balances</h2>
//           </div>

//           <span className="mock-label">
//             LIVE ON-CHAIN
//           </span>
//         </div>

//         {balanceError && (
//           <div className="wallet-error">
//             {balanceError}
//           </div>
//         )}

//         <div className="balance-panel">
//           <div>
//             <span>CREDIT TOKEN BALANCE</span>

//             <h2>
//               {loadingBalance
//                 ? "Loading..."
//                 : `${crdtBalance} `}
//               {!loadingBalance && (
//                 <small>CRDT</small>
//               )}
//             </h2>

//             <p>
//               {loadingBalance
//                 ? "Fetching CreditToken balance..."
//                 : "Your available CRDT token balance"}
//             </p>
//           </div>

//           <div className="balance-symbol">
//             C
//           </div>
//         </div>

//         <div className="balance-panel account-balance-panel">
//           <div>
//             <span>USER ACCOUNT BALANCE</span>

//             <h2>
//               {loadingBalance
//                 ? "Loading..."
//                 : `${accountBalance} `}
//               {!loadingBalance && (
//                 <small>AVM</small>
//               )}
//             </h2>

//             <p>
//               {loadingBalance
//                 ? "Fetching UserAccount balance..."
//                 : "Native currency held in your UserAccount contract"}
//             </p>
//           </div>

//           <div className="balance-symbol">
//             Q
//           </div>
//         </div>

//       </section>

//       {/* OPERATIONS */}
//       <section className="success-operations">
//         <div className="section-heading">
//           <div>
//             <small>QUICK ACTIONS</small>
//             <h2>What would you like to do?</h2>
//           </div>
//         </div>

//         <div className="operation-grid">

//           <button
//             className="operation-card"
//             onClick={() => alert("Send operation coming soon.")}
//           >
//             <span className="operation-icon gold">↗</span>
//             <strong>Send money</strong>
//             <small>Transfer CRDT</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Receive operation coming soon.")}
//           >
//             <span className="operation-icon blue">↓</span>
//             <strong>Receive money</strong>
//             <small>Get paid in CRDT</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Transaction history coming soon.")}
//           >
//             <span className="operation-icon purple">↻</span>
//             <strong>Transactions</strong>
//             <small>View your activity</small>
//           </button>

//         </div>
//       </section>

//       {/* RECENT ACTIVITY */}
//       <section className="success-activity">
//         <div className="section-heading">
//           <div>
//             <small>HISTORY</small>
//             <h2>Recent activity</h2>
//           </div>

//           <span className="mock-label">SAMPLE</span>
//         </div>

//         <div className="activity-list">

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>

//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-positive">
//               +120.00 CRDT
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon sent">↗</div>

//             <div className="activity-info">
//               <strong>Payment sent</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-negative">
//               -45.00 CRDT
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>

//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-positive">
//               +300.00 CRDT
//             </strong>
//           </div>

//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="success-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//     </main>
//   );
// };

// export default WalletSuccess;



// import React, { useCallback, useEffect, useState } from "react";

// import {
//   formatEther,
//   formatUnits,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import "../Styles/WalletSuccess.css";

// import {
//   getCreditTokenBalance,
//   getTokenDecimals,
// } from "../lib/aevum/creditToken";

// import {
//   getUserBalance,
//   depositToUserAccount,
//   withdrawFromUserAccount,
// } from "../lib/aevum/userAccount";

// type Operation = "deposit" | "withdraw" | null;

// interface WalletSuccessProps {
//   address: string;
//   onDisconnect: () => void;
// }

// // declare global {
// //   interface Window {
// //     ethereum?: EIP1193Provider;
// //   }
// // }

// declare global {
//   interface Window {
//     ethereum?: import("viem").EIP1193Provider;
//   }
// }

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   onDisconnect,
// }) => {
//   const [crdtBalance, setCrdtBalance] = useState("0");
//   const [accountBalance, setAccountBalance] = useState("0");

//   const [loadingBalance, setLoadingBalance] = useState(true);
//   const [balanceError, setBalanceError] = useState("");

//   const [operation, setOperation] = useState<Operation>(null);
//   const [amount, setAmount] = useState("");

//   const [processing, setProcessing] = useState(false);
//   const [transactionError, setTransactionError] = useState("");
//   const [transactionHash, setTransactionHash] = useState("");

//   // LOAD LIVE BALANCES

//   const loadBalances = useCallback(async () => {
//     try {
//       setLoadingBalance(true);
//       setBalanceError("");

//       const walletAddress = address as Address;

//       const [
//         tokenBalance,
//         tokenDecimals,
//         userBalance,
//       ] = await Promise.all([
//         getCreditTokenBalance(walletAddress),
//         getTokenDecimals(),
//         getUserBalance(walletAddress),
//       ]);

//       setCrdtBalance(
//         Number(formatUnits(tokenBalance, tokenDecimals))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 4,
//           })
//       );

//       setAccountBalance(
//         Number(formatEther(userBalance))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 6,
//           })
//       );

//     } catch (error) {
//       console.error("Balance loading failed:", error);

//       setBalanceError(
//         error instanceof Error
//           ? error.message
//           : "Unable to load balances."
//       );
//     } finally {
//       setLoadingBalance(false);
//     }
//   }, [address]);

//   useEffect(() => {
//     void loadBalances();
//   }, [loadBalances]);

//   // COPY ADDRESS

//   const copyAddress = async () => {
//     try {
//       await navigator.clipboard.writeText(address);
//     } catch {
//       console.error("Could not copy wallet address.");
//     }
//   };

//   // OPEN OPERATION

//   const openOperation = (type: Operation) => {
//     setOperation(type);
//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   const closeOperation = () => {
//     if (processing) return;

//     setOperation(null);
//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   // DEPOSIT OR WITHDRAW

//   const executeOperation = async () => {
//     if (processing) return;

//     if (!window.ethereum) {
//       setTransactionError("MetaMask is not available.");
//       return;
//     }

//     if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
//       setTransactionError("Enter a valid amount.");
//       return;
//     }

//     try {
//       setProcessing(true);
//       setTransactionError("");
//       setTransactionHash("");

//       const walletAddress = address as Address;

//       const accounts = await window.ethereum.request({
//         method: "eth_accounts",
//       }) as string[];

//       if (
//         !accounts?.some(
//           (account) =>
//             account.toLowerCase() === walletAddress.toLowerCase()
//         )
//       ) {
//         throw new Error(
//           "Please reconnect the wallet used to access Qpay."
//         );
//       }

//       let hash: `0x${string}`;

//       if (operation === "deposit") {
//         hash = await depositToUserAccount(
//           window.ethereum,
//           walletAddress,
//           amount
//         );
//       } else if (operation === "withdraw") {
//         hash = await withdrawFromUserAccount(
//           window.ethereum,
//           walletAddress,
//           amount
//         );
//       } else {
//         return;
//       }

//       setTransactionHash(hash);

//       await loadBalances();

//       setAmount("");

//     } catch (error) {
//       console.error("Transaction failed:", error);

//       const walletError = error as {
//         code?: number;
//         message?: string;
//       };

//       if (walletError.code === 4001) {
//         setTransactionError("Transaction rejected in MetaMask.");
//       } else {
//         setTransactionError(
//           walletError.message || "Transaction failed."
//         );
//       }
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <main className="success-page">

//       {/* HEADER */}

//       <header className="success-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <div className="success-header-right">
//           <span className="connected-status">
//             <span /> Connected
//           </span>

//           <button
//             className="disconnect-btn"
//             onClick={onDisconnect}
//           >
//             Disconnect
//           </button>
//         </div>
//       </header>

//       {/* WELCOME */}

//       <section className="success-welcome">
//         <div className="success-badge">
//           <span>✓</span> WALLET CONNECTED
//         </div>

//         <h1>
//           Welcome to <span>Qpay.</span>
//         </h1>

//         <p>
//           Your wallet is connected. You're ready to explore Qpay.
//         </p>
//       </section>

//       {/* ACCOUNT */}

//       <section className="account-card">

//         <div className="account-card-top">
//           <span>YOUR WALLET</span>

//           <span className="account-network">
//             Aevum Testnet
//           </span>
//         </div>

//         <div className="account-address">
//           <span>{address}</span>

//           <button onClick={copyAddress}>
//             Copy ↗
//           </button>
//         </div>

//         <div className="account-divider" />

//         <div className="account-card-bottom">
//           <div>
//             <small>ACCOUNT STATUS</small>
//             <strong className="active-status">
//               ● Active
//             </strong>
//           </div>

//           <div>
//             <small>NETWORK</small>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div>
//             <small>CHAIN ID</small>
//             <strong>44005</strong>
//           </div>
//         </div>
//       </section>

//       {/* LIVE BALANCES */}

//       <section className="success-balance">

//         <div className="section-heading">
//           <div>
//             <small>BLOCKCHAIN DATA</small>
//             <h2>Your balances</h2>
//           </div>

//           <button
//             className="disconnect-btn"
//             onClick={() => void loadBalances()}
//             disabled={loadingBalance}
//           >
//             ↻ Refresh
//           </button>
//         </div>

//         {balanceError && (
//           <div className="wallet-error">
//             {balanceError}
//           </div>
//         )}

//         {/* CRDT */}

//         <div className="balance-panel">
//           <div>
//             <span>CREDIT TOKEN BALANCE</span>

//             <h2>
//               {loadingBalance ? "Loading..." : crdtBalance}
//               {!loadingBalance && <small> CRDT</small>}
//             </h2>

//             <p>Your available CreditToken balance.</p>
//           </div>

//           <div className="balance-symbol">
//             C
//           </div>
//         </div>

//         {/* TQDAY */}

//         <div className="balance-panel account-balance-panel">
//           <div>
//             <span>USER ACCOUNT BALANCE</span>

//             <h2>
//               {loadingBalance ? "Loading..." : accountBalance}
//               {!loadingBalance && <small> TQDAY</small>}
//             </h2>

//             <p>
//               Native TQDAY deposited into your Qpay UserAccount.
//             </p>
//           </div>

//           <div className="balance-symbol">
//             Q
//           </div>
//         </div>

//       </section>

//       {/* OPERATIONS */}

//       <section className="success-operations">

//         <div className="section-heading">
//           <div>
//             <small>QUICK ACTIONS</small>
//             <h2>Manage your TQDAY</h2>
//           </div>
//         </div>

//         <div className="operation-grid">

//           <button
//             className="operation-card"
//             onClick={() => openOperation("deposit")}
//           >
//             <span className="operation-icon gold">↓</span>
//             <strong>Deposit TQDAY</strong>
//             <small>Add funds to your Qpay account</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => openOperation("withdraw")}
//           >
//             <span className="operation-icon blue">↗</span>
//             <strong>Withdraw TQDAY</strong>
//             <small>Return funds to your connected wallet</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Transaction history coming soon.")}
//           >
//             <span className="operation-icon purple">↻</span>
//             <strong>Transactions</strong>
//             <small>View your activity</small>
//           </button>

//         </div>
//       </section>

//       {/* RECENT ACTIVITY */}

//       <section className="success-activity">

//         <div className="section-heading">
//           <div>
//             <small>HISTORY</small>
//             <h2>Recent activity</h2>
//           </div>

//           <span className="mock-label">SAMPLE</span>
//         </div>

//         <div className="activity-list">

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>

//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-positive">
//               +120.00 CRDT
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon sent">↗</div>

//             <div className="activity-info">
//               <strong>Payment sent</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-negative">
//               -45.00 CRDT
//             </strong>
//           </div>

//         </div>
//       </section>

//       {/* DEPOSIT / WITHDRAW MODAL */}

//       {operation && (
//         <div
//           className="wallet-overlay"
//           onClick={closeOperation}
//         >
//           <div
//             className="wallet-modal"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <button
//               className="modal-close"
//               onClick={closeOperation}
//               disabled={processing}
//               aria-label="Close modal"
//             >
//               ×
//             </button>

//             <div className="modal-logo">
//               Q<span>pay</span>
//             </div>

//             <div className="modal-icon">
//               <span>
//                 {operation === "deposit" ? "↓" : "↗"}
//               </span>
//             </div>

//             <div className="modal-heading">
//               <h2>
//                 {operation === "deposit"
//                   ? "Deposit TQDAY"
//                   : "Withdraw TQDAY"}
//               </h2>

//               <p>
//                 {operation === "deposit"
//                   ? "Deposit native TQDAY into your Qpay UserAccount."
//                   : "Withdraw your UserAccount balance to your connected wallet."}
//               </p>
//             </div>

//             <label htmlFor="tqday-amount">
//               Amount (TQDAY)
//             </label>

//             <input
//               id="tqday-amount"
//               type="number"
//               min="0"
//               step="any"
//               placeholder="0.00"
//               value={amount}
//               onChange={(event) => setAmount(event.target.value)}
//               disabled={processing}
//             />

//             {operation === "withdraw" && (
//               <p>
//                 Available balance: {accountBalance} TQDAY
//               </p>
//             )}

//             {transactionError && (
//               <div className="wallet-error">
//                 {transactionError}
//               </div>
//             )}

//             {transactionHash && (
//               <div className="wallet-security">
//                 <strong>Transaction confirmed!</strong>
//                 <p>
//                   Transaction hash:
//                 </p>
//                 <a
//                   href={`https://explorer.aevum.io/tx/${transactionHash}`}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   View transaction ↗
//                 </a>
//               </div>
//             )}

//             <button
//               className="metamask-btn"
//               onClick={executeOperation}
//               disabled={processing || !amount}
//             >
//               <span className="metamask-text">
//                 <strong>
//                   {processing
//                     ? "Processing transaction..."
//                     : operation === "deposit"
//                       ? "Confirm deposit"
//                       : "Confirm withdrawal"}
//                 </strong>

//                 <small>MetaMask secure transaction</small>
//               </span>

//               <span className="metamask-arrow">↗</span>
//             </button>

//             <div className="modal-security">
//               <span>✦</span>
//               Transactions require your wallet approval.
//             </div>

//           </div>
//         </div>
//       )}

//       {/* FOOTER */}

//       <footer className="success-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//     </main>
//   );
// };

// export default WalletSuccess;


// last

// import React, { useCallback, useEffect, useState } from "react";

// import {
//   formatEther,
//   formatUnits,
//   type Address,
// } from "viem";

// import "../Styles/WalletSuccess.css";

// import {
//   getCreditTokenBalance,
//   getTokenDecimals,
// } from "../lib/aevum/creditToken";

// import {
//   getUserBalance,
//   depositToUserAccount,
//   withdrawFromUserAccount,
// } from "../lib/aevum/userAccount";

// type Operation = "deposit" | "withdraw" | null;

// interface WalletSuccessProps {
//   address: string;
//   onDisconnect: () => void;
// }

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   onDisconnect,
// }) => {
//   const [crdtBalance, setCrdtBalance] = useState("0");
//   const [accountBalance, setAccountBalance] = useState("0");

//   const [loadingBalance, setLoadingBalance] = useState(true);
//   const [balanceError, setBalanceError] = useState("");

//   const [operation, setOperation] = useState<Operation>(null);
//   const [amount, setAmount] = useState("");

//   const [processing, setProcessing] = useState(false);
//   const [transactionError, setTransactionError] = useState("");
//   const [transactionHash, setTransactionHash] = useState("");

//   // ==========================================
//   // LOAD LIVE BLOCKCHAIN BALANCES
//   // ==========================================

//   const loadBalances = useCallback(async () => {
//     try {
//       setLoadingBalance(true);
//       setBalanceError("");

//       const walletAddress = address as Address;

//       const [
//         tokenBalance,
//         tokenDecimals,
//         userBalance,
//       ] = await Promise.all([
//         getCreditTokenBalance(walletAddress),
//         getTokenDecimals(),
//         getUserBalance(walletAddress),
//       ]);

//       setCrdtBalance(
//         Number(formatUnits(tokenBalance, tokenDecimals))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 4,
//           })
//       );

//       // UserAccount stores native TQDAY in wei.
//       // setAccountBalance(
//       //   Number(formatEther(userBalance))
//       //     .toLocaleString("en-US", {
//       //       maximumFractionDigits: 6,
//       //     })
//       // );
      

// const actualBalance = userBalance[3];

// setAccountBalance(
//   Number(formatEther(actualBalance))
//     .toLocaleString("en-US", {
//       maximumFractionDigits: 6,
//     })
// );
//     } catch (error) {
//       console.error("Balance loading failed:", error);

//       setBalanceError(
//         error instanceof Error
//           ? error.message
//           : "Unable to load wallet balances."
//       );
//     } finally {
//       setLoadingBalance(false);
//     }
//   }, [address]);

//   useEffect(() => {
//     void loadBalances();
//   }, [loadBalances]);

//   // ==========================================
//   // COPY ADDRESS
//   // ==========================================

//   const copyAddress = async () => {
//     try {
//       await navigator.clipboard.writeText(address);
//     } catch {
//       console.error("Could not copy wallet address.");
//     }
//   };

//   // ==========================================
//   // OPEN / CLOSE OPERATION
//   // ==========================================

//   const openOperation = (type: Operation) => {
//     setOperation(type);
//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   const closeOperation = () => {
//     if (processing) return;

//     setOperation(null);
//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   // ==========================================
//   // DEPOSIT / WITHDRAW TQDAY
//   // ==========================================

//   const executeOperation = async () => {
//     if (processing) return;

//     const provider = window.ethereum;

//     if (!provider) {
//       setTransactionError("MetaMask is not available.");
//       return;
//     }

//     if (
//       !amount ||
//       !Number.isFinite(Number(amount)) ||
//       Number(amount) <= 0
//     ) {
//       setTransactionError("Enter a valid amount.");
//       return;
//     }

//     try {
//       setProcessing(true);
//       setTransactionError("");
//       setTransactionHash("");

//       const walletAddress = address as Address;

//       // Verify the connected wallet.
//       const accounts = await provider.request({
//         method: "eth_accounts",
//       }) as string[];

//       if (
//         !accounts?.some(
//           (account) =>
//             account.toLowerCase() === walletAddress.toLowerCase()
//         )
//       ) {
//         throw new Error(
//           "Please reconnect the wallet used to access Qpay."
//         );
//       }

//       let hash: `0x${string}`;

//       if (operation === "deposit") {
//         hash = await depositToUserAccount(
//           provider,
//           walletAddress,
//           amount
//         );
//       } else if (operation === "withdraw") {
//         hash = await withdrawFromUserAccount(
//           provider,
//           walletAddress,
//           amount
//         );
//       } else {
//         throw new Error("Please select a valid operation.");
//       }

//       setTransactionHash(hash);

//       // Refresh blockchain balances after the transaction.
//       await loadBalances();

//       setAmount("");

//     } catch (error) {
//       console.error("Transaction failed:", error);

//       const walletError = error as {
//         code?: number;
//         message?: string;
//       };

//       if (walletError.code === 4001) {
//         setTransactionError(
//           "Transaction rejected in MetaMask."
//         );
//       } else {
//         setTransactionError(
//           walletError.message || "Transaction failed."
//         );
//       }
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <main className="success-page">

//       {/* HEADER */}

//       <header className="success-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <div className="success-header-right">
//           <span className="connected-status">
//             <span /> Connected
//           </span>

//           <button
//             className="disconnect-btn"
//             onClick={onDisconnect}
//           >
//             Disconnect
//           </button>
//         </div>
//       </header>

//       {/* WELCOME */}

//       <section className="success-welcome">
//         <div className="success-badge">
//           <span>✓</span> WALLET CONNECTED
//         </div>

//         <h1>
//           Welcome to <span>Qpay.</span>
//         </h1>

//         <p>
//           Your wallet is connected. You're ready to explore Qpay.
//         </p>
//       </section>

//       {/* ACCOUNT */}

//       <section className="account-card">

//         <div className="account-card-top">
//           <span>YOUR WALLET</span>

//           <span className="account-network">
//             Aevum Testnet
//           </span>
//         </div>

//         <div className="account-address">
//           <span>{address}</span>

//           <button onClick={copyAddress}>
//             Copy ↗
//           </button>
//         </div>

//         <div className="account-divider" />

//         <div className="account-card-bottom">
//           <div>
//             <small>ACCOUNT STATUS</small>
//             <strong className="active-status">
//               ● Active
//             </strong>
//           </div>

//           <div>
//             <small>NETWORK</small>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div>
//             <small>CHAIN ID</small>
//             <strong>44005</strong>
//           </div>
//         </div>

//       </section>

//       {/* LIVE BALANCES */}

//       <section className="success-balance">

//         <div className="section-heading">
//           <div>
//             <small>BLOCKCHAIN DATA</small>
//             <h2>Your balances</h2>
//           </div>

//           <button
//             className="disconnect-btn"
//             onClick={() => void loadBalances()}
//             disabled={loadingBalance}
//           >
//             ↻ Refresh
//           </button>
//         </div>

//         {balanceError && (
//           <div className="wallet-error">
//             {balanceError}
//           </div>
//         )}

//         {/* CRDT BALANCE */}

//         <div className="balance-panel">
//           <div>
//             <span>CREDIT TOKEN BALANCE</span>

//             <h2>
//               {loadingBalance ? "Loading..." : crdtBalance}
//               {!loadingBalance && <small> CRDT</small>}
//             </h2>

//             <p>
//               Your available CreditToken balance.
//             </p>
//           </div>

//           <div className="balance-symbol">
//             C
//           </div>
//         </div>

//         {/* TQDAY USER ACCOUNT BALANCE */}

//         <div className="balance-panel account-balance-panel">
//           <div>
//             <span>USER ACCOUNT BALANCE</span>

//             <h2>
//               {loadingBalance ? "Loading..." : accountBalance}
//               {!loadingBalance && <small> TQDAY</small>}
//             </h2>

//             <p>
//               Native TQDAY deposited into your Qpay UserAccount.
//             </p>
//           </div>

//           <div className="balance-symbol">
//             Q
//           </div>
//         </div>

//       </section>

//       {/* QUICK OPERATIONS */}

//       <section className="success-operations">

//         <div className="section-heading">
//           <div>
//             <small>QUICK ACTIONS</small>
//             <h2>Manage your TQDAY</h2>
//           </div>
//         </div>

//         <div className="operation-grid">

//           <button
//             className="operation-card"
//             onClick={() => openOperation("deposit")}
//           >
//             <span className="operation-icon gold">↓</span>
//             <strong>Deposit TQDAY</strong>
//             <small>Add funds to your Qpay account</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => openOperation("withdraw")}
//           >
//             <span className="operation-icon blue">↗</span>
//             <strong>Withdraw TQDAY</strong>
//             <small>Return funds to your connected wallet</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Transaction history coming soon.")}
//           >
//             <span className="operation-icon purple">↻</span>
//             <strong>Transactions</strong>
//             <small>View your activity</small>
//           </button>

//         </div>

//       </section>

//       {/* RECENT ACTIVITY */}

//       <section className="success-activity">

//         <div className="section-heading">
//           <div>
//             <small>HISTORY</small>
//             <h2>Recent activity</h2>
//           </div>

//           <span className="mock-label">SAMPLE</span>
//         </div>

//         <div className="activity-list">

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>

//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-positive">
//               +120.00 CRDT
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon sent">↗</div>

//             <div className="activity-info">
//               <strong>Payment sent</strong>
//               <small>Sample transaction</small>
//             </div>

//             <strong className="activity-negative">
//               -45.00 CRDT
//             </strong>
//           </div>

//         </div>

//       </section>

//       {/* DEPOSIT / WITHDRAW MODAL */}

//       {operation && (
//         <div
//           className="wallet-overlay"
//           onClick={closeOperation}
//         >
//           <div
//             className="wallet-modal"
//             onClick={(event) => event.stopPropagation()}
//           >

//             <button
//               className="modal-close"
//               onClick={closeOperation}
//               disabled={processing}
//               aria-label="Close modal"
//             >
//               ×
//             </button>

//             <div className="modal-logo">
//               Q<span>pay</span>
//             </div>

//             <div className="modal-icon">
//               <span>
//                 {operation === "deposit" ? "↓" : "↗"}
//               </span>
//             </div>

//             <div className="modal-heading">
//               <h2>
//                 {operation === "deposit"
//                   ? "Deposit TQDAY"
//                   : "Withdraw TQDAY"}
//               </h2>

//               <p>
//                 {operation === "deposit"
//                   ? "Deposit native TQDAY into your Qpay UserAccount."
//                   : "Withdraw your UserAccount balance to your connected wallet."}
//               </p>
//             </div>

//             <label htmlFor="tqday-amount">
//               Amount (TQDAY)
//             </label>

//             <input
//               id="tqday-amount"
//               type="number"
//               min="0"
//               step="any"
//               placeholder="0.00"
//               value={amount}
//               onChange={(event) => setAmount(event.target.value)}
//               disabled={processing}
//             />

//             {operation === "withdraw" && (
//               <p>
//                 Available balance: {accountBalance} TQDAY
//               </p>
//             )}

//             {transactionError && (
//               <div className="wallet-error">
//                 {transactionError}
//               </div>
//             )}

//             {transactionHash && (
//               <div className="wallet-security">
//                 <strong>Transaction confirmed!</strong>

//                 <p>Transaction hash:</p>

//                 <a
//                   href={`https://explorer.aevum.io/tx/${transactionHash}`}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   View transaction ↗
//                 </a>
//               </div>
//             )}

//             <button
//               className="metamask-btn"
//               onClick={executeOperation}
//               disabled={
//                 processing ||
//                 !amount ||
//                 !Number.isFinite(Number(amount)) ||
//                 Number(amount) <= 0
//               }
//             >
//               <span className="metamask-text">
//                 <strong>
//                   {processing
//                     ? "Processing transaction..."
//                     : operation === "deposit"
//                       ? "Confirm deposit"
//                       : "Confirm withdrawal"}
//                 </strong>

//                 <small>MetaMask secure transaction</small>
//               </span>

//               <span className="metamask-arrow">↗</span>
//             </button>

//             <div className="modal-security">
//               <span>✦</span>
//               Transactions require your wallet approval.
//             </div>

//           </div>
//         </div>
//       )}

//       {/* FOOTER */}

//       <footer className="success-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//     </main>
//   );
// };

// export default WalletSuccess;


import React, { useCallback, useEffect, useState } from "react";
import {
  formatEther,
  formatUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import "../Styles/WalletSuccess.css";

import {
  getCreditTokenBalance,
  getTokenDecimals,
} from "../lib/aevum/creditToken";

import {
  getUserBalance,
  depositToUserAccount,
  withdrawFromUserAccount,
} from "../lib/aevum/userAccount";

type Operation = "deposit" | "withdraw" | null;

interface WalletSuccessProps {
  address: string;
  provider: EIP1193Provider;
  onDisconnect: () => void;
}

const WalletSuccess: React.FC<WalletSuccessProps> = ({
  address,
  provider,
  onDisconnect,
}) => {
  const [crdtBalance, setCrdtBalance] = useState("0");
  const [accountBalance, setAccountBalance] = useState("0");

  const [loadingBalance, setLoadingBalance] = useState(true);
  const [balanceError, setBalanceError] = useState("");

  const [operation, setOperation] = useState<Operation>(null);
  const [amount, setAmount] = useState("");

  const [processing, setProcessing] = useState(false);
  const [transactionError, setTransactionError] = useState("");
  const [transactionHash, setTransactionHash] = useState("");

  // ==========================================
  // LOAD LIVE BLOCKCHAIN BALANCES
  // ==========================================

  const loadBalances = useCallback(async () => {
    try {
      setLoadingBalance(true);
      setBalanceError("");

      const walletAddress = address as Address;

      const [tokenBalance, tokenDecimals, userBalance] =
        await Promise.all([
          getCreditTokenBalance(walletAddress),
          getTokenDecimals(),
          getUserBalance(walletAddress),
        ]);

      setCrdtBalance(
        Number(formatUnits(tokenBalance, tokenDecimals))
          .toLocaleString("en-US", {
            maximumFractionDigits: 4,
          })
      );

      setAccountBalance(
        Number(formatEther(userBalance))
          .toLocaleString("en-US", {
            maximumFractionDigits: 6,
          })
      );
    } catch (error) {
      console.error("Balance loading failed:", error);

      setBalanceError(
        error instanceof Error
          ? error.message
          : "Unable to load wallet balances."
      );
    } finally {
      setLoadingBalance(false);
    }
  }, [address]);

  useEffect(() => {
    void loadBalances();
  }, [loadBalances]);

  // ==========================================
  // COPY WALLET ADDRESS
  // ==========================================

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch (error) {
      console.error("Could not copy wallet address:", error);
    }
  };

  // ==========================================
  // OPEN / CLOSE OPERATION
  // ==========================================

  const openOperation = (type: Operation) => {
    setOperation(type);
    setAmount("");
    setTransactionError("");
    setTransactionHash("");
  };

  const closeOperation = () => {
    if (processing) return;

    setOperation(null);
    setAmount("");
    setTransactionError("");
    setTransactionHash("");
  };

  // ==========================================
  // DEPOSIT / WITHDRAW TQDAY
  // ==========================================

  const executeOperation = async () => {
    if (processing) return;

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setTransactionError("Enter a valid amount.");
      return;
    }

    try {
      setProcessing(true);
      setTransactionError("");
      setTransactionHash("");

      const walletAddress = address as Address;

      // Verify that the selected wallet is still connected.
      const accounts = await provider.request({
        method: "eth_accounts",
      }) as string[];

      const isConnected = accounts?.some(
        (account) =>
          account.toLowerCase() === walletAddress.toLowerCase()
      );

      if (!isConnected) {
        throw new Error(
          "Your connected wallet has changed or disconnected. Please reconnect."
        );
      }

      // Verify network.
      const chainId = await provider.request({
        method: "eth_chainId",
      });

      if (Number(chainId) !== 44005) {
        throw new Error(
          "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
        );
      }

      let hash: `0x${string}`;

      if (operation === "deposit") {
        hash = await depositToUserAccount(
          provider,
          walletAddress,
          amount
        );
      } else if (operation === "withdraw") {
        hash = await withdrawFromUserAccount(
          provider,
          walletAddress,
          amount
        );
      } else {
        throw new Error("Please select a valid operation.");
      }

      setTransactionHash(hash);
      setAmount("");

      // Reload balances after successful transaction confirmation.
      await loadBalances();

    } catch (error) {
      console.error("Transaction failed:", error);

      const walletError = error as {
        code?: number;
        message?: string;
      };

      if (walletError.code === 4001) {
        setTransactionError(
          "Transaction rejected in MetaMask."
        );
      } else if (walletError.code === -32002) {
        setTransactionError(
          "A wallet request is already pending. Check MetaMask."
        );
      } else {
        setTransactionError(
          walletError.message || "Transaction failed."
        );
      }
    } finally {
      setProcessing(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <main className="success-page">

      {/* HEADER */}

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

      {/* WELCOME */}

      <section className="success-welcome">
        <div className="success-badge">
          <span>✓</span> WALLET CONNECTED
        </div>

        <h1>
          Welcome to <span>Qpay.</span>
        </h1>

        <p>
          Your wallet is connected. You're ready to explore Qpay.
        </p>
      </section>

      {/* ACCOUNT */}

      <section className="account-card">
        <div className="account-card-top">
          <span>YOUR WALLET</span>
          <span className="account-network">
            Aevum Testnet
          </span>
        </div>

        <div className="account-address">
          <span>{address}</span>

          <button onClick={copyAddress}>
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

      {/* LIVE BALANCES */}

      <section className="success-balance">
        <div className="section-heading">
          <div>
            <small>BLOCKCHAIN DATA</small>
            <h2>Your balances</h2>
          </div>

          <button
            className="disconnect-btn"
            onClick={() => void loadBalances()}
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

        {/* CRDT BALANCE */}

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

        {/* TQDAY BALANCE */}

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
      </section>

      {/* QUICK OPERATIONS */}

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
            onClick={() => openOperation("deposit")}
          >
            <span className="operation-icon gold">↓</span>
            <strong>Deposit TQDAY</strong>
            <small>Add funds to your Qpay account</small>
          </button>

          <button
            className="operation-card"
            onClick={() => openOperation("withdraw")}
          >
            <span className="operation-icon blue">↗</span>
            <strong>Withdraw TQDAY</strong>
            <small>Return funds to your connected wallet</small>
          </button>

          <button
            className="operation-card"
            onClick={() =>
              alert("Transaction history coming soon.")
            }
          >
            <span className="operation-icon purple">↻</span>
            <strong>Transactions</strong>
            <small>View your activity</small>
          </button>
        </div>
      </section>

      {/* RECENT ACTIVITY */}

      <section className="success-activity">
        <div className="section-heading">
          <div>
            <small>HISTORY</small>
            <h2>Recent activity</h2>
          </div>

          <span className="mock-label">SAMPLE</span>
        </div>

        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon received">↓</div>

            <div className="activity-info">
              <strong>Payment received</strong>
              <small>Sample transaction</small>
            </div>

            <strong className="activity-positive">
              +120.00 CRDT
            </strong>
          </div>

          <div className="activity-item">
            <div className="activity-icon sent">↗</div>

            <div className="activity-info">
              <strong>Payment sent</strong>
              <small>Sample transaction</small>
            </div>

            <strong className="activity-negative">
              -45.00 CRDT
            </strong>
          </div>
        </div>
      </section>

      {/* DEPOSIT / WITHDRAW MODAL */}

      {operation && (
        <div
          className="wallet-overlay"
          onClick={closeOperation}
        >
          <div
            className="wallet-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeOperation}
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
              onChange={(event) =>
                setAmount(event.target.value)
              }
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
                  href={`https://explorer.aevum.io/tx/${transactionHash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View transaction ↗
                </a>
              </div>
            )}

            <button
              className="metamask-btn"
              onClick={executeOperation}
              disabled={
                processing ||
                !amount ||
                !Number.isFinite(Number(amount)) ||
                Number(amount) <= 0
              }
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
      )}

      {/* FOOTER */}

      <footer className="success-footer">
        <span>Qpay © 2026</span>
        <span>Payments, simplified.</span>
      </footer>

    </main>
  );
};

export default WalletSuccess;




// import React from "react";
// import "../Styles/WalletSuccess.css";

// interface WalletSuccessProps {
//   address: string;
//   onDisconnect: () => void;
// }

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   onDisconnect,
// }) => {
//   const copyAddress = async () => {
//     try {
//       await navigator.clipboard.writeText(address);
//     } catch {
//       console.error("Could not copy wallet address.");
//     }
//   };

//   return (
//     <main className="success-page">

//       {/* HEADER */}
//       <header className="success-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <div className="success-header-right">
//           <span className="connected-status">
//             <span /> Connected
//           </span>

//           <button
//             className="disconnect-btn"
//             onClick={onDisconnect}
//           >
//             Disconnect
//           </button>
//         </div>
//       </header>

//       {/* WELCOME */}
//       <section className="success-welcome">
//         <div className="success-badge">
//           <span>✓</span> WALLET CONNECTED
//         </div>

//         <h1>
//           Welcome to <span>Qpay.</span>
//         </h1>

//         <p>
//           Your wallet is connected. You're ready to explore Qpay.
//         </p>
//       </section>

//       {/* ACCOUNT */}
//       <section className="account-card">
//         <div className="account-card-top">
//           <span>YOUR WALLET</span>
//           <span className="account-network">
//             Ethereum wallet
//           </span>
//         </div>

//         <div className="account-address">
//           <span>{address}</span>

//           <button onClick={copyAddress}>
//             Copy ↗
//           </button>
//         </div>

//         <div className="account-divider" />

//         <div className="account-card-bottom">
//           <div>
//             <small>ACCOUNT STATUS</small>
//             <strong className="active-status">
//               ● Active
//             </strong>
//           </div>

//           <div>
//             <small>NETWORK</small>
//             <strong>Aevum Testnet</strong>
//           </div>

//           <div>
//             <small>CHAIN ID</small>
//             <strong>44005</strong>
//           </div>
//         </div>
//       </section>

//       {/* BALANCE */}
//       <section className="success-balance">
//         <div className="section-heading">
//           <div>
//             <small>OVERVIEW</small>
//             <h2>Your balance</h2>
//           </div>

//           <span className="mock-label">DEMO DATA</span>
//         </div>

//         <div className="balance-panel">
//           <div>
//             <span>AVAILABLE BALANCE</span>
//             <h2>1,250.00 <small>tUSD8</small></h2>
//             <p>Mock balance · Not live blockchain data</p>
//           </div>

//           <div className="balance-symbol">Q</div>
//         </div>
//       </section>

//       {/* OPERATIONS */}
//       <section className="success-operations">
//         <div className="section-heading">
//           <div>
//             <small>QUICK ACTIONS</small>
//             <h2>What would you like to do?</h2>
//           </div>
//         </div>

//         <div className="operation-grid">
//           <button
//             className="operation-card"
//             onClick={() => alert("Send operation coming soon.")}
//           >
//             <span className="operation-icon gold">↗</span>
//             <strong>Send money</strong>
//             <small>Transfer tUSD8</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Receive operation coming soon.")}
//           >
//             <span className="operation-icon blue">↓</span>
//             <strong>Receive money</strong>
//             <small>Get paid in tUSD8</small>
//           </button>

//           <button
//             className="operation-card"
//             onClick={() => alert("Transaction history coming soon.")}
//           >
//             <span className="operation-icon purple">↻</span>
//             <strong>Transactions</strong>
//             <small>View your activity</small>
//           </button>
//         </div>
//       </section>

//       {/* RECENT ACTIVITY */}
//       <section className="success-activity">
//         <div className="section-heading">
//           <div>
//             <small>HISTORY</small>
//             <h2>Recent activity</h2>
//           </div>
//           <span className="mock-label">SAMPLE</span>
//         </div>

//         <div className="activity-list">
//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>
//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-positive">
//               +120.00 tUSD8
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon sent">↗</div>
//             <div className="activity-info">
//               <strong>Payment sent</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-negative">
//               -45.00 tUSD8
//             </strong>
//           </div>

//           <div className="activity-item">
//             <div className="activity-icon received">↓</div>
//             <div className="activity-info">
//               <strong>Payment received</strong>
//               <small>Sample transaction</small>
//             </div>
//             <strong className="activity-positive">
//               +300.00 tUSD8
//             </strong>
//           </div>
//         </div>
//       </section>

//       <footer className="success-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//     </main>
//   );
// };

// export default WalletSuccess;