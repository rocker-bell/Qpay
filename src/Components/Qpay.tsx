// import React, { useState } from "react";
// import "../Styles/Qpay.css";

// import WalletModal, {
//   type ModalMode,
// } from "../utils/WalletModal";

// const Qpay: React.FC = () => {
//   const [modal, setModal] = useState<ModalMode | null>(null);
//   const [wallet, setWallet] = useState("");

//   const openModal = (mode: ModalMode) => {
//     setModal(mode);
//   };

//   const closeModal = () => {
//     setModal(null);
//   };

//   return (
//     <main className="qpay">

//       {/* HEADER */}
//       <header className="qpay-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <nav className="qpay-nav">
//           <a href="#features">Features</a>
//           <a href="#about">About</a>
//           <a href="#security">Security</a>
//         </nav>

//         <div className="qpay-actions">
//           {wallet ? (
//             <button className="login-btn">
//               {wallet.slice(0, 6)}...{wallet.slice(-4)}
//             </button>
//           ) : (
//             <>
//               <button
//                 className="login-btn"
//                 onClick={() => openModal("login")}
//               >
//                 Log in
//               </button>

//               <button
//                 className="signup-btn"
//                 onClick={() => openModal("register")}
//               >
//                 Create account <span>↗</span>
//               </button>
//             </>
//           )}
//         </div>
//       </header>

//       {/* HERO */}
//       <section className="qpay-hero">

//         <div className="hero-content">
//           <div className="hero-label">
//             <span className="status-dot" />
//             SIMPLE. FAST. SECURE.
//           </div>

//           <h1>
//             Money moves.
//             <br />
//             <span>Without limits.</span>
//           </h1>

//           <p>
//             A simpler way to send, receive and manage
//             your money. Welcome to a new way of paying.
//           </p>

//           <div className="hero-buttons">
//             <button
//               className="primary-btn"
//               onClick={() => openModal("register")}
//             >
//               Get started <span>↗</span>
//             </button>

//             <button className="secondary-btn">
//               Explore Qpay
//             </button>
//           </div>

//           <div className="hero-trust">
//             <span className="trust-icon">✦</span>
//             Payments made simple.
//           </div>
//         </div>

//         {/* DASHBOARD PREVIEW */}
//         <div className="hero-visual">
//           <div className="visual-glow" />

//           <div className="dashboard-card">

//             <div className="dashboard-top">
//               <span>Qpay <b>Dashboard</b></span>
//               <span>•••</span>
//             </div>

//             <div className="balance-label">
//               TOTAL BALANCE
//             </div>

//             <div className="balance-amount">
//               $12,480<span>.00</span>
//             </div>

//             <div className="balance-change">
//               ↗ 12.8% this month
//             </div>

//             <div className="dashboard-divider" />

//             <div className="quick-actions">
//               <div>
//                 <span className="quick-icon send">↗</span>
//                 <small>Send</small>
//               </div>

//               <div>
//                 <span className="quick-icon receive">↓</span>
//                 <small>Receive</small>
//               </div>

//               <div>
//                 <span className="quick-icon more">＋</span>
//                 <small>More</small>
//               </div>
//             </div>

//             <div className="dashboard-divider" />

//             <div className="transactions-heading">
//               Recent activity
//               <span>View all ↗</span>
//             </div>

//             <div className="transaction">
//               <div className="transaction-icon">A</div>

//               <div className="transaction-info">
//                 <b>Alex Morgan</b>
//                 <small>Payment received</small>
//               </div>

//               <strong className="positive">
//                 +$240.00
//               </strong>
//             </div>

//             <div className="transaction">
//               <div className="transaction-icon blue">J</div>

//               <div className="transaction-info">
//                 <b>James Wilson</b>
//                 <small>Payment sent</small>
//               </div>

//               <strong>-$85.00</strong>
//             </div>

//           </div>

//           <div className="floating-tag">
//             <span>✦</span> Fast payments
//           </div>
//         </div>

//       </section>

//       {/* FEATURES */}
//       <section className="qpay-bottom" id="features">

//         <div>
//           <span className="bottom-number">01</span>
//           <h3>Instant transfers</h3>
//           <p>Move money with ease.</p>
//         </div>

//         <div>
//           <span className="bottom-number">02</span>
//           <h3>Simple payments</h3>
//           <p>Less friction, more freedom.</p>
//         </div>

//         <div>
//           <span className="bottom-number">03</span>
//           <h3>Built for everyone</h3>
//           <p>Your money, your control.</p>
//         </div>

//       </section>

//       {/* FOOTER */}
//       <footer className="qpay-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//       {/* WALLET MODAL COMPONENT */}
//       {modal && (
//         <WalletModal
//           mode={modal}
//           onClose={closeModal}
//           onConnected={setWallet}
//           onSwitchMode={() => {}}
//         />
//       )}

//     </main>
//   );
// };

// export default Qpay;




// import React, { useState } from "react";
// import "../Styles/Qpay.css";
// import type { EIP1193Provider } from "viem";
// import WalletModal, {
//   type ModalMode,
// } from "../utils/WalletModal";

// import WalletSuccess from "./WalletSuccess";

// const Qpay: React.FC = () => {
//   const [modal, setModal] = useState<ModalMode | null>(null);
//   const [wallet, setWallet] = useState("");

//   // OPEN LOGIN OR REGISTER
//   const openModal = (mode: ModalMode) => {
//     setModal(mode);
//   };

//   // CLOSE MODAL
//   const closeModal = () => {
//     setModal(null);
//   };

//   // // SUCCESSFUL WALLET CONNECTION
//   // const handleConnected = (address: string) => {
//   //   setWallet(address);
//   //   setModal(null);
//   // };

//   // // DISCONNECT WALLET
//   // const handleDisconnect = () => {
//   //   setWallet("");
//   //   setModal(null);
//   // };

//   // // SHOW SUCCESS DASHBOARD AFTER CONNECTION
//   // if (wallet) {
//   //   return (
//   //     <WalletSuccess
//   //       address={wallet}
//   //       onDisconnect={handleDisconnect}
//   //     />
//   //   );
//   // }
 

// const [walletProvider, setWalletProvider] =
//   useState<EIP1193Provider | null>(null);

// const handleConnected = (
//   address: string,
//   provider: EIP1193Provider
// ) => {
//   setWallet(address);
//   setWalletProvider(provider);
//   setModal(null);
// };

// const handleDisconnect = () => {
//   setWallet("");
//   setWalletProvider(null);
//   setModal(null);
// };

// if (wallet && walletProvider) {
//   return (
//     <WalletSuccess
//       address={wallet}
//       provider={walletProvider}
//       onDisconnect={handleDisconnect}
//     />
//   );
// }

//   return (
//     <main className="qpay">

//       {/* HEADER */}
//       <header className="qpay-header">
//         <div className="qpay-logo">
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </div>

//         <nav className="qpay-nav">
//           <a href="#features">Features</a>
//           <a href="#about">About</a>
//           <a href="#security">Security</a>
//         </nav>

//         <div className="qpay-actions">
//           <button
//             className="login-btn"
//             onClick={() => openModal("login")}
//           >
//             Log in
//           </button>

//           <button
//             className="signup-btn"
//             onClick={() => openModal("register")}
//           >
//             Create account <span>↗</span>
//           </button>
//         </div>
//       </header>

//       {/* HERO */}
//       <section className="qpay-hero">

//         <div className="hero-content">

//           <div className="hero-label">
//             <span className="status-dot" />
//             SIMPLE. FAST. SECURE.
//           </div>

//           <h1>
//             Money moves.
//             <br />
//             <span>Without limits.</span>
//           </h1>

//           <p>
//             A simpler way to send, receive and manage
//             your money. Welcome to a new way of paying.
//           </p>

//           <div className="hero-buttons">
//             <button
//               className="primary-btn"
//               onClick={() => openModal("register")}
//             >
//               Get started <span>↗</span>
//             </button>

//             <button className="secondary-btn">
//               Explore Qpay
//             </button>
//           </div>

//           <div className="hero-trust">
//             <span className="trust-icon">✦</span>
//             Payments made simple.
//           </div>

//         </div>

//         {/* DASHBOARD PREVIEW */}
//         <div className="hero-visual">

//           <div className="visual-glow" />

//           <div className="dashboard-card">

//             <div className="dashboard-top">
//               <span>Qpay <b>Dashboard</b></span>
//               <span>•••</span>
//             </div>

//             <div className="balance-label">
//               TOTAL BALANCE
//             </div>

//             <div className="balance-amount">
//               $12,480<span>.00</span>
//             </div>

//             <div className="balance-change">
//               ↗ 12.8% this month
//             </div>

//             <div className="dashboard-divider" />

//             <div className="quick-actions">
//               <div>
//                 <span className="quick-icon send">↗</span>
//                 <small>Send</small>
//               </div>

//               <div>
//                 <span className="quick-icon receive">↓</span>
//                 <small>Receive</small>
//               </div>

//               <div>
//                 <span className="quick-icon more">＋</span>
//                 <small>More</small>
//               </div>
//             </div>

//             <div className="dashboard-divider" />

//             <div className="transactions-heading">
//               Recent activity
//               <span>View all ↗</span>
//             </div>

//             <div className="transaction">
//               <div className="transaction-icon">A</div>

//               <div className="transaction-info">
//                 <b>Alex Morgan</b>
//                 <small>Payment received</small>
//               </div>

//               <strong className="positive">
//                 +$240.00
//               </strong>
//             </div>

//             <div className="transaction">
//               <div className="transaction-icon blue">J</div>

//               <div className="transaction-info">
//                 <b>James Wilson</b>
//                 <small>Payment sent</small>
//               </div>

//               <strong>-$85.00</strong>
//             </div>

//           </div>

//           <div className="floating-tag">
//             <span>✦</span> Fast payments
//           </div>

//         </div>

//       </section>

//       {/* FEATURES */}
//       <section className="qpay-bottom" id="features">

//         <div>
//           <span className="bottom-number">01</span>
//           <h3>Instant transfers</h3>
//           <p>Move money with ease.</p>
//         </div>

//         <div>
//           <span className="bottom-number">02</span>
//           <h3>Simple payments</h3>
//           <p>Less friction, more freedom.</p>
//         </div>

//         <div>
//           <span className="bottom-number">03</span>
//           <h3>Built for everyone</h3>
//           <p>Your money, your control.</p>
//         </div>

//       </section>

//       {/* FOOTER */}
//       <footer className="qpay-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//       {/* WALLET MODAL */}
//       {modal && (
//         <WalletModal
//           mode={modal}
//           onClose={closeModal}
//           onConnected={handleConnected}
//           onSwitchMode={setModal}
//         />
//       )}

//     </main>
//   );
// };

// export default Qpay;

import React, { useState } from "react";
import type { EIP1193Provider } from "viem";

import "../Styles/Qpay.css";

import QpayNav from "./QpayNav";
import QpayHero from "./QpayHero";
import QpayFooter from "./QpayFooter";

import Features from "./Features";
import About from "./About";
import Security from "./Security";

import WalletModal, {
  type ModalMode,
} from "../utils/WalletModal";

import WalletSuccess from "./WalletSuccess";

type Page = "home" | "features" | "about" | "security";

const Qpay: React.FC = () => {
  const [page, setPage] = useState<Page>("home");

  const [modal, setModal] = useState<ModalMode | null>(null);

  const [wallet, setWallet] = useState("");
  const [walletProvider, setWalletProvider] =
    useState<EIP1193Provider | null>(null);

  const handleConnected = (
    address: string,
    provider: EIP1193Provider
  ) => {
    setWallet(address);
    setWalletProvider(provider);
    setModal(null);
  };

  const handleDisconnect = () => {
    setWallet("");
    setWalletProvider(null);
    setModal(null);
    setPage("home");
  };

  const openModal = (mode: ModalMode) => {
    setModal(mode);
  };

  // Connected wallet dashboard
  if (wallet && walletProvider) {
    return (
      <WalletSuccess
        address={wallet}
        provider={walletProvider}
        onDisconnect={handleDisconnect}
      />
    );
  }

  return (
    <main className="qpay">

      {/* NAVIGATION */}
      <QpayNav
        currentPage={page}
        onNavigate={setPage}
        onLogin={() => openModal("login")}
        onRegister={() => openModal("register")}
      />

      {/* MAIN CONTENT */}
      <div className="qpay-main">

        {page === "home" && (
          <QpayHero
            onGetStarted={() => openModal("register")}
            onExplore={() => setPage("features")}
          />
        )}

        {page === "features" && <Features />}

        {page === "about" && <About />}

        {page === "security" && <Security />}

      </div>

      {/* FOOTER */}
      <QpayFooter />

      {/* WALLET MODAL */}
      {modal && (
        <WalletModal
          mode={modal}
          onClose={() => setModal(null)}
          onConnected={handleConnected}
          onSwitchMode={setModal}
        />
      )}

    </main>
  );
};

export default Qpay;

// import React, { useState } from "react";
// import "../Styles/Qpay.css";
// import type { EIP1193Provider } from "viem";

// import WalletModal, {
//   type ModalMode,
// } from "../utils/WalletModal";

// import WalletSuccess from "./WalletSuccess";

// type Page = "home" | "features" | "about" | "security";

// const Qpay: React.FC = () => {
//   const [modal, setModal] = useState<ModalMode | null>(null);
//   const [wallet, setWallet] = useState("");
//   const [walletProvider, setWalletProvider] =
//     useState<EIP1193Provider | null>(null);

//   const [activePage, setActivePage] = useState<Page>("home");

//   // ==========================================
//   // WALLET MODAL
//   // ==========================================

//   const openModal = (mode: ModalMode) => {
//     setModal(mode);
//   };

//   const closeModal = () => {
//     setModal(null);
//   };

//   // ==========================================
//   // WALLET CONNECTION
//   // ==========================================

//   const handleConnected = (
//     address: string,
//     provider: EIP1193Provider
//   ) => {
//     setWallet(address);
//     setWalletProvider(provider);
//     setModal(null);
//   };

//   const handleDisconnect = () => {
//     setWallet("");
//     setWalletProvider(null);
//     setModal(null);
//     setActivePage("home");
//   };

//   // ==========================================
//   // SHOW WALLET DASHBOARD
//   // ==========================================

//   if (wallet && walletProvider) {
//     return (
//       <WalletSuccess
//         address={wallet}
//         provider={walletProvider}
//         onDisconnect={handleDisconnect}
//       />
//     );
//   }

//   // ==========================================
//   // PAGE NAVIGATION
//   // ==========================================

//   const navigateTo = (page: Page) => {
//     setActivePage(page);
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // ==========================================
//   // RENDER
//   // ==========================================

//   return (
//     <main className="qpay">

//       {/* ======================================
//           HEADER
//       ====================================== */}

//       <header className="qpay-header">

//         <button
//           className="qpay-logo"
//           onClick={() => navigateTo("home")}
//           aria-label="Go to Qpay homepage"
//         >
//           Q<span>pay</span>
//           <div className="logo-dot" />
//         </button>

//         <nav className="qpay-nav">

//           <button
//             className={activePage === "features" ? "active" : ""}
//             onClick={() => navigateTo("features")}
//           >
//             Features
//           </button>

//           <button
//             className={activePage === "about" ? "active" : ""}
//             onClick={() => navigateTo("about")}
//           >
//             About
//           </button>

//           <button
//             className={activePage === "security" ? "active" : ""}
//             onClick={() => navigateTo("security")}
//           >
//             Security
//           </button>

//         </nav>

//         <div className="qpay-actions">

//           <button
//             className="login-btn"
//             onClick={() => openModal("login")}
//           >
//             Log in
//           </button>

//           <button
//             className="signup-btn"
//             onClick={() => openModal("register")}
//           >
//             Create account <span>↗</span>
//           </button>

//         </div>

//       </header>

//       {/* ======================================
//           HOME PAGE
//       ====================================== */}

//       {activePage === "home" && (

//         <section className="qpay-hero">

//           <div className="hero-content">

//             <div className="hero-label">
//               <span className="status-dot" />
//               SIMPLE. FAST. SECURE.
//             </div>

//             <h1>
//               Money moves.
//               <br />
//               <span>Without limits.</span>
//             </h1>

//             <p>
//               A simpler way to send, receive and manage
//               your money. Welcome to a new way of paying.
//             </p>

//             <div className="hero-buttons">

//               <button
//                 className="primary-btn"
//                 onClick={() => openModal("register")}
//               >
//                 Get started <span>↗</span>
//               </button>

//               <button
//                 className="secondary-btn"
//                 onClick={() => navigateTo("features")}
//               >
//                 Explore Qpay
//               </button>

//             </div>

//             <div className="hero-trust">
//               <span className="trust-icon">✦</span>
//               Payments made simple.
//             </div>

//           </div>

//           {/* DASHBOARD PREVIEW */}

//           <div className="hero-visual">

//             <div className="visual-glow" />

//             <div className="dashboard-card">

//               <div className="dashboard-top">
//                 <span>
//                   Qpay <b>Dashboard</b>
//                 </span>
//                 <span>•••</span>
//               </div>

//               <div className="balance-label">
//                 TOTAL BALANCE
//               </div>

//               <div className="balance-amount">
//                 $12,480<span>.00</span>
//               </div>

//               <div className="balance-change">
//                 ↗ 12.8% this month
//               </div>

//               <div className="dashboard-divider" />

//               <div className="quick-actions">

//                 <div>
//                   <span className="quick-icon send">↗</span>
//                   <small>Send</small>
//                 </div>

//                 <div>
//                   <span className="quick-icon receive">↓</span>
//                   <small>Receive</small>
//                 </div>

//                 <div>
//                   <span className="quick-icon more">＋</span>
//                   <small>More</small>
//                 </div>

//               </div>

//               <div className="dashboard-divider" />

//               <div className="transactions-heading">
//                 Recent activity
//                 <span>View all ↗</span>
//               </div>

//               <div className="transaction">

//                 <div className="transaction-icon">
//                   A
//                 </div>

//                 <div className="transaction-info">
//                   <b>Alex Morgan</b>
//                   <small>Payment received</small>
//                 </div>

//                 <strong className="positive">
//                   +$240.00
//                 </strong>

//               </div>

//               <div className="transaction">

//                 <div className="transaction-icon blue">
//                   J
//                 </div>

//                 <div className="transaction-info">
//                   <b>James Wilson</b>
//                   <small>Payment sent</small>
//                 </div>

//                 <strong>
//                   -$85.00
//                 </strong>

//               </div>

//             </div>

//             <div className="floating-tag">
//               <span>✦</span> Fast payments
//             </div>

//           </div>

//         </section>

//       )}

//       {/* ======================================
//           FEATURES PAGE
//       ====================================== */}

//       {activePage === "features" && (

//         <section className="qpay-inner-page qpay-features-page">

//           <div className="qpay-page-label">
//             WHAT WE OFFER
//           </div>

//           <h1>
//             Everything you need.
//             <br />
//             <span>One simple platform.</span>
//           </h1>

//           <p className="qpay-page-description">
//             Qpay combines blockchain technology and simple
//             payment experiences to make managing digital
//             payments easier.
//           </p>

//           <div className="qpay-feature-grid">

//             <article className="qpay-feature-card">
//               <span>↗</span>
//               <h3>Instant Transfers</h3>
//               <p>
//                 Send TQDAY to registered Qpay users through
//                 smart contracts.
//               </p>
//             </article>

//             <article className="qpay-feature-card">
//               <span>◈</span>
//               <h3>Blockchain Payments</h3>
//               <p>
//                 Transactions are recorded and verifiable
//                 on Aevum Testnet.
//               </p>
//             </article>

//             <article className="qpay-feature-card">
//               <span>◎</span>
//               <h3>Wallet Integration</h3>
//               <p>
//                 Connect your wallet and manage your account
//                 directly.
//               </p>
//             </article>

//             <article className="qpay-feature-card">
//               <span>↻</span>
//               <h3>Transaction History</h3>
//               <p>
//                 Review deposits, withdrawals and transfers
//                 from your account.
//               </p>
//             </article>

//             <article className="qpay-feature-card">
//               <span>◉</span>
//               <h3>Live Balances</h3>
//               <p>
//                 View your latest blockchain account and
//                 token balances.
//               </p>
//             </article>

//             <article className="qpay-feature-card">
//               <span>⌘</span>
//               <h3>Simple Experience</h3>
//               <p>
//                 A clean interface designed to make Web3
//                 payments accessible.
//               </p>
//             </article>

//           </div>

//           <button
//             className="qpay-page-cta"
//             onClick={() => openModal("register")}
//           >
//             Get started ↗
//           </button>

//         </section>

//       )}

//       {/* ======================================
//           ABOUT PAGE
//       ====================================== */}

//       {activePage === "about" && (

//         <section className="qpay-inner-page qpay-about-page">

//           <div className="qpay-page-label">
//             ABOUT QPAY
//           </div>

//           <h1>
//             Redefining how
//             <br />
//             <span>digital payments move.</span>
//           </h1>

//           <p className="qpay-page-description">
//             Qpay is a blockchain-powered payment application
//             built on Aevum Testnet, designed to make digital
//             transactions simpler, more transparent and accessible.
//           </p>

//           <div className="qpay-about-panel">

//             <div>
//               <span>01</span>
//               <h3>Our Mission</h3>
//               <p>
//                 Make blockchain payments easier to understand
//                 and use through a straightforward payment experience.
//               </p>
//             </div>

//             <div>
//               <span>02</span>
//               <h3>Our Technology</h3>
//               <p>
//                 Smart contracts and wallet integration power
//                 Qpay's account management and payment functionality.
//               </p>
//             </div>

//             <div>
//               <span>03</span>
//               <h3>Our Ecosystem</h3>
//               <p>
//                 Built as part of the Aevum Builder Challenge,
//                 exploring practical blockchain payment applications.
//               </p>
//             </div>

//           </div>

//           <div className="qpay-about-tag">
//             BUILT ON AEVUM TESTNET · CHAIN ID 44005
//           </div>

//           <div className="qpay-challenge-panel">

//             <div className="qpay-page-label">
//               AEVUM BUILDER CHALLENGE #1
//             </div>

//             <h2>
//               Building the future of stablecoin payments.
//             </h2>

//             <p>
//               Qpay is developed in the spirit of the Aevum
//               Builder Challenge: creating practical blockchain
//               payment applications using the Aevum Testnet.
//             </p>

//             <div className="qpay-challenge-tags">
//               <span>Smart Contracts</span>
//               <span>Web3</span>
//               <span>Digital Payments</span>
//               <span>Aevum Testnet</span>
//             </div>

//           </div>

//         </section>

//       )}

//       {/* ======================================
//           SECURITY PAGE
//       ====================================== */}

//       {activePage === "security" && (

//         <section className="qpay-inner-page qpay-security-page">

//           <div className="qpay-page-label">
//             SECURITY & TRUST
//           </div>

//           <h1>
//             Your wallet.
//             <br />
//             <span>Your control.</span>
//           </h1>

//           <p className="qpay-page-description">
//             Qpay uses wallet authorization and smart-contract
//             validation to provide a transparent payment experience.
//           </p>

//           <div className="qpay-security-grid">

//             <article className="qpay-security-card">
//               <div className="qpay-security-icon">⌑</div>
//               <h3>Wallet Authorization</h3>
//               <p>
//                 Transactions require approval through your
//                 connected wallet.
//               </p>
//             </article>

//             <article className="qpay-security-card">
//               <div className="qpay-security-icon">◇</div>
//               <h3>Smart Contract Validation</h3>
//               <p>
//                 Account registration, recipient validation and
//                 balance checks are handled by the smart contract.
//               </p>
//             </article>

//             <article className="qpay-security-card">
//               <div className="qpay-security-icon">◈</div>
//               <h3>On-chain Transparency</h3>
//               <p>
//                 Confirmed blockchain transactions can be
//                 independently verified using their transaction hashes.
//               </p>
//             </article>

//             <article className="qpay-security-card">
//               <div className="qpay-security-icon">✓</div>
//               <h3>Network Verification</h3>
//               <p>
//                 Qpay checks that your connected wallet is using
//                 Aevum Testnet before submitting transactions.
//               </p>
//             </article>

//           </div>

//           <p className="qpay-security-note">
//             Always verify transaction details before approving
//             them in your wallet. These features do not constitute
//             an independent security audit.
//           </p>

//         </section>

//       )}

//       {/* ======================================
//           FOOTER
//       ====================================== */}

//       <footer className="qpay-footer">
//         <span>Qpay © 2026</span>
//         <span>Payments, simplified.</span>
//       </footer>

//       {/* ======================================
//           WALLET MODAL
//       ====================================== */}

//       {modal && (

//         <WalletModal
//           mode={modal}
//           onClose={closeModal}
//           onConnected={handleConnected}
//           onSwitchMode={setModal}
//         />

//       )}

//     </main>
//   );
// };

// export default Qpay;


