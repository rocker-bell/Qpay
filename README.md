# QPay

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

MIT License — © 2026 QPay Contributors
