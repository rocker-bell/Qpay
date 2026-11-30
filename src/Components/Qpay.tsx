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




import React, { useState } from "react";
import "../Styles/Qpay.css";
import type { EIP1193Provider } from "viem";
import WalletModal, {
  type ModalMode,
} from "../utils/WalletModal";

import WalletSuccess from "./WalletSuccess";

const Qpay: React.FC = () => {
  const [modal, setModal] = useState<ModalMode | null>(null);
  const [wallet, setWallet] = useState("");

  // OPEN LOGIN OR REGISTER
  const openModal = (mode: ModalMode) => {
    setModal(mode);
  };

  // CLOSE MODAL
  const closeModal = () => {
    setModal(null);
  };

  // // SUCCESSFUL WALLET CONNECTION
  // const handleConnected = (address: string) => {
  //   setWallet(address);
  //   setModal(null);
  // };

  // // DISCONNECT WALLET
  // const handleDisconnect = () => {
  //   setWallet("");
  //   setModal(null);
  // };

  // // SHOW SUCCESS DASHBOARD AFTER CONNECTION
  // if (wallet) {
  //   return (
  //     <WalletSuccess
  //       address={wallet}
  //       onDisconnect={handleDisconnect}
  //     />
  //   );
  // }
 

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
};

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

      {/* HEADER */}
      <header className="qpay-header">
        <div className="qpay-logo">
          Q<span>pay</span>
          <div className="logo-dot" />
        </div>

        <nav className="qpay-nav">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#security">Security</a>
        </nav>

        <div className="qpay-actions">
          <button
            className="login-btn"
            onClick={() => openModal("login")}
          >
            Log in
          </button>

          <button
            className="signup-btn"
            onClick={() => openModal("register")}
          >
            Create account <span>↗</span>
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="qpay-hero">

        <div className="hero-content">

          <div className="hero-label">
            <span className="status-dot" />
            SIMPLE. FAST. SECURE.
          </div>

          <h1>
            Money moves.
            <br />
            <span>Without limits.</span>
          </h1>

          <p>
            A simpler way to send, receive and manage
            your money. Welcome to a new way of paying.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => openModal("register")}
            >
              Get started <span>↗</span>
            </button>

            <button className="secondary-btn">
              Explore Qpay
            </button>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✦</span>
            Payments made simple.
          </div>

        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-visual">

          <div className="visual-glow" />

          <div className="dashboard-card">

            <div className="dashboard-top">
              <span>Qpay <b>Dashboard</b></span>
              <span>•••</span>
            </div>

            <div className="balance-label">
              TOTAL BALANCE
            </div>

            <div className="balance-amount">
              $12,480<span>.00</span>
            </div>

            <div className="balance-change">
              ↗ 12.8% this month
            </div>

            <div className="dashboard-divider" />

            <div className="quick-actions">
              <div>
                <span className="quick-icon send">↗</span>
                <small>Send</small>
              </div>

              <div>
                <span className="quick-icon receive">↓</span>
                <small>Receive</small>
              </div>

              <div>
                <span className="quick-icon more">＋</span>
                <small>More</small>
              </div>
            </div>

            <div className="dashboard-divider" />

            <div className="transactions-heading">
              Recent activity
              <span>View all ↗</span>
            </div>

            <div className="transaction">
              <div className="transaction-icon">A</div>

              <div className="transaction-info">
                <b>Alex Morgan</b>
                <small>Payment received</small>
              </div>

              <strong className="positive">
                +$240.00
              </strong>
            </div>

            <div className="transaction">
              <div className="transaction-icon blue">J</div>

              <div className="transaction-info">
                <b>James Wilson</b>
                <small>Payment sent</small>
              </div>

              <strong>-$85.00</strong>
            </div>

          </div>

          <div className="floating-tag">
            <span>✦</span> Fast payments
          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="qpay-bottom" id="features">

        <div>
          <span className="bottom-number">01</span>
          <h3>Instant transfers</h3>
          <p>Move money with ease.</p>
        </div>

        <div>
          <span className="bottom-number">02</span>
          <h3>Simple payments</h3>
          <p>Less friction, more freedom.</p>
        </div>

        <div>
          <span className="bottom-number">03</span>
          <h3>Built for everyone</h3>
          <p>Your money, your control.</p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="qpay-footer">
        <span>Qpay © 2026</span>
        <span>Payments, simplified.</span>
      </footer>

      {/* WALLET MODAL */}
      {modal && (
        <WalletModal
          mode={modal}
          onClose={closeModal}
          onConnected={handleConnected}
          onSwitchMode={setModal}
        />
      )}

    </main>
  );
};

export default Qpay;

