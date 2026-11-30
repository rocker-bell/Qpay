
import { useState } from "react";
import {
  isAddress,
  parseEther,
  type Address,
  type EIP1193Provider,
} from "viem";

import {
  getUserBalance,
  isUserRegistered,
  transferToUserAccount,
} from "../lib/aevum/userAccount";

import { validateConnectedWallet } from "../services/walletValidation";
import { formatWalletError } from "../services/walletErrors";

interface UseTokenTransferProps {
  address: string;
  provider: EIP1193Provider;
  onSuccess?: () => Promise<void>;
}

export function useTokenTransfer({
  address,
  provider,
  onSuccess,
}: UseTokenTransferProps) {
  const [recipientAddress, setRecipientAddress] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const [recipientStatus, setRecipientStatus] = useState("");
  const [transferProcessing, setTransferProcessing] = useState(false);

  const [transferStatusMessage, setTransferStatusMessage] = useState("");
  const [transferError, setTransferError] = useState("");
  const [transferSuccessMessage, setTransferSuccessMessage] = useState("");
  const [transferHash, setTransferHash] = useState("");

//   const resetTransfer = () => {
//     setRecipientAddress("");
//     setTransferAmount("");
//     setRecipientStatus("");
//     setTransferProcessing(false);
//     setTransferStatusMessage("");
//     setTransferError("");
//     setTransferSuccessMessage("");
//     setTransferHash("");
//   };

  const executeTransfer = async () => {
    if (transferProcessing) return;

    setTransferError("");
    setTransferSuccessMessage("");
    setTransferStatusMessage("");
    setTransferHash("");
    setRecipientStatus("");

    const trimmedRecipient = recipientAddress.trim();
    const senderAddress = address as Address;

    if (!isAddress(trimmedRecipient)) {
      setRecipientStatus("Invalid recipient address");
      setTransferError(
        "Please enter a valid Ethereum recipient address."
      );
      return;
    }

    const normalizedRecipient = trimmedRecipient as Address;

    if (
      normalizedRecipient.toLowerCase() ===
      senderAddress.toLowerCase()
    ) {
      setRecipientStatus("Cannot transfer to your own address");
      setTransferError(
        "You cannot transfer TQDAY to your own wallet address."
      );
      return;
    }

    try {
      setTransferProcessing(true);

      setTransferStatusMessage(
        "Verifying connected wallet and network..."
      );

      await validateConnectedWallet(provider, senderAddress);

      setTransferStatusMessage("Checking account registration...");

      const senderRegistered = await isUserRegistered(senderAddress);

      if (!senderRegistered) {
        throw new Error(
          "Your wallet is not registered with Qpay. Please register your Qpay account before sending TQDAY."
        );
      }

      setRecipientStatus("Checking recipient registration...");
      setTransferStatusMessage("Verifying recipient registration...");

      const recipientRegistered =
        await isUserRegistered(normalizedRecipient);

      if (!recipientRegistered) {
        setRecipientStatus("Recipient not registered");

        throw new Error(
          "This recipient is not registered with Qpay. They must create a Qpay account before receiving TQDAY."
        );
      }

      setRecipientStatus("Verified Qpay account");

      setTransferStatusMessage(
        "Verifying sender TQDAY balance..."
      );

      const latestSenderBalanceWei =
        await getUserBalance(senderAddress);

      const normalizedAmount = transferAmount.trim();

      if (
        !normalizedAmount ||
        !/^\d+(\.\d{1,18})?$/.test(normalizedAmount)
      ) {
        throw new Error(
          "Enter a valid TQDAY amount with up to 18 decimal places."
        );
      }

      let amountWei: bigint;

      try {
        amountWei = parseEther(normalizedAmount);
      } catch {
        throw new Error("Enter a valid TQDAY amount.");
      }

      if (amountWei <= 0n) {
        throw new Error(
          "Transfer amount must be greater than zero."
        );
      }

      if (amountWei > latestSenderBalanceWei) {
        throw new Error(
          "Insufficient TQDAY balance in your Qpay account."
        );
      }

      setTransferStatusMessage(
        "Submitting transfer and waiting for confirmation..."
      );

      const hash = await transferToUserAccount(
        provider,
        senderAddress,
        normalizedRecipient,
        normalizedAmount
      );

      setTransferHash(hash);
      setTransferSuccessMessage("Transfer successful!");
      setTransferStatusMessage("");

      setRecipientAddress("");
      setTransferAmount("");
      setRecipientStatus("");

      await onSuccess?.();
    } catch (error) {
      console.error("Transfer failed:", error);

      setTransferStatusMessage("");
      setTransferError(
        formatWalletError(
          error,
          "Transfer failed due to an unexpected error."
        )
      );
    } finally {
      setTransferProcessing(false);
    }
  };

//   return {
//     recipientAddress,
//     setRecipientAddress,
//     transferAmount,
//     setTransferAmount,
//     recipientStatus,
//     setRecipientStatus,
//     transferProcessing,
//     transferStatusMessage,
//     transferError,
//     transferSuccessMessage,
//     transferHash,
//     resetTransfer,
//     executeTransfer,
//   };
return {
  recipientAddress,
  setRecipientAddress,

  transferAmount,
  setTransferAmount,

  recipientStatus,
  setRecipientStatus,

  transferProcessing,
  transferStatusMessage,
  transferError,
  setTransferError,

  transferSuccessMessage,
  transferHash,

  executeTransfer,
};
}
