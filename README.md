# QPay — blockchain-based, Programmable Payments on QDay

<p align="center">
  <strong>A payment application built on the QDay Aevum Testnet.</strong><br />
  Send, receive, and manage digital payments through a simple interface, powered by blockchain technology.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Network-QDay%20Aevum%20Testnet-6e56cf" alt="Network: QDay Aevum Testnet" />
  <img src="https://img.shields.io/badge/Chain%20ID-44005-blue" alt="Chain ID: 44005" />
  <img src="https://img.shields.io/badge/Challenge-Aevum%20Builder%20Challenge%20%231-orange" alt="Challenge: Aevum Builder Challenge #1" />
</p>

---

## 1. Introduction

**QPay** is a blockchain-based, payment application built on the **QDay Aevum Testnet**.

It aims to make blockchain payments more accessible by providing a familiar payment experience without requiring users to interact directly with smart contracts. Users can create an in-app wallet or connect an existing wallet, manage their account, and send or receive digital assets through an intuitive interface.

QPay is developed as part of **Aevum Builder Challenge #1**, which encourages developers to build practical stablecoin payment applications using QDay infrastructure and the `tUSD8` testnet stablecoin. Our goal is to bring the simplicity of everyday payment applications to the decentralized ecosystem while exploring the foundations of programmable payments.

---

## 2. Core Features

* **Wallet Creation:** Generate a new wallet directly within the application.
* **Wallet Connection:** Connect an existing wallet through MetaMask.
* **Account Registration:** Register an account on-chain through the QPay `UserAccount` smart contract.
* **Deposit & Withdrawal:** Move supported testnet assets between the connected wallet and the QPay account. (extended to TQday (testnet native token), tusdT8, CreditToken(CRDT))
* **Peer-to-Peer Transfers:** Send supported assets (TQday, tusdT8, CRDT) to other registered users to their Qpay UserAccount (can be later whithdrawn to userWallet).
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

## Project folder structure and responsibilities

#### Main Application Structure

```bash

src/
├── Components/
├── hooks/
├── lib/
│   └── aevum/
├── services/
├── types/
├── constants/
├── Styles/
└── utils/


|        File	                     |                             Responsibility                                   |
WalletSuccess.tsx	Main wallet      | dashboard. Connects balance, history, deposit, withdrawal, and transfer hooks. (Main integration point)
QpayUtils/BalanceSection.tsx	     | Displays QPAY, CRDT, and tUSDT8 external and internal balances.
QpayUtils/OperationModal.tsx	     |  Deposit and withdrawal modal, including asset selection and amount input.
QpayUtils/TransferModal.tsx	       | Transfer interface for recipient address, amount, and asset selection.
QpayUtils/ActivitySection.tsx	     | Displays transaction history, direction, asset, and amount.
QpayUtils/ActivityModal.tsx	       | Shows transaction details, hash, date, asset, and explorer link.
QpayUtils/OperationsSection.tsx	   | Displays available wallet operations.
QpayUtils/AccountCard.tsx	         | Displays account-related information.
QpayUtils/WelcomeSection.tsx	     | Wallet welcome area.
QpayUtils/SuccessHeader.tsx	Wallet | dashboard header.
QpayUtils/SuccessFooter.tsx	Wallet | dashboard footer.

```

Main integration point: WalletSuccess.tsx

This component coordinates the wallet interface and connects the hooks:

```bash

const { balances, loadBalances } = useWalletBalances(...);

const { transactions, loadHistory } =
  useTransactionHistory(...);

const operations = useWalletOperations(...);

const transfer = useTokenTransfer(...);

```

Its responsibilities include:
1. Loading wallet balances.
2. Loading transaction history.
3. Managing the selected deposit and withdrawal asset.
4. Managing the selected transfer asset.
5. Opening and closing wallet modals.
6. Refreshing balances and activity after successful operations.
It coordinates the interface but delegates blockchain operations to the hooks.


* Wallet business logic
> Location: src/hooks/
```bash
These files contain the React logic behind the wallet.
| File	                   |                 Responsibility                                                                   |
useWalletBalances.ts	     | Retrieves and formats external and internal balances for QPAY, CRDT and tUSDT8.
useWalletOperations.ts	   | Handles deposits and withdrawals for native QPAY and ERC-20 tokens, including required approvals.
useTokenTransfer.ts	       | Handles multi-asset peer-to-peer transfers, registration checks, internal balance validation and transaction confirmation.
useTransactionHistory.ts	 | Connects the wallet interface to the transaction history service and provides activity data.
```
+ useWalletBalances.ts

Retrieves:
- External CRDT balance.
- Internal CRDT balance.
- Internal QPAY balance.
- External tUSDT8 balance.
- Internal tUSDT8 balance.

+ useWalletOperations.ts

Handles:
- Native QPAY deposits and withdrawals.
- CRDT deposits and withdrawals.
- tUSDT8 deposits and withdrawals.
- ERC-20 approval when required before depositing tokens.

+ useTokenTransfer.ts

Handles:
- Recipient address validation.
- Sender and recipient QPay registration checks.
- Selected asset identification.
- Internal balance verification.
- Native QPAY transfers.
- CRDT and tUSDT8 transfers through transferToken.
- Transaction confirmation and success/error messages.

+ useTransactionHistory.ts

Retrieves transaction history through the wallet history service and makes the results available to the activity components.


* Services – Supporting logic

> Location: src/services/
```bash
|   File	                |          Responsibility                                          |
walletValidation.ts	      |     Validates the connected wallet and network before blockchain operations.
walletErrors.ts	          |     Converts blockchain and wallet errors into understandable messages.
walletHistory.ts	        |     Reads UserAccount transaction events, identifies assets, formats metadata and retrieves block timestamps.
```

+ walletHistory.ts

This service reconstructs wallet activity from smart-contract events.

Native events:
- Deposited
- Withdrawn
- Transferred
ERC-20 events:
- TokenDeposited
- TokenWithdrawn
- TokenTransferred
It identifies incoming and outgoing transactions, determines the corresponding token and decimals, retrieves timestamps and sorts transactions by date.

* Types and constants

> src/types/wallet.types.ts

Contains shared TypeScript definitions, including:
- WalletAsset
- Operation
- TransactionType
- AccountTransaction
- WalletBalances
These definitions ensure that components, hooks and services use consistent data structures.

> src/constants/Contracts.ts

Contains contract-related constants or definitions used by the application.

> src/constants/walletConstants.ts

Contains wallet-specific configuration, such as transaction limits, formatting values or other wallet settings.

* Styling and utilities

> src/Styles/

Contains CSS files for the application interface, including:
- WalletSuccess.css
- ActivityModal.css
- Qpay.css
- QpayNav.css
- QpayFooter.css
- About.css
- Features.css
- Security.css

> src/utils/

File	Responsibility
formatBalance.ts	Balance formatting utilities.
WalletModal.tsx	Reusable wallet modal or wallet connection interface.

* Blockchain integration – Aevum

>Location: src/lib/aevum/

```bash
This layer communicates with the deployed smart contracts.
|     File	          |         Responsibility                                                     |
chain.ts	            |  Network configuration, including Aevum Testnet and chain ID.
contracts.ts	        |  Contract addresses, ERC-20 ABI and token constants.
userAccount.ts	      |  UserAccount interactions: registration, internal balances, deposits, withdrawals and native transfers.
creditToken.ts	      |  CRDT contract interactions, token balance, decimals and approvals.
tusd.ts	              |  tUSDT8 balance retrieval and related token functionality.
eip3009.ts	          |  EIP-3009 authorization and transfer functionality.
anvil.ts	            |  Anvil-related blockchain configuration or utilities.
index.ts	            |  Shared exports from the Aevum integration layer.
logs.ts	              |  Blockchain log-related utilities.
Mailer.ts	            |  Mailer integration.

```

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

```mermaid
flowchart TD
    A[User] --> B[QPay React Application]

    B --> C[Wallet Layer]
    C --> D[MetaMask]
    C --> E[In-App Wallet]

    B --> F[React Hooks]
    F --> G[Wallet Balances]
    F --> H[Deposit and Withdrawal]
    F --> I[Token Transfers]
    F --> J[Transaction History]

    D --> K[viem Blockchain Integration]
    E --> K
    G --> K
    H --> K
    I --> K
    J --> L[Blockchain Event Retrieval]
    L --> K

    K --> M[QDay Aevum Testnet]

    M --> N[UserAccount Contract]
    M --> O[CreditToken Contract]
    M --> P[tUSD8 Stablecoin]

    N --> Q[Account Management]
    O --> R[CRDT Token Operations]
    P --> S[Stablecoin Payments]
```
---

### Example: CRDT transfer workflow

1. TransferModal.tsx collects the recipient, amount and CRDT selection.
2. WalletSuccess.tsx passes the selected asset to useTokenTransfer.ts.
3. useTokenTransfer.ts validates the recipient and QPay registration.
4. It retrieves the sender's internal CRDT balance.
5. It calls UserAccount.transferToken() with the recipient, CRDT contract address and parsed amount.
6. The transaction is confirmed on Aevum Testnet.
7. walletHistory.ts reads the emitted token transfer event.
8. useWalletBalances.ts and useTransactionHistory.ts refresh the dashboard.

## 5. Smart Contracts

QPay uses smart contracts deployed on the QDay Aevum Testnet.

## Current deployments



### `UserAccount.sol`
The `UserAccount` contract provides the account management layer of QPay. Its responsibilities include:
* Registering user addresses
* Maintaining registration status
* Managing account balances
* Recording transaction-related information
* Restricting protected operations according to account permissions

* **Testnet deployment:** [View `UserAccount` on QDay Explorer](https://explorer-test.qday.info/address/0xB006D1FAad43d6e3E1c6715969b13d98A1b79Fc2)

### `CreditToken.sol`
`CreditToken` is an ERC-20 development token used within the QPay ecosystem. It provides token functionality and supports the project's account and payment infrastructure.

* **Token:** CreditToken (`CRDT`)
* **Testnet deployment:** [View `CreditToken` on QDay Explorer](https://explorer-test.qday.info/address/0x090219B24fcea5A67Ee9380c6F52Cb845cc70090)

### `Mailer.sol`

The `Mailer` contract provides mailing/messaging functionalities between registered users in the Qpay web3 decentralized app with verification through `UserAccount` Contract and takes `CreditToken - CRDT` as initiative to mail a message and receive it. 

* **Testnet deployment:** [View `Mailer` on QDay Explorer](https://explorer-test.qday.info/address/0x0D963dA13dFa88F4Bf49b991c676c68F2EA7DBA1)

## Previous deployments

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

## Supported Tokens

### `tUSD8`
`tUSD8` is the stablecoin used for the Aevum Builder Challenge. It is deployed on the QDay Aevum Testnet and supports EIP-3009 authorization-based transfers. QPay explores this functionality as a foundation for sponsored and programmable payments.

* **Contract Address:** [`0x456569838f1d43009A91ebA4263147Afd7233483`](https://explorer-test.qday.info/address/0x456569838f1d43009A91ebA4263147Afd7233483)

* **TQDAY:** [Qday network base token]

---
> ( All contracts are deployed and verified ) 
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
| **Contract Framework** | Foundry / Hardhat |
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
* **Wallet-Extension integration:** Develop and publish a QPay browser extension for Google Chrome, enabling users to connect and manage their wallets directly through the extension. (Qpay can already be build for extension mode in google chrome using npm run build:extension but the system integration itself needs to be refactored for direct communication with Qday Network without any third-parties)
* **Smart Account Integration:** Explore more flexible account abstraction and wallet experiences.
* **Agent Payments:** Enable autonomous agents to execute payments under clearly defined permissions.
* **Enhanced Identity:** Develop more accessible on-chain user identity and account management.
* **Mainnet Readiness:** Improve testing, security, and reliability ahead of potential production deployment.

---

## 11. Important Notice

> **Disclaimer:** QPay currently operates on the **QDay Aevum Testnet**. All tokens used in the application are testnet assets and have no guaranteed real-world monetary value. The application is a development project and is not intended for managing real funds.

---




## 13. Links, and Resources



- **QPay GitHub Repository:** [github.com/rocker-bell/Qpay](https://github.com/rocker-bell/Qpay)
- **QDay Testnet Explorer:** [explorer-test.qday.info](https://explorer-test.qday.info/)
- **CreditToken (`CRDT`) Contract:** [0xa052d0744F093ff0175177C9370f806308d825c9](https://explorer-test.qday.info/address/0xa052d0744F093ff0175177C9370f806308d825c9)
- **UserAccount Contract:** [0x07f9941C00Db33242023354559DD224CF677Db35](https://explorer-test.qday.info/address/0x07f9941C00Db33242023354559DD224CF677Db35)
- **Aevum Starter Kit:** [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit)
- **QDay Official Website:** [qday.io](https://qday.io/)
- **Aevum Challenge Discord:** [discord.gg/bYPhjmrSfK](https://discord.gg/bYPhjmrSfK)


---



### Development Roadmap

- [x] **Phase 1 — Smart Contract Foundation:** Build and deploy `CreditToken (CRDT)` and `UserAccount` on Shanghai EVM with Hardhat for QDay Testnet, and link both contracts after testnet deployment.
- [x] **Phase 2 — Mobile-First DApp & Gasless UX:** Implement in-browser encrypted wallet creation, MetaMask connection, EIP-3009 `tUSD8` transfers, QR code receiving, and chunked on-chain activity feeds.
- [x] **Phase 3 — Unified Identity & Relayer Deployment:** Wire `UserAccount` (`0x07f9941C00Db33242023354559DD224CF677Db35`) and `CreditToken` (`0xa052d0744F093ff0175177C9370f806308d825c9`) account links directly into user profiles, and host a public gasless relayer.
- [] **Phase 4 — Autonomous & Programmable Payments:** Introduce scoped session permissions, spending policies, recurring payment schedules, and agent-to-agent payment workflows.

### Long-Term Vision

Beyond human-to-human style transfers, QPay aims to serve as a programmable payment layer on QDay where **humans, merchants, and autonomous AI agents** can transact under explicit on-chain permissions, auditable account identities, and enforceable spending limits.

---

### Credits

- **Aevum Starter Kit** — [github.com/qday-io/aevum-starter-kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © 2026 PQA Labs)
- **QDay Network** — [qday.io](https://qday.io)
- **any third-party soruces or technology that was used in the development of Qpay and integration with Qday network**


## License

© 2026 rocker_bell. All rights reserved.

This project and its source code are proprietary.

Only the owner (rocker_bell) or explicitly designated parties may use, copy, modify, merge, publish, distribute, sublicense, or sell any part of this project.

Any unauthorized use, reproduction, modification, or distribution by others is strictly prohibited.

<p align="center">
  <em>Built for the Aevum Builder Challenge #1 — powered by QDay.</em>
</p>


> This project and repository are actively maintained and regularly updated.



