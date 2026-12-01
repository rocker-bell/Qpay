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



