import React, { useState } from "react";
import type { EIP1193Provider } from "viem";

import "../Styles/Qpay.css";

import QpayNav, { type Page } from "./QpayNav";
import QpayHero from "./QpayHero";
import QpayFooter from "./QpayFooter";

import Features from "./Features";
import About from "./About";
import Security from "./Security";
import Contact from "./ContactUs";
import ContactRequestTracker from "./ContactRequestTracker";

import WalletModal, {
  type ModalMode,
} from "../utils/WalletModal";

import WalletSuccess from "./WalletSuccess";

// type Page = "home" | "features" | "about" | "security" | "contact";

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

        {page === "contact" && <Contact />}

        {page === "track" && <ContactRequestTracker/>}

      </div>

      {/* FOOTER */}
      <QpayFooter
  onContact={() => setPage("contact")}
  onTrackRequest={() => setPage("track")}
/>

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
