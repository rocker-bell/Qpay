# QPay — Simple, Programmable Payments on QDay

<p align="center">
  <strong>A Venmo-style payment application built on the QDay Aevum Testnet.</strong><br />
  Send, receive, and manage digital payments through a simple interface, powered by blockchain technology.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Network-QDay%20Aevum%20Testnet-6e56cf" alt="Network: QDay Aevum Testnet" />
  <img src="https://img.shields.io/badge/Chain%20ID-44005-blue" alt="Chain ID: 44005" />
  <img src="https://img.shields.io/badge/Challenge-Aevum%20Builder%20Challenge%20%231-orange" alt="Challenge: Aevum Builder Challenge #1" />
</p>

---

## 1. Introduction

**QPay** is a simple, Venmo-style payment application built on the **QDay Aevum Testnet**.

It aims to make blockchain payments more accessible by providing a familiar payment experience without requiring users to interact directly with smart contracts. Users can create an in-app wallet or connect an existing wallet, manage their account, and send or receive digital assets through an intuitive interface.

QPay is developed as part of **Aevum Builder Challenge #1**, which encourages developers to build practical stablecoin payment applications using QDay infrastructure and the `tUSD8` testnet stablecoin. Our goal is to bring the simplicity of everyday payment applications to the decentralized ecosystem while exploring the foundations of programmable payments.

---

## 2. Core Features

* **Wallet Creation:** Generate a new wallet directly within the application.
* **Wallet Connection:** Connect an existing wallet through MetaMask.
* **Account Registration:** Register an account on-chain through the QPay `UserAccount` smart contract.
* **Deposit & Withdrawal:** Move supported testnet assets between the connected wallet and the QPay account.
* **Peer-to-Peer Transfers:** Send supported assets to other registered users.
* **Balance Management:** View account balances and available funds.
* **Transaction History:** Review deposits, withdrawals, and transfers with blockchain timestamps.
* **Transaction Verification:** Access transaction hashes and verify activity through the QDay Explorer.
* **Responsive Interface:** A clean interface designed for desktop and mobile use.

---

## 3. How QPay Works

QPay combines a familiar payment interface with smart contracts deployed on the QDay Aevum Testnet.

### Account Creation
1. A user creates an in-app wallet or connects MetaMask.
2. The wallet connects to the Aevum Testnet.
3. The user registers through the QPay `UserAccount` contract.
4. The application retrieves the user's account information and balance.

### Payments
1. The user selects a payment operation.
2. The application validates the amount and account.
3. The user approves the transaction through their wallet.
4. The smart contract processes the operation.
5. The application displays the transaction result and explorer link.

### Transaction History
QPay retrieves blockchain events emitted by its smart contracts to build an activity history. Transactions are presented with:
* Operation type (`deposit`, `withdrawal`, `sent`, or `received`)
* Transaction amount
* Counterparty address
* Block timestamp
* Transaction hash and explorer link

---

## 4. Architecture

QPay is organized into three main layers:

| Layer | Responsibility |
| :--- | :--- |
| **Frontend** | User interface, wallet management, balances, and transaction activity |
| **Blockchain Integration** | Wallet interaction, contract calls, event retrieval, and transaction handling |
| **Smart Contracts** | Account registration, account management, and token operations |

### Architecture Overview

```mermaid
flowchart TD
    A[User] --> B[QPay React Application]
    B --> C[Wallet Layer]
    C --> D[MetaMask]
    C --> E[In-App Wallet]
    D --> F[viem Blockchain Integration]
    E --> F
    F --> G[QDay Aevum Testnet]
    G --> H[UserAccount Contract]
    G --> I[CreditToken Contract]
    G --> J[tUSD8 Stablecoin]
    H --> K[Account Management]
    I --> L[Token Operations]
    J --> M[Stablecoin Payments]
```

---

## 5. Smart Contracts

QPay uses smart contracts deployed on the QDay Aevum Testnet.

### `UserAccount.sol`
The `UserAccount` contract provides the account management layer of QPay. Its responsibilities include:
* Registering user addresses
* Maintaining registration status
* Managing account balances
* Recording transaction-related information
* Restricting protected operations according to account permissions

* **Testnet deployment:** [View `UserAccount` on QDay Explorer](https://explorer-test.qday.info/address/0x07f9941C00Db33242023354559DD224CF677Db35)

### `CreditToken.sol`
`CreditToken` is an ERC-20 development token used within the QPay ecosystem. It provides token functionality and supports the project's account and payment infrastructure.

* **Token:** CreditToken (`CRDT`)
* **Testnet deployment:** [View `CreditToken` on QDay Explorer](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9)

### `tUSD8`
`tUSD8` is the stablecoin used for the Aevum Builder Challenge. It is deployed on the QDay Aevum Testnet and supports EIP-3009 authorization-based transfers. QPay explores this functionality as a foundation for sponsored and programmable payments.

* **Contract Address:** [`0x456569838f1d43009A91ebA4263147Afd7233483`](https://explorer-test.qday.info/address/0x456569838f1d43009A91ebA4263147Afd7233483)

---

## 6. Network Configuration

| Property | Value |
| :--- | :--- |
| **Network** | QDay Aevum Testnet |
| **Chain ID** | `44005` |
| **RPC URL** | `https://rpc-test.qday.info` |
| **Explorer** | [QDay Explorer](https://explorer-test.qday.info/) |
| **Native Gas Token** | `tQDAY` |
| **Challenge Stablecoin** | `tUSD8` (`0x456569838f1d43009A91ebA4263147Afd7233483`) |
| **EVM Compatibility** | EVM (Shanghai target) |

---

## 7. Technology Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React, TypeScript |
| **Build Tool** | Vite |
| **Styling** | CSS |
| **Blockchain Interaction** | `viem` |
| **Wallet Integration** | MetaMask, In-App Wallet |
| **Smart Contracts** | Solidity |
| **Contract Framework** | Hardhat |
| **Contract Libraries** | OpenZeppelin |
| **Blockchain** | QDay Aevum Testnet |

---

## 8. Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) 22 or later
* npm
* Git
* [MetaMask](https://metamask.io/) (optional if using the in-app wallet)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/rocker-bell/Qpay.git](https://github.com/rocker-bell/Qpay.git)
   cd Qpay
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment configuration:**
   Create a `.env.local` file in the root directory based on the project's environment example:
   ```env
   VITE_CREDIT_TOKEN_ADDRESS=
   VITE_DEPLOY_BLOCK=
   VITE_WC_PROJECT_ID=
   VITE_RELAYER_URL=
   ```
   Populate the variables required by the features you enable.

### Run the Application

Start the local development server:

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
```

---

## 9. Aevum Builder Challenge Alignment

QPay was developed to address the challenge of making stablecoin payments accessible through a practical application.

| Challenge Requirement | QPay Implementation |
| :--- | :--- |
| **Open-source codebase** | Public GitHub repository |
| **Aevum integration** | Deployed on QDay Aevum Testnet |
| **Stablecoin payment application** | `tUSD8` integration |
| **Smart contracts** | `UserAccount` and `CreditToken` |
| **Functional interface** | React-based payment application |
| **End-to-end workflow** | Wallet connection, account operations, and transaction history |
| **On-chain verification** | Transaction hashes and QDay Explorer links |
| **Documentation** | Architecture, setup instructions, and contract information |

---

## 10. Future Development

QPay is designed with the possibility of becoming more than a basic peer-to-peer payment application. Future development directions include:

* **Gasless Payments:** Expand sponsored transactions using EIP-3009 and relayer infrastructure.
* **Programmable Payments:** Introduce recurring payments and configurable spending rules.
* **Wallet-Extension integration:** Develop and publish a QPay browser extension for Google Chrome, enabling users to connect and manage their wallets directly through the extension. (Qpay can already be build for extension mode in google chrome using npm run build:extension but the system integration itself needs to be refactored for direct communication with tQday without any third-parties)
* **Smart Account Integration:** Explore more flexible account abstraction and wallet experiences.
* **Agent Payments:** Enable autonomous agents to execute payments under clearly defined permissions.
* **Enhanced Identity:** Develop more accessible on-chain user identity and account management.
* **Mainnet Readiness:** Improve testing, security, and reliability ahead of potential production deployment.

---

## 11. Important Notice

> **Disclaimer:** QPay currently operates on the **QDay Aevum Testnet**. All tokens used in the application are testnet assets and have no guaranteed real-world monetary value. The application is a development project and is not intended for managing real funds.

---

## 12. Links & Resources

* **GitHub Repository:** [github.com/rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)
* **QDay Website:** [qday.io](https://qday.io/)
* **QDay Explorer:** [explorer-test.qday.info](https://explorer-test.qday.info/)
* **Aevum Starter Kit:** [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit)
* **Aevum Builder Challenge Discord:** [discord.gg/bYPhjmrSfK](https://discord.gg/bYPhjmrSfK)

---



### Development Roadmap

- [x] **Phase 1 — Smart Contract Foundation:** Build and deploy `CreditToken (CRDT)` and `UserAccount` on Shanghai EVM with Hardhat for QDay Testnet, and link both contracts after testnet deployment.
- [x] **Phase 2 — Mobile-First DApp & Gasless UX:** Implement in-browser encrypted wallet creation, MetaMask connection, EIP-3009 `tUSD8` transfers, QR code receiving, and chunked on-chain activity feeds.
- [x] **Phase 3 — Unified Identity & Relayer Deployment:** Wire `UserAccount` (`0x07f9941C00Db33242023354559DD224CF677Db35`) and `CreditToken` (`0xa052d0744F093ff0175177C9370f806308d825c9`) account links directly into user profiles, and host a public gasless relayer.
- [x] **Phase 4 — Autonomous & Programmable Payments:** Introduce scoped session permissions, spending policies, recurring payment schedules, and agent-to-agent payment workflows.

### Long-Term Vision

Beyond human-to-human Venmo-style transfers, QPay aims to serve as a programmable payment layer on QDay where **humans, merchants, and autonomous AI agents** can transact under explicit on-chain permissions, auditable account identities, and enforceable spending limits.

---

## 13. Links, Credits & License

### Links & Resources

- **QPay GitHub Repository:** [github.com/rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)
- **QDay Testnet Explorer:** [explorer-test.qday.info](https://explorer-test.qday.info/)
- **CreditToken (`CRDT`) Contract:** [0xa052d0744F093ff0175177C9370f806308d825c9](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9)
- **UserAccount Contract:** [0x07f9941C00Db33242023354559DD224CF677Db35](https://explorer-test.qday.info/address/0x07f9941C00Db33242023354559DD224CF677Db35)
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

<p align="center">
  <em>Built for the Aevum Builder Challenge #1 — powered by QDay.</em>
</p>

## Note

This project and repository are actively maintained and regularly updated.


Released under the **MIT License** — © 2026 QPay Contributors.  
See the repository's `LICENSE` file for full terms.


