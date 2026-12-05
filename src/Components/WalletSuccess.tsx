
// import React, { useState } from "react";

// import type {
//   WalletSuccessProps,
//   Operation,
// } from "../types/wallet.types";

// import { useWalletBalances } from "../hooks/useWalletBalances";
// import { useTransactionHistory } from "../hooks/useTransactionHistory";
// import { useWalletOperations } from "../hooks/useWalletOperations";
// import { useTokenTransfer } from "../hooks/useTokenTransfer";

// import { SuccessHeader } from "./QpayUtils/SuccessHeader";
// import { WelcomeSection } from "./QpayUtils/WelcomeSection";
// import { AccountCard } from "./QpayUtils/AccountCard";
// import { BalanceSection } from "./QpayUtils/BalanceSection";
// import { OperationsSection } from "./QpayUtils/OperationsSection";
// import { ActivitySection } from "./QpayUtils/ActivitySection";
// import { OperationModal } from "./QpayUtils/OperationModal";
// import { TransferModal } from "./QpayUtils/TransferModal";
// import { SuccessFooter } from "./QpayUtils/SuccessFooter";

// import "../Styles/WalletSuccess.css";

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   provider,
//   onDisconnect,
// }) => {
//   const [operation, setOperation] = useState<Operation>(null);

//   const [transferModalOpen, setTransferModalOpen] =
//     useState(false);

//   const balances = useWalletBalances(address);

//   const history = useTransactionHistory(address);

//   const refreshWalletData = async () => {
//     await Promise.all([
//       balances.loadBalances(),
//       history.loadTransactions(),
//     ]);
//   };

//  const operations = useWalletOperations({
//   address,
//   provider,
//   operation,
//   onSuccess: refreshWalletData,
// });

//   const transfer = useTokenTransfer({
//     address,
//     provider,
//     onSuccess: refreshWalletData,
//   });

//   return (
//     <main className="success-page">

//       <SuccessHeader onDisconnect={onDisconnect} />

//       <WelcomeSection />

//       <AccountCard
//         address={address}
//         onCopy={() => {
//           void navigator.clipboard.writeText(address).catch((error) => {
//             console.error("Could not copy wallet address:", error);
//           });
//         }}
//       />

//       <BalanceSection
//         crdtBalance={balances.crdtBalance}
//         accountBalance={balances.accountBalance}
//         tusdBalance={balances.tusdBalance}
//         loadingBalance={balances.loadingBalance}
//         balanceError={balances.balanceError}
//         onRefresh={() => void balances.loadBalances()}
//       />

//       <OperationsSection
//         onOpenOperation={setOperation}
//         onOpenTransfer={() => setTransferModalOpen(true)}
//       />

//       <ActivitySection
//         transactions={history.transactions}
//         loadingTransactions={history.loadingTransactions}
//         transactionHistoryError={history.transactionHistoryError}
//         onRefresh={() => void history.loadTransactions()}
//       />

//       <OperationModal
//   operation={operation}
//   amount={operations.amount}
//   setAmount={operations.setAmount}
//   accountBalance={balances.accountBalance}
//   processing={operations.processing}
//   transactionError={operations.transactionError}
//   transactionHash={operations.transactionHash}
//   onClose={() => {
//     if (!operations.processing) {
//       setOperation(null);
//       operations.setAmount("");
//     }
//   }}
//   onExecute={() => void operations.executeOperation()}
// />

//       <TransferModal
//         isOpen={transferModalOpen}
//         onClose={() => setTransferModalOpen(false)}
//         recipientAddress={transfer.recipientAddress}
//         setRecipientAddress={(value) => {
//           transfer.setRecipientAddress(value);
//           transfer.setRecipientStatus("");
//           transfer.setTransferError("");
//         }}
//         transferAmount={transfer.transferAmount}
//         setTransferAmount={(value) => {
//           transfer.setTransferAmount(value);
//           transfer.setTransferError("");
//         }}
//         accountBalance={balances.accountBalance}
//         recipientStatus={transfer.recipientStatus}
//         transferProcessing={transfer.transferProcessing}
//         transferStatusMessage={transfer.transferStatusMessage}
//         transferError={transfer.transferError}
//         transferSuccessMessage={transfer.transferSuccessMessage}
//         transferHash={transfer.transferHash}
//         onExecute={() => void transfer.executeTransfer()}
//       />

//       <SuccessFooter />

//     </main>
//   );
// };

// export default WalletSuccess;



// import React, { useState } from "react";

// import type {
//   WalletSuccessProps,
//   Operation,
// } from "../types/wallet.types";

// import { useWalletBalances } from "../hooks/useWalletBalances";
// import { useTransactionHistory } from "../hooks/useTransactionHistory";
// import { useWalletOperations } from "../hooks/useWalletOperations";
// import { useTokenTransfer } from "../hooks/useTokenTransfer";

// import { SuccessHeader } from "./QpayUtils/SuccessHeader";
// import { WelcomeSection } from "./QpayUtils/WelcomeSection";
// import { AccountCard } from "./QpayUtils/AccountCard";
// import { BalanceSection } from "./QpayUtils/BalanceSection";
// import { OperationsSection } from "./QpayUtils/OperationsSection";
// import { ActivitySection } from "./QpayUtils/ActivitySection";
// import { OperationModal } from "./QpayUtils/OperationModal";
// import { TransferModal } from "./QpayUtils/TransferModal";
// import { SuccessFooter } from "./QpayUtils/SuccessFooter";

// import "../Styles/WalletSuccess.css";

// const WalletSuccess: React.FC<WalletSuccessProps> = ({
//   address,
//   provider,
//   onDisconnect,
// }) => {
//   const [operation, setOperation] = useState<Operation>(null);

//   const [transferModalOpen, setTransferModalOpen] =
//     useState(false);

//   // Wallet balances
//   const balances = useWalletBalances(address);

//   // Transaction history
//   const history = useTransactionHistory(address);

//   // Refresh balances and transaction history after operations
//   const refreshWalletData = async () => {
//     await Promise.all([
//       balances.loadBalances(),
//       history.loadTransactions(),
//     ]);
//   };

//   // Deposit and withdrawal operations
//   const operations = useWalletOperations({
//     address,
//     provider,
//     operation,
//     onSuccess: refreshWalletData,
//   });

//   // Existing CRDT transfer functionality
//   const transfer = useTokenTransfer({
//     address,
//     provider,
//     onSuccess: refreshWalletData,
//   });

//   // Select the internal balance corresponding to the selected asset
//   const selectedAccountBalance =
//     operations.asset === "QPAY"
//       ? balances.accountBalance
//       : operations.asset === "CRDT"
//         ? balances.internalCrdtBalance
//         : balances.internalTusdBalance;

//   const closeOperationModal = () => {
//     if (operations.processing) return;

//     setOperation(null);
//     operations.closeOperation();
//   };

//   return (
//     <main className="success-page">
//       <SuccessHeader onDisconnect={onDisconnect} />

//       <WelcomeSection />

//       <AccountCard
//         address={address}
//         onCopy={() => {
//           void navigator.clipboard.writeText(address).catch((error) => {
//             console.error(
//               "Could not copy wallet address:",
//               error,
//             );
//           });
//         }}
//       />

//       {/* Wallet and UserAccount balances */}
//       <BalanceSection
//         crdtBalance={balances.crdtBalance}
//         accountBalance={balances.accountBalance}
//         tusdBalance={balances.tusdBalance}
//         internalCrdtBalance={balances.internalCrdtBalance}
//         internalTusdBalance={balances.internalTusdBalance}
//         loadingBalance={balances.loadingBalance}
//         balanceError={balances.balanceError}
//         onRefresh={() => void balances.loadBalances()}
//       />

//       <OperationsSection
//         onOpenOperation={(selectedOperation) => {
//           operations.closeOperation();
//           setOperation(selectedOperation);
//         }}
//         onOpenTransfer={() => setTransferModalOpen(true)}
//       />

//       {/* QPAY, CRDT and tUSDT8 transaction history */}
//       <ActivitySection
//         transactions={history.transactions}
//         loadingTransactions={history.loadingTransactions}
//         transactionHistoryError={history.transactionHistoryError}
//         onRefresh={() => void history.loadTransactions()}
//       />

//       {/* Deposit / withdrawal modal */}
//       <OperationModal
//         operation={operation}
//         asset={operations.asset}
//         setAsset={operations.setAsset}
//         amount={operations.amount}
//         setAmount={operations.setAmount}
//         accountBalance={selectedAccountBalance}
//         processing={operations.processing}
//         transactionError={operations.transactionError}
//         transactionHash={operations.transactionHash}
//         onClose={closeOperationModal}
//         onExecute={() => void operations.executeOperation()}
//       />

//       {/* Existing token transfer modal */}
//       <TransferModal
//         isOpen={transferModalOpen}
//         onClose={() => setTransferModalOpen(false)}
//         recipientAddress={transfer.recipientAddress}
//         setRecipientAddress={(value) => {
//           transfer.setRecipientAddress(value);
//           transfer.setRecipientStatus("");
//           transfer.setTransferError("");
//         }}
//         transferAmount={transfer.transferAmount}
//         setTransferAmount={(value) => {
//           transfer.setTransferAmount(value);
//           transfer.setTransferError("");
//         }}
//         accountBalance={balances.accountBalance}
//         recipientStatus={transfer.recipientStatus}
//         transferProcessing={transfer.transferProcessing}
//         transferStatusMessage={transfer.transferStatusMessage}
//         transferError={transfer.transferError}
//         transferSuccessMessage={transfer.transferSuccessMessage}
//         transferHash={transfer.transferHash}
//         onExecute={() => void transfer.executeTransfer()}
//       />

//       <SuccessFooter />
//     </main>
//   );
// };

// export default WalletSuccess;



import React, { useState } from "react";

import type {
  WalletSuccessProps,
  Operation,
  WalletAsset,
} from "../types/wallet.types";

import { useWalletBalances } from "../hooks/useWalletBalances";
import { useTransactionHistory } from "../hooks/useTransactionHistory";
import { useWalletOperations } from "../hooks/useWalletOperations";
import { useTokenTransfer } from "../hooks/useTokenTransfer";

import { SuccessHeader } from "./QpayUtils/SuccessHeader";
import { WelcomeSection } from "./QpayUtils/WelcomeSection";
import { AccountCard } from "./QpayUtils/AccountCard";
import { BalanceSection } from "./QpayUtils/BalanceSection";
import { OperationsSection } from "./QpayUtils/OperationsSection";
import { ActivitySection } from "./QpayUtils/ActivitySection";
import { OperationModal } from "./QpayUtils/OperationModal";
import { TransferModal } from "./QpayUtils/TransferModal";
import { SuccessFooter } from "./QpayUtils/SuccessFooter";

import "../Styles/WalletSuccess.css";

const WalletSuccess: React.FC<WalletSuccessProps> = ({
  address,
  provider,
  onDisconnect,
}) => {
  const [operation, setOperation] = useState<Operation>(null);

  const [transferModalOpen, setTransferModalOpen] =
    useState(false);

  const [transferAsset, setTransferAsset] =
    useState<WalletAsset>("QPAY");

  // Wallet balances
  const balances = useWalletBalances(address);

  // Transaction history
  const history = useTransactionHistory(address);

  // Refresh balances and transaction history after operations
  const refreshWalletData = async () => {
    await Promise.all([
      balances.loadBalances(),
      history.loadTransactions(),
    ]);
  };

  // Deposit and withdrawal operations
  const operations = useWalletOperations({
    address,
    provider,
    operation,
    onSuccess: refreshWalletData,
  });

  // Transfer operations
 const transfer = useTokenTransfer({
  address,
  provider,
  asset: transferAsset,
  onSuccess: refreshWalletData,
});

  // Internal balance for the selected deposit/withdrawal asset
  const selectedAccountBalance =
    operations.asset === "QPAY"
      ? balances.accountBalance
      : operations.asset === "CRDT"
        ? balances.internalCrdtBalance
        : balances.internalTusdBalance;

  // Internal balance for the selected transfer asset
  const selectedTransferBalance =
    transferAsset === "QPAY"
      ? balances.accountBalance
      : transferAsset === "CRDT"
        ? balances.internalCrdtBalance
        : balances.internalTusdBalance;

  const closeOperationModal = () => {
    if (operations.processing) return;

    setOperation(null);
    operations.closeOperation();
  };

  return (
    <main className="success-page">
      <SuccessHeader onDisconnect={onDisconnect} />

      <WelcomeSection />

      <AccountCard
        address={address}
        onCopy={() => {
          void navigator.clipboard.writeText(address).catch((error) => {
            console.error(
              "Could not copy wallet address:",
              error,
            );
          });
        }}
      />

      {/* Wallet and UserAccount balances */}
      <BalanceSection
        crdtBalance={balances.crdtBalance}
        accountBalance={balances.accountBalance}
        tusdBalance={balances.tusdBalance}
        internalCrdtBalance={balances.internalCrdtBalance}
        internalTusdBalance={balances.internalTusdBalance}
        loadingBalance={balances.loadingBalance}
        balanceError={balances.balanceError}
        onRefresh={() => void balances.loadBalances()}
      />

      <OperationsSection
        onOpenOperation={(selectedOperation) => {
          operations.closeOperation();
          setOperation(selectedOperation);
        }}
        onOpenTransfer={() => setTransferModalOpen(true)}
      />

      {/* QPAY, CRDT and tUSDT8 transaction history */}
      <ActivitySection
        transactions={history.transactions}
        loadingTransactions={history.loadingTransactions}
        transactionHistoryError={history.transactionHistoryError}
        onRefresh={() => void history.loadTransactions()}
      />

      {/* Deposit / withdrawal modal */}
      <OperationModal
        operation={operation}
        asset={operations.asset}
        setAsset={operations.setAsset}
        amount={operations.amount}
        setAmount={operations.setAmount}
        accountBalance={selectedAccountBalance}
        processing={operations.processing}
        transactionError={operations.transactionError}
        transactionHash={operations.transactionHash}
        onClose={closeOperationModal}
        onExecute={() => void operations.executeOperation()}
      />

      {/* Multi-asset transfer modal */}
      <TransferModal
        isOpen={transferModalOpen}
        asset={transferAsset}
        setAsset={setTransferAsset}
        onClose={() => {
          if (!transfer.transferProcessing) {
            setTransferModalOpen(false);
          }
        }}
        recipientAddress={transfer.recipientAddress}
        setRecipientAddress={(value) => {
          transfer.setRecipientAddress(value);
          transfer.setRecipientStatus("");
          transfer.setTransferError("");
        }}
        transferAmount={transfer.transferAmount}
        setTransferAmount={(value) => {
          transfer.setTransferAmount(value);
          transfer.setTransferError("");
        }}
        accountBalance={selectedTransferBalance}
        recipientStatus={transfer.recipientStatus}
        transferProcessing={transfer.transferProcessing}
        transferStatusMessage={transfer.transferStatusMessage}
        transferError={transfer.transferError}
        transferSuccessMessage={transfer.transferSuccessMessage}
        transferHash={transfer.transferHash}
        onExecute={() => void transfer.executeTransfer()}
      />

      <SuccessFooter />
    </main>
  );
};

export default WalletSuccess;

