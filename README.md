<!-- # QPay

**QPay** is a simple, Venmo-style stablecoin payment app built on the [QDay Aevum testnet](https://explorer-test.qday.info). Send and receive **tUSD8** to any address — with or without a pre-existing wallet.

> Built for the **Aevum Builder Challenge #1** — Hackathon by QDay.io.
> Based on the [Aevum Starter Kit](https://github.com/qday-io/aevum-starter-kit) (MIT, PQA Labs).

---

## Objective

Most crypto payment tools are built for developers. QPay is built for everyone else.

The goal is to create a **clean, mobile-first payment experience** on QDay Aevum that:

1. **Removes barriers to entry** — users can generate a fresh Aevum wallet directly in the browser. No MetaMask install required to get started.
2. **Makes sending tUSD8 as simple as Venmo** — enter an address or scan a QR code, type an amount and optional note, hit Send.
3. **Goes gasless by default** — payments use EIP-3009 `receiveWithAuthorization` so the sender never needs native tQDAY gas tokens. A relayer covers gas.
4. **Keeps everything on Aevum** — every transfer is settled on-chain, verifiable on the [Aevum Explorer](https://explorer-test.qday.info), not on any other chain.
5. **Demonstrates a production-ready pattern** — scoped signed authorizations, anti-replay nonces, rate-limited relayer, and a live activity feed.

---

## Network

| | |
|---|---|
| **Network** | QDay Aevum Testnet |
| **Chain ID** | `44005` |
| **RPC** | `https://rpc-test.qday.info` |
| **Explorer** | https://explorer-test.qday.info |
| **Gas token** | tQDAY (18 decimals) |
| **Stablecoin** | tUSD8 — `0x456569838f1d43009A91ebA4263147Afd7233483` (6 decimals, EIP-3009) |
| **EVM version** | Shanghai (no Cancun opcodes) |

---

## Features

- 🔑 **In-browser wallet generation** — create a new Aevum-compatible wallet from scratch, encrypted in `localStorage`.
- 🦊 **Connect existing wallet** — MetaMask, Rabby, or any WalletConnect-compatible wallet via RainbowKit.
- 💸 **Send tUSD8** — enter an address (or scan QR), amount, and optional note. Gasless by default via EIP-3009.
- 📥 **Receive** — display your address as a QR code and copyable text.
- 📋 **Activity feed** — real-time feed of all your past sends and receives, pulled from on-chain `Paid` events.
- 🔗 **Explorer links** — every transaction links directly to the Aevum Explorer.
- 📱 **Mobile-first** — responsive layout designed to work on phone screens.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        QPay Frontend                             │
│                 Vite + React + TypeScript                        │
│                                                                  │
│   ┌───────────┐  ┌───────────┐  ┌──────────┐  ┌────────────┐   │
│   │  Home /   │  │   Send    │  │ Receive  │  │  Account   │   │
│   │  Feed     │  │  tUSD8    │  │  (QR)   │  │  / Wallet  │   │
│   └───────────┘  └─────┬─────┘  └──────────┘  └─────┬──────┘   │
│                        │                             │           │
│         ┌──────────────┴────────────────────┐        │           │
│         │         src/lib/aevum/             │        │           │
│         │  chain.ts · contracts.ts           │        │           │
│         │  eip3009.ts · logs.ts              │        │           │
│         └──────────────┬────────────────────┘        │           │
│                        │                    viem      │           │
│         ┌──────────────┴────────────────────┐        │           │
│         │   wagmi + viem PublicClient        │        │           │
│         │   RainbowKit (wallet connect)      │  generatePrivateKey│
│         └──────────────┬────────────────────┘        │           │
└──────────────────────  │  ──────────────────────────────────────┘
                         │
              ┌──────────▼──────────────┐
              │   QDay Aevum Testnet    │
              │   Chain ID: 44005       │
              │                         │
              │  ┌───────────────────┐  │
              │  │   QPay.sol        │  │
              │  │  (payment contract)│  │
              │  └────────┬──────────┘  │
              │           │             │
              │  ┌────────▼──────────┐  │
              │  │  tUSD8 (ERC-20)   │  │
              │  │  EIP-3009 token   │  │
              │  └───────────────────┘  │
              └─────────────────────────┘
```

### Payment flow (gasless)

```
User types address + amount
  → Signs EIP-3009 ReceiveWithAuthorization (wallet or in-app key)
  → POST to /api/relay  (or direct submit if user holds tQDAY)
      Relayer calls QPay.payWithAuthorization(transferId, from, amount, …, sig)
      QPay calls tUSD8.receiveWithAuthorization(from, QPay, amount, …, sig)
      QPay transfers tUSD8 to recipient
      Emits: Paid(transferId, from, to, amount, note)
  → UI shows tx hash + Explorer link
```

### Wallet generation flow

```
"Create Account"
  → viem generatePrivateKey()         ← cryptographically random
  → privateKeyToAccount(key)          ← derives address
  → Encrypted with user password
  → Saved to localStorage
  → User funds via Discord faucet or QR code
  → Signs future payments with this key (no MetaMask needed)
```

---

## Project Structure

```
Qpay/
├── index.html                    # App entry point
├── package.json                  # Dependencies (viem, wagmi, RainbowKit, react-router-dom)
├── vite.config.ts                # Vite config with @ path alias and global shim
├── tsconfig.app.json             # TypeScript config (ES2023, bundler mode, @ alias)
├── tailwind.config.cjs           # Tailwind — QPay purple brand palette
├── postcss.config.cjs            # PostCSS for Tailwind
│
└── src/
    ├── main.tsx                  # React root — providers: wagmi, RainbowKit, react-query, router
    ├── App.tsx                   # Route definitions (/, /send, /receive, /account)
    │
    ├── lib/
    │   ├── aevum/                # Vendored Aevum chain helpers (from starter kit, MIT)
    │   │   ├── index.ts          # Re-exports everything
    │   │   ├── chain.ts          # aevumTestnet chain def, txUrl(), addressUrl()
    │   │   ├── contracts.ts      # TUSD8_ADDRESS, erc20Abi, eip3009Abi, qpayAbi
    │   │   ├── eip3009.ts        # paymentTypedData(), authorizationWindow()
    │   │   ├── logs.ts           # getLogsChunked() — 1000-block-safe log reader
    │   │   └── anvil.ts          # isAnvilAccount() — safety guard
    │   ├── wallet.ts             # generateWallet(), saveWallet(), loadWallet()
    │   ├── payments.ts           # sendPayment(), buildGaslessPayload()
    │   └── storage.ts            # Encrypted localStorage helpers
    │
    ├── components/
    │   ├── Layout.tsx            # Nav bar, bottom tab bar, network badge
    │   ├── WalletCard.tsx        # Balance display card
    │   ├── SendModal.tsx         # Amount + address entry sheet
    │   ├── ActivityItem.tsx      # Single tx row in feed
    │   ├── QRCode.tsx            # QR code display (receive page)
    │   └── TxStatus.tsx          # Pending / confirmed / error state
    │
    └── pages/
        ├── Home.tsx              # Balance + recent activity feed
        ├── Send.tsx              # Send tUSD8 flow
        ├── Receive.tsx           # QR code + copy address
        └── Account.tsx           # Wallet manager (create / connect / export)
```

---

## `src/lib/aevum/` — API Reference

This folder vendors the `@aevum-kit/aevum` package locally. Import from `@/lib/aevum`:

```ts
import {
  aevumTestnet,          // viem chain object (Chain ID 44005)
  TUSD8_ADDRESS,         // "0x456569838f1d43009A91ebA4263147Afd7233483"
  TUSD8_DECIMALS,        // 6
  erc20Abi,              // balanceOf, approve, transfer, allowance
  eip3009Abi,            // receiveWithAuthorization, authorizationState
  qpayAbi,               // pay, payWithAuthorization, isPaid, paymentOf
  paymentTypedData,      // builds EIP-712 typed data for signTypedData()
  authorizationWindow,   // { validAfter: 0n, validBefore: now + Ns }
  getLogsChunked,        // paginates eth_getLogs in ≤1000-block chunks
  txUrl,                 // "https://explorer-test.qday.info/tx/0x..."
  addressUrl,            // "https://explorer-test.qday.info/address/0x..."
  isAnvilAccount,        // guards against public anvil keys on testnet
} from "@/lib/aevum";
```

### Key functions

#### `paymentTypedData(chainId, tokenAddress, message)`
Builds the EIP-712 object to pass directly to `wallet.signTypedData()` or wagmi's `signTypedData`.

```ts
const { validAfter, validBefore } = authorizationWindow(600); // 10-min window
const typedData = paymentTypedData(44005, TUSD8_ADDRESS, {
  from: senderAddress,
  to: qpayContractAddress,   // MUST be the contract, not the recipient
  value: parseUnits("5.00", 6),
  validAfter,
  validBefore,
  nonce,                     // from QPay.authorizationNonce(transferId)
});
const sig = await walletClient.signTypedData({ account, ...typedData });
```

#### `getLogsChunked(publicClient, options)`
Reads contract events across any block range, automatically splitting into 1,000-block pages.

```ts
const logs = await getLogsChunked(publicClient, {
  address: QPAY_ADDRESS,
  event: parseAbiItem("event Paid(bytes32 indexed transferId, address indexed from, address indexed to, uint256 amount, string note)"),
  fromBlock: DEPLOY_BLOCK,
  onProgress: (done, total) => setProgress(Number(done * 100n / total)),
});
```

---

## Getting Started

### Prerequisites

- [Node.js 22+](https://nodejs.org)
- [pnpm](https://pnpm.io/installation) (or npm / yarn)
- [Foundry](https://book.getfoundry.sh/) for the smart contract (optional for frontend-only dev)

### Install

```bash
cd Qpay
npm install         # or: pnpm install
```

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
VITE_QPAY_ADDRESS=          # QPay contract address on Aevum testnet after deploy
VITE_DEPLOY_BLOCK=          # Block number your contract was deployed at
VITE_WC_PROJECT_ID=         # WalletConnect project ID (free at cloud.reown.com)
VITE_RELAYER_URL=           # Optional: URL of your gasless relayer backend
```

### Run locally

```bash
npm run dev         # http://localhost:5173
```

### Build

```bash
npm run build
npm run preview     # preview the production build locally
```

### Deploy to GitHub Pages

```bash
npm run deploy      # builds and pushes to gh-pages branch
```

---

## Smart Contract

The QPay smart contract (`contracts/src/QPay.sol`) extends the starter kit's `Checkout.sol` with:

- **Recipient field** — each transfer records `from`, `to`, `amount`, and a human-readable `note`.
- **P2P transfers** — payments go directly from sender to recipient, not to a fixed merchant.
- **EIP-3009 gasless mode** — same anti-replay nonce pattern from the starter kit.
- **Activity index** — events indexed on both `from` and `to` for easy feed queries.

Deploy with Foundry:

```bash
cd contracts
forge script script/Deploy.s.sol --rpc-url https://rpc-test.qday.info --account aevum-deployer --broadcast --legacy
```

Contract address → set as `VITE_QPAY_ADDRESS` in `.env.local`.

---

## Aevum-Specific Notes

| Gotcha | Detail |
|---|---|
| **EVM: Shanghai** | No Cancun opcodes. Don't use `MCOPY`, `TSTORE`, `TLOAD`, or OZ `*Transient` contracts. |
| **Log limit** | `eth_getLogs` max 1,000 blocks per call → use `getLogsChunked`. |
| **No WebSocket** | Poll with `http()` transport. `watchContractEvent` over WS won't connect. |
| **Legacy txs** | Send type-0 transactions (`type: "legacy"` in viem). |
| **Explorer verification** | Not available yet — link your repo + commit hash in submission instead. |
| **Gas faucet** | Join [QDay Discord](https://discord.gg/bYPhjmrSfK), verify, run `/faucet <address>` for 1 tQDAY + 5 tUSD8. |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Routing | React Router v7 |
| Blockchain client | viem v2 |
| Wallet integration | wagmi v2 + RainbowKit |
| Styling | Tailwind CSS |
| Chain helpers | `@/lib/aevum` (vendored from Aevum Starter Kit) |
| Smart contract | Solidity ^0.8.24, Foundry |
| Deployment | GitHub Pages (frontend), Aevum Testnet (contract) |

---

## Credits

- **Aevum Starter Kit** — [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © 2026 PQA Labs)
- **QDay Network** — [qday.io](https://qday.io)

---

MIT License — © 2026 QPay Contributors -->



# QPay — Programmable & Gasless Stablecoin Payments on QDay Aevum

<p align="center">
  <strong>A Venmo-style stablecoin payment app, user identity layer, and programmable payment infrastructure for the QDay Aevum ecosystem.</strong>
</p>

<p align="center">
  <a href="https://explorer-test.qday.info/"><img src="https://img.shields.io/badge/Network-QDay%20Aevum%20Testnet-6e56cf" alt="Network"></a>
  <a href="https://explorer-test.qday.info/"><img src="https://img.shields.io/badge/Chain%20ID-44005-blue" alt="Chain ID"></a>
  <a href="https://github.com/rocker-bell/Qpay"><img src="https://img.shields.io/badge/Challenge-Aevum%20Builder%20Challenge%20%231-orange" alt="Aevum Builder Challenge"></a>
  <a href="#14-license"><img src="https://img.shields.io/badge/License-MIT-green" alt="License"></a>
</p>

> **Built for:** [Aevum Builder Challenge #1](https://qday.io/) — Hackathon by QDay.io  
> **Based on:** [Aevum Starter Kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © 2026 PQA Labs)  
> **Repository:** [github.com/rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)  
> **Status:** Smart contract deployment & mobile-first DApp integration on QDay Aevum Testnet

---

## Table of Contents

- [1. Introduction & Objectives](#1-introduction--objectives)
- [2. Problem Statement & Core Principles](#2-problem-statement--core-principles)
- [3. Network Configuration](#3-network-configuration)
- [4. Features](#4-features)
- [5. System Architecture & Flows](#5-system-architecture--flows)
- [6. Smart Contracts](#6-smart-contracts)
  - [6.1 QPay (`QPay.sol`) — Gasless Stablecoin Payments](#61-qpay-qpaysol--gasless-stablecoin-payments)
  - [6.2 UserAccount (`UserAccount.sol`) — On-Chain Identity & Access](#62-useraccount-useraccountsol--on-chain-identity--access)
  - [6.3 CreditToken (`CRDT`) — Development ERC-20](#63-credittoken-crdt--development-erc-20)
- [7. Repository & Project Structure](#7-repository--project-structure)
- [8. Getting Started & Installation](#8-getting-started--installation)
  - [8.1 Frontend Setup (Vite + React)](#81-frontend-setup-vite--react)
  - [8.2 Smart Contract Setup (Foundry & Hardhat)](#82-smart-contract-setup-foundry--hardhat)
- [9. Aevum Helper SDK (`src/lib/aevum/`)](#9-aevum-helper-sdk-srclibaevum)
- [10. Aevum-Specific Engineering Notes](#10-aevum-specific-engineering-notes)
- [11. Tech Stack](#11-tech-stack)
- [12. Security & Access Control](#12-security--access-control)
- [13. Challenge Alignment, Roadmap & Future Vision](#13-challenge-alignment-roadmap--future-vision)
- [14. Links, Credits & License](#14-links-credits--license)

---

## 1. Introduction & Objectives

Most Web3 payment tools are built for developers—requiring browser extensions, native gas tokens, and raw contract calls before a user can send a single transaction. **QPay** is built for everyone else.

Developed on the **QDay Aevum Testnet**, QPay unifies a **mobile-first, Venmo-style payment application** with an **on-chain account and programmable token layer**. Users can send and receive **`tUSD8`** stablecoins to any address—with or without a pre-existing crypto wallet—while laying the groundwork for autonomous and recurring payment workflows.

### Core Objectives

1. **Zero-Friction Onboarding:** Users can generate an encrypted, Aevum-compatible wallet directly in the browser (no MetaMask install required) or connect an existing wallet via RainbowKit.
2. **Venmo-Simple Transfers:** Enter a recipient address or scan a QR code, add an amount and optional human-readable note, and hit **Send**.
3. **Gasless by Default:** Payments leverage **EIP-3009** (`receiveWithAuthorization`) so a relayer covers gas and senders never need native `tQDAY` tokens.
4. **On-Chain Identity & Programmability:** Combines `UserAccount` registration, `QPay` peer-to-peer transfers, and `CreditToken (CRDT)` ERC-20 infrastructure for future spending policies and agent workflows.
5. **100% Aevum Native:** Every settlement, `Paid` event log, and account state lives on QDay Aevum Testnet and links directly to the [Aevum Explorer](https://explorer-test.qday.info/).

---

## 2. Problem Statement & Core Principles

Traditional blockchain payment applications force users to interact directly with smart contracts without a user-friendly onboarding or identity layer, creating high friction for new users and complicating permission and history management.

QPay solves this around three foundational principles:

- **Simple Onboarding:** Users can create an in-browser encrypted wallet in seconds and optionally register their wallet on-chain via `UserAccount` to unlock protected features.
- **Transparent Transactions:** Account activities and P2P transfers emit indexed on-chain events (`Paid`) that populate a live activity feed verifiable on the QDay Explorer.
- **Programmable Payments:** Combining EIP-3009 gasless authorizations with modular ERC-20 and account contracts enables recurring payments, spending limits, and autonomous agent workflows.

---

## 3. Network Configuration

| Property | Value |
| :--- | :--- |
| **Network** | QDay Aevum Testnet |
| **Chain ID** | `44005` |
| **Public RPC** | `https://rpc-test.qday.info` (or `QDAY_RPC_TESTNET` in Hardhat) |
| **Explorer** | [explorer-test.qday.info](https://explorer-test.qday.info/) |
| **Native Gas Token** | `tQDAY` (18 decimals) |
| **Challenge Stablecoin** | `tUSD8` — `0x456569838f1d43009A91ebA4263147Afd7233483` (6 decimals, EIP-3009) |
| **EVM Target** | Shanghai (no Cancun opcodes) |

---

## 4. Features

- **In-Browser Wallet Generation:** Create a fresh Aevum-compatible wallet from scratch, encrypted with a user password in `localStorage`.
- **Existing Wallet Connection:** Connect MetaMask, Rabby, or any WalletConnect-compatible wallet via RainbowKit.
- **Gasless `tUSD8` Payments:** Send stablecoins with optional notes via EIP-3009 signed authorizations, with automatic fallback to direct submission if the user holds `tQDAY`.
- **QR Code Receiving:** Display your wallet address as a scannable QR code alongside one-tap copy.
- **On-Chain User Registration:** Associate wallet addresses with on-chain registration status and account metadata via `UserAccount`.
- **Real-Time Activity Feed:** Live history of incoming and outgoing transfers pulled from on-chain `Paid` events, with direct links to the Aevum Explorer.
- **Mobile-First Interface:** Responsive layout designed specifically for mobile screens.

---

## 5. System Architecture & Flows

### High-Level Architecture

```mermaid
flowchart TD
    A[User / Browser or External Wallet] --> B[QPay DApp Frontend - Vite + React + TS]
    B --> C{Wallet Layer}
    C -->|In-Browser Key| D[Encrypted localStorage + viem]
    C -->|External Wallet| E[wagmi + RainbowKit]
    D --> F[src/lib/aevum SDK Helpers]
    E --> F
    F --> G[QDay Aevum Testnet - Chain ID 44005]
    G --> H[QPay.sol - Gasless P2P Payments]
    G --> I[tUSD8 - EIP-3009 Stablecoin]
    G --> J[UserAccount.sol - On-Chain Registration]
    G --> K[CreditToken.sol - CRDT Dev ERC-20]
    H --> I
```

### Frontend & Contract Interaction Stack

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                             QPay Frontend                               │
│                      Vite + React + TypeScript                          │
│                                                                         │
│   ┌────────────┐   ┌────────────┐   ┌────────────┐   ┌──────────────┐   │
│   │   Home /   │   │    Send    │   │  Receive   │   │   Account /  │   │
│   │    Feed    │   │   tUSD8    │   │    (QR)    │   │    Wallet    │   │
│   └────────────┘   └──────┬─────┘   └────────────┘   └───────┬──────┘   │
│                           │                                  │          │
│            ┌──────────────┴───────────────────────┐          │          │
│            │            src/lib/aevum/            │          │          │
│            │   chain.ts · contracts.ts            │          │          │
│            │   eip3009.ts · logs.ts               │          │          │
│            └──────────────┬───────────────────────┘          │          │
│                           │                        viem      │          │
│            ┌──────────────┴───────────────────────┐          │          │
│            │     wagmi + viem PublicClient        │          │          │
│            │     RainbowKit (wallet connect)      │ generatePrivateKey  │
│            └──────────────┬───────────────────────┘          │          │
└───────────────────────────┼──────────────────────────────────┴──────────┘
                            │
                 ┌──────────▼───────────────┐
                 │    QDay Aevum Testnet    │
                 │    Chain ID: 44005       │
                 │                          │
                 │  ┌────────────────────┐  │
                 │  │      QPay.sol      │  │
                 │  │ (Payment Contract) │  │
                 │  └─────────┬──────────┘  │
                 │            │             │
                 │  ┌─────────▼──────────┐  │
                 │  │   tUSD8 (ERC-20)   │  │
                 │  │   EIP-3009 Token   │  │
                 │  └────────────────────┘  │
                 │                          │
                 │  ┌────────────────────┐  │
                 │  │  UserAccount.sol & │  │
                 │  │  CreditToken.sol   │  │
                 │  └────────────────────┘  │
                 └──────────────────────────┘
```

### Gasless Payment Flow (EIP-3009)

```text
1. User enters recipient address + tUSD8 amount + optional note
2. Signs EIP-3009 ReceiveWithAuthorization (via connected wallet or in-app key)
3. POST payload to /api/relay (or submits directly if user holds tQDAY)
   ├── Relayer calls QPay.payWithAuthorization(transferId, from, amount, …, sig)
   ├── QPay calls tUSD8.receiveWithAuthorization(from, QPay, amount, …, sig)
   ├── QPay transfers tUSD8 to recipient
   └── Emits Paid(transferId, from, to, amount, note)
4. UI displays transaction hash + Aevum Explorer link
```

### In-Browser Wallet Generation Flow

```text
1. User clicks "Create Account"
2. viem generatePrivateKey() generates a cryptographically random key
3. privateKeyToAccount(key) derives the public Aevum address
4. Key is encrypted with user password and saved to localStorage
5. User funds wallet via QDay Discord faucet or QR code
6. User signs future EIP-3009 payments directly in-browser (no MetaMask needed)
```

---

## 6. Smart Contracts

### 6.1 QPay (`QPay.sol`) — Gasless Stablecoin Payments

Extends the Aevum Starter Kit's `Checkout.sol` (`contracts/src/QPay.sol`) to support peer-to-peer stablecoin payments:

- **P2P Transfers:** Routes `tUSD8` directly from sender to any recipient address rather than a single fixed merchant.
- **Payment Metadata:** Records `from`, `to`, `amount`, and a human-readable `note` on every transfer.
- **EIP-3009 Gasless Execution:** Uses scoped EIP-712 typed-data signatures and anti-replay nonces (`authorizationNonce(transferId)`).
- **Indexed Activity:** Emits `Paid` events indexed on `transferId`, `from`, and `to` for efficient wallet feed queries.

### 6.2 UserAccount (`UserAccount.sol`) — On-Chain Identity & Access

Provides an on-chain user registration and account management layer to associate wallet addresses with registered accounts and gate protected application functions.

| Functionality | Description |
| :--- | :--- |
| `register()` | Permissionless registration of the caller's wallet address |
| `userAddress` | Stores and retrieves the registered wallet address |
| `registered` | Boolean mapping indicating whether a wallet is registered (`false` by default) |
| `balance` / `transactions` | Exposes relevant token balances and account transaction records |
| `accessControl` | Restricts protected payment/app functions to registered users |
| `ownerPrivileges` | Separates administrative operations under contract ownership |

<details>
<summary><strong>View Illustrative Registration Logic</strong></summary>

```solidity
mapping(address => bool) public registered;
mapping(address => address) public userAddress;

function register() external {
    require(!registered[msg.sender], "Already registered");

    registered[msg.sender] = true;
    userAddress[msg.sender] = msg.sender;
}
```

> *Note: This snippet illustrates the intended permissionless registration pattern. Administrative functions use separate owner-only access controls.*
</details>

### 6.3 CreditToken (`CRDT`) — Development ERC-20

A standard OpenZeppelin ERC-20 token deployed on QDay Aevum Testnet to test payment, allowance, and transfer workflows alongside `tUSD8`.

| Property | Value |
| :--- | :--- |
| **Name / Symbol** | `CreditToken` (`CRDT`) |
| **Standard / Decimals** | ERC-20 / `18` |
| **Initial Supply** | `1,000,000 CRDT` (assigned to deployer) |
| **Additional Minting** | Owner-restricted (`onlyOwner`) |
| **Implementation** | OpenZeppelin `ERC20` & `Ownable` |
| **Compiler / EVM** | Solidity `0.8.39` / Shanghai EVM (Optimizer enabled, `200` runs) |
| **License** | MIT |
| **Active Deployment** | [`0xa052d0744F093ff0175177C9370f806308d825c9`](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9) |

<details>
<summary><strong>View CreditToken Minting Function & Deployment History</strong></summary>

**Owner Minting Function:**

```solidity
function mint(address recipient, uint256 amount)
    external
    onlyOwner
{
    require(recipient != address(0), "Invalid recipient");
    require(amount > 0, "Invalid amount");

    _mint(recipient, amount);
}
```

**Supported Standard ERC-20 Operations:** `transfer()`, `approve()`, `transferFrom()`, `balanceOf()`, `totalSupply()`, `decimals()`.

**Deployment History (Chain ID `44005`):**

| Deployment Module | Contract Address | Status |
| :--- | :--- | :--- |
| **CreditTokenShanghai** | `0xa052d0744F093ff0175177C9370f806308d825c9` | **Active Reference Deployment** |
| CreditTokenDeployer | `0x371C68937d708Ff17cEE6bdb6C981d90a2074d13` | Previous Dev Deployment |
| CreditTokenModule | `0x899ef04Da48Ce4EE2f3911f86aBCE81C31696F4C` | Previous Dev Deployment |

- **Deployment Artifacts:** Recorded in `ignition/deployments/chain-44005/deployed_addresses.json` and `artifacts/build-info/`.
- **Disclaimer:** `CreditToken (CRDT)` is a development token for testing and does not represent redeemable USD value. Stablecoin payments in QPay use **`tUSD8`**.
</details>

---

## 7. Repository & Project Structure

```text
Qpay/
├── index.html                        # App entry point
├── package.json                      # Dependencies (viem, wagmi, RainbowKit, react-router-dom)
├── vite.config.ts                    # Vite config with @ path alias and global shim
├── tsconfig.app.json                 # TypeScript config (ES2023, bundler mode, @ alias)
├── tailwind.config.cjs               # Tailwind CSS — QPay purple brand palette
├── postcss.config.cjs                # PostCSS config for Tailwind
│
├── src/
│   ├── main.tsx                      # React root — providers: wagmi, RainbowKit, react-query, router
│   ├── App.tsx                       # Route definitions (/, /send, /receive, /account)
│   │
│   ├── lib/
│   │   ├── aevum/                    # Vendored Aevum chain helpers (from starter kit, MIT)
│   │   │   ├── index.ts              # Re-exports everything
│   │   │   ├── chain.ts              # aevumTestnet chain def, txUrl(), addressUrl()
│   │   │   ├── contracts.ts          # TUSD8_ADDRESS, erc20Abi, eip3009Abi, qpayAbi
│   │   │   ├── eip3009.ts            # paymentTypedData(), authorizationWindow()
│   │   │   ├── logs.ts               # getLogsChunked() — 1,000-block-safe log reader
│   │   │   └── anvil.ts              # isAnvilAccount() — safety guard
│   │   ├── wallet.ts                 # generateWallet(), saveWallet(), loadWallet()
│   │   ├── payments.ts               # sendPayment(), buildGaslessPayload()
│   │   └── storage.ts                # Encrypted localStorage helpers
│   │
│   ├── components/
│   │   ├── Layout.tsx                # Nav bar, bottom tab bar, network badge
│   │   ├── WalletCard.tsx            # Balance display card
│   │   ├── SendModal.tsx             # Amount + address entry sheet
│   │   ├── ActivityItem.tsx          # Single tx row in feed
│   │   ├── QRCode.tsx                # QR code display (receive page)
│   │   └── TxStatus.tsx              # Pending / confirmed / error state
│   │
│   └── pages/
│       ├── Home.tsx                  # Balance + recent activity feed
│       ├── Send.tsx                  # Send tUSD8 flow
│       ├── Receive.tsx               # QR code + copy address
│       └── Account.tsx               # Wallet manager (create / connect / export)
│
└── contracts/ (hardhat-qpay/)        # Smart contract development & deployment workspace
    ├── contracts/
    │   ├── QPay.sol                  # P2P EIP-3009 stablecoin payment contract
    │   ├── UserAccount.sol           # On-chain user registration & account state
    │   └── CreditToken.sol           # Development ERC-20 token (CRDT)
    ├── script/ & ignition/
    │   ├── Deploy.s.sol              # Foundry deployment script
    │   ├── modules/
    │   │   ├── CreditTokenDeployer.ts
    │   │   └── CreditTokenShanghai.ts
    │   └── deployments/
    │       └── chain-44005/
    │           ├── artifacts/
    │           ├── build-info/
    │           └── deployed_addresses.json
    ├── test/                         # Automated smart contract tests
    └── hardhat.config.ts             # Hardhat configuration for QDay Testnet
```

---

## 8. Getting Started & Installation

### Prerequisites

- **Node.js** `v22+` and `npm` (or `pnpm` / `yarn`)
- **Git** and an EVM-compatible wallet (or use QPay's built-in browser wallet)
- **Foundry** (`forge`) and/or **Hardhat** (for smart contract compilation and deployment)
- **Testnet Tokens:** Join the [QDay Discord](https://discord.gg/bYPhjmrSfK), verify your account, and run `/faucet <address>` to receive `1 tQDAY` + `5 tUSD8`.

### 8.1 Frontend Setup (Vite + React)

1. **Clone and install dependencies:**

```bash
git clone [https://github.com/rocker-bell/Qpay.git](https://github.com/rocker-bell/Qpay.git)
cd Qpay
npm install         # or: pnpm install
```

2. **Configure environment variables:**

Copy `.env.example` to `.env.local` and populate the required values:

```env
VITE_QPAY_ADDRESS=          # QPay contract address on Aevum testnet after deploy
VITE_DEPLOY_BLOCK=          # Block number your contract was deployed at
VITE_WC_PROJECT_ID=         # WalletConnect project ID (free at cloud.reown.com)
VITE_RELAYER_URL=           # Optional: URL of your gasless relayer backend
```

3. **Run, build, or deploy:**

```bash
npm run dev         # Start local dev server at http://localhost:5173
npm run build       # Build production bundle
npm run preview     # Preview production build locally
npm run deploy      # Build and push to gh-pages branch
```

### 8.2 Smart Contract Setup (Foundry & Hardhat)

> **Security Warning:** Never commit private keys or seed phrases to Git. Store secrets using Foundry keystores (`--account`) or Hardhat Keystore (`npx hardhat vars set`).


## Active & Planned Contracts (QDay Aevum Testnet — Chain ID `44005`)

- **Network:** QDay Aevum Testnet (`Chain ID: 44005`, Explorer: [explorer-test.qday.info](https://explorer-test.qday.info/))
- **Deployment Framework:** Hardhat / Hardhat Ignition (`Solidity 0.8.39`, Shanghai EVM)
- **Contract Owner:** Deployer wallet (`onlyOwner` access control via OpenZeppelin `Ownable`)

| Contract | Status | Address | Deployment & Owner Details |
| :--- | :--- | :--- | :--- |
| **`CreditToken` (`CRDT`)** | **Active Reference Deployment** (`CreditTokenShanghai`) | [`0xa052d0744F093ff0175177C9370f806308d825c9`](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9) | Deployed via Hardhat Ignition (`CreditTokenShanghai.ts`) on QDay Aevum Testnet. Initial `1,000,000 CRDT` minted to the deployer; additional `mint()` calls restricted to `onlyOwner`. |
| **`UserAccount` (`UserAccount.sol`)** | **Planned Future Deployment** | *Not yet deployed — address TBD* | Will be deployed via Hardhat / Hardhat Ignition to QDay Aevum Testnet (`Chain ID: 44005`). Supports permissionless `register()` for users, with administrative controls isolated under the deployer `owner`. |

### Deployment Notes

- **Current Deployment (`CreditToken`):** `0xa052d0744F093ff0175177C9370f806308d825c9` is the active reference deployment (`CreditTokenShanghai`), superseding earlier development deployments (`0x371C68937d708Ff17cEE6bdb6C981d90a2074d13` and `0x899ef04Da48Ce4EE2f3911f86aBCE81C31696F4C`). Deployment records are stored in `ignition/deployments/chain-44005/deployed_addresses.json`.
- **Future Deployment (`UserAccount`):** Once `UserAccount.sol` is finalized and deployed via Hardhat Ignition on QDay Aevum Testnet (`Chain ID: 44005`), its contract address will be recorded in `ignition/deployments/chain-44005/deployed_addresses.json` and added above, with administrative functions governed by the deploying `owner` wallet.

## 9. Aevum Helper SDK (`src/lib/aevum/`)

This folder vendors the `@aevum-kit/aevum` package locally. Import directly from `@/lib/aevum`:

```ts
import {
  aevumTestnet,          // viem chain object (Chain ID 44005)
  TUSD8_ADDRESS,         // "0x456569838f1d43009A91ebA4263147Afd7233483"
  TUSD8_DECIMALS,        // 6
  erc20Abi,              // balanceOf, approve, transfer, allowance
  eip3009Abi,            // receiveWithAuthorization, authorizationState
  qpayAbi,               // pay, payWithAuthorization, isPaid, paymentOf
  paymentTypedData,      // builds EIP-712 typed data for signTypedData()
  authorizationWindow,   // { validAfter: 0n, validBefore: now + Ns }
  getLogsChunked,        // paginates eth_getLogs in <=1000-block chunks
  txUrl,                 // "[https://explorer-test.qday.info/tx/0x](https://explorer-test.qday.info/tx/0x)..."
  addressUrl,            // "[https://explorer-test.qday.info/address/0x](https://explorer-test.qday.info/address/0x)..."
  isAnvilAccount,        // guards against public anvil keys on testnet
} from "@/lib/aevum";
```

### `paymentTypedData(chainId, tokenAddress, message)`

Builds the EIP-712 object to pass directly to `walletClient.signTypedData()` or wagmi's `signTypedData`:

```ts
const { validAfter, validBefore } = authorizationWindow(600); // 10-min window

const typedData = paymentTypedData(44005, TUSD8_ADDRESS, {
  from: senderAddress,
  to: qpayContractAddress,   // MUST be the QPay contract, not the recipient
  value: parseUnits("5.00", 6),
  validAfter,
  validBefore,
  nonce,                     // from QPay.authorizationNonce(transferId)
});

const sig = await walletClient.signTypedData({ account, ...typedData });
```

### `getLogsChunked(publicClient, options)`

Reads contract events across any block range, automatically paginating into 1,000-block chunks:

```ts
const logs = await getLogsChunked(publicClient, {
  address: QPAY_ADDRESS,
  event: parseAbiItem(
    "event Paid(bytes32 indexed transferId, address indexed from, address indexed to, uint256 amount, string note)"
  ),
  fromBlock: DEPLOY_BLOCK,
  onProgress: (done, total) => setProgress(Number((done * 100n) / total)),
});
```

---

## 10. Aevum-Specific Engineering Notes

| Gotcha | Detail & Workaround |
| :--- | :--- |
| **EVM: Shanghai** | No Cancun opcodes. Do not use `MCOPY`, `TSTORE`, `TLOAD`, or OpenZeppelin `*Transient` contracts. |
| **Log Limit** | `eth_getLogs` allows a max of 1,000 blocks per RPC call — always use `getLogsChunked`. |
| **No WebSocket** | Poll using `http()` transport; `watchContractEvent` over WebSocket will not connect. |
| **Legacy Transactions** | Submit Type-0 transactions (`--legacy` in Foundry or `type: "legacy"` in `viem`). |
| **Explorer Verification** | Automated explorer verification is not yet available — link the GitHub repository, commit hash, and `artifacts/build-info/` Standard JSON Input in challenge submissions. |
| **Gas & Token Faucet** | Join [QDay Discord](https://discord.gg/bYPhjmrSfK), verify, and run `/faucet <address>` for `1 tQDAY` + `5 tUSD8`. |

---

## 11. Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript |
| **Build Tool & Routing** | Vite 8, React Router v7 |
| **Styling** | Pure CSS |
| **Blockchain Client** | `viem` v2 (with `isAnvilAccount()` guard to block public local-node test keys on QDay Aevum Testnet) |
| **Wallet Integration** | `metamask` |
| **Chain Helpers** | `@/lib/aevum` (vendored from Aevum Starter Kit) |
| **Smart Contracts** | Solidity (`^0.8.24` / `0.8.39`, Shanghai EVM), OpenZeppelin |
| **Contract Tooling** | Hardhat Ignition |
| **Deployment** | GitHub Pages (Frontend), QDay Aevum Testnet (Contracts) |

---

## 12. Security & Access Control

- **Scoped Authorizations & Anti-Replay:** EIP-3009 signatures cryptographically bind sender, spender (`QPay`), amount, validity window (`validBefore`), and unique `transferId` nonces.
- **Encrypted Browser Key Storage:** In-app generated private keys are encrypted with a user password before saving to `localStorage`, and `isAnvilAccount()` prevents accidental use of public test keys on testnet.
- **Role & Permission Separation:** `CreditToken` enforces `onlyOwner` minting while rejecting zero-address recipients and zero-value mints. `UserAccount` separates permissionless registration from owner-only administrative controls.
- **Planned Hardening:** Reentrancy guards on payment hooks, configurable transaction limits, scoped session permissions with expiration, emergency pause controls, and expanded automated test coverage.
- **Testnet Notice:** QPay is a testnet development project built for Aevum Builder Challenge #1 and is not intended for mainnet or production funds.

---

## 13. Challenge Alignment, Roadmap & Future Vision

### Aevum Builder Challenge #1 Alignment

| Challenge Requirement | QPay Implementation |
| :--- | :--- |
| **Open-Source Codebase** | Public GitHub repository ([rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)) |
| **Aevum Integration** | Native QDay Aevum Testnet (`Chain ID: 44005`) |
| **Stablecoin Payments** | Gasless `tUSD8` P2P transfers via EIP-3009 (`QPay.sol`) |
| **Smart Contracts** | `UserAccount.sol`, and `CreditToken.sol` (`CRDT`) |
| **Live Deployment** | `CreditToken` deployed (`0xa052d0744F093ff0175177C9370f806308d825c9`) + Foundry deployment scripts for `UserAccount.sol` 
| **Simple Interface** | Mobile-first, Venmo-style DApp with in-browser wallet creation + chrome extension mode |
| **Documentation** | Comprehensive architecture, SDK, and setup guide (this README) |

### Development Roadmap

- [x] **Phase 1 — Smart Contract Foundation:** Build and deploy `CreditToken (CRDT)` on Shanghai EVM, configure Hardhat & Foundry for QDay Testnet, and architect `UserAccount` and `QPay`.
- [x] **Phase 2 — Mobile-First DApp & Gasless UX:** Implement in-browser encrypted wallet creation, RainbowKit connection, EIP-3009 `tUSD8` transfers, QR code receiving, and chunked on-chain activity feeds.
- [ ] **Phase 3 — Unified Identity & Relayer Deployment:** Deploy `UserAccount.sol`  on testnet, link on-chain registration status to user profiles, and host a public gasless relayer.
- [ ] **Phase 4 — Autonomous & Programmable Payments:** Introduce scoped session permissions, spending policies, recurring payment schedules, and agent-to-agent payment workflows.

### Long-Term Vision

Beyond human-to-human Venmo-style transfers, QPay aims to serve as a programmable payment layer on QDay where **humans, merchants, and autonomous AI agents** can transact under explicit on-chain permissions, auditable account identities, and enforceable spending limits.

---

## 14. Links, Credits & License

### Links & Resources

- **QPay GitHub Repository:** [github.com/rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)
- **QDay Testnet Explorer:** [explorer-test.qday.info](https://explorer-test.qday.info/)
- **CreditToken (`CRDT`) Contract:** [0xa052d0744F093ff0175177C9370f806308d825c9](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9)
- **Aevum Starter Kit:** [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit)
- **QDay Official Website:** [qday.io](https://qday.io/)
- **Aevum Challenge Discord:** [discord.gg/bYPhjmrSfK](https://discord.gg/bYPhjmrSfK)

### Credits

- **Aevum Starter Kit** — [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © 2026 PQA Labs)
- **QDay Network** — [qday.io](https://qday.io)


## License

© 2026 rocker_bell. All rights reserved.

This project and its source code are proprietary.

Only the owner (rocker_bell) or explicitly designated parties may use, copy, modify, merge, publish, distribute, sublicense, or sell any part of this project.

Any unauthorized use, reproduction, modification, or distribution by others is strictly prohibited.

## Note

This project and repository are actively maintained and regularly updated.


Released under the **MIT License** — © 2026 QPay Contributors.  
See the repository's `LICENSE` file for full terms.