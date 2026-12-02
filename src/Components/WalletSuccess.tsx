
import React, { useState } from "react";

import type {
  WalletSuccessProps,
  Operation,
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

  const balances = useWalletBalances(address);

  const history = useTransactionHistory(address);

  const refreshWalletData = async () => {
    await Promise.all([
      balances.loadBalances(),
      history.loadTransactions(),
    ]);
  };

 const operations = useWalletOperations({
  address,
  provider,
  operation,
  onSuccess: refreshWalletData,
});

  const transfer = useTokenTransfer({
    address,
    provider,
    onSuccess: refreshWalletData,
  });

  return (
    <main className="success-page">

      <SuccessHeader onDisconnect={onDisconnect} />

      <WelcomeSection />

      <AccountCard
        address={address}
        onCopy={() => {
          void navigator.clipboard.writeText(address).catch((error) => {
            console.error("Could not copy wallet address:", error);
          });
        }}
      />

      <BalanceSection
        crdtBalance={balances.crdtBalance}
        accountBalance={balances.accountBalance}
        tusdBalance={balances.tusdBalance}
        loadingBalance={balances.loadingBalance}
        balanceError={balances.balanceError}
        onRefresh={() => void balances.loadBalances()}
      />

      <OperationsSection
        onOpenOperation={setOperation}
        onOpenTransfer={() => setTransferModalOpen(true)}
      />

      <ActivitySection
        transactions={history.transactions}
        loadingTransactions={history.loadingTransactions}
        transactionHistoryError={history.transactionHistoryError}
        onRefresh={() => void history.loadTransactions()}
      />

      <OperationModal
  operation={operation}
  amount={operations.amount}
  setAmount={operations.setAmount}
  accountBalance={balances.accountBalance}
  processing={operations.processing}
  transactionError={operations.transactionError}
  transactionHash={operations.transactionHash}
  onClose={() => {
    if (!operations.processing) {
      setOperation(null);
      operations.setAmount("");
    }
  }}
  onExecute={() => void operations.executeOperation()}
/>

      <TransferModal
        isOpen={transferModalOpen}
        onClose={() => setTransferModalOpen(false)}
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
        accountBalance={balances.accountBalance}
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
