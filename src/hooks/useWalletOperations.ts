
// import { useState } from "react";
// import type { Address, EIP1193Provider } from "viem";

// import {
//   depositToUserAccount,
//   withdrawFromUserAccount,
// } from "../lib/aevum/userAccount";

// import { validateConnectedWallet } from "../services/walletValidation";
// import { formatWalletError } from "../services/walletErrors";

// import type { Operation } from "../types/wallet.types";

// interface UseWalletOperationsProps {
//   address: string;
//   provider: EIP1193Provider;
//   operation: Operation;
//   onSuccess?: () => Promise<void>;
// }

// export function useWalletOperations({
//   address,
//   provider,
//   operation,
//   onSuccess,
// }: UseWalletOperationsProps) {
//   const [amount, setAmount] = useState("");
//   const [processing, setProcessing] = useState(false);
//   const [transactionError, setTransactionError] = useState("");
//   const [transactionHash, setTransactionHash] = useState("");

//   const openOperation = (type: Operation) => {
    
//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   const closeOperation = () => {
//     if (processing) return;

//     setAmount("");
//     setTransactionError("");
//     setTransactionHash("");
//   };

//   const executeOperation = async () => {
//     if (processing) return;

//     if (!operation) {
//       setTransactionError("Please select a valid operation.");
//       return;
//     }

//     if (
//       !amount ||
//       !Number.isFinite(Number(amount)) ||
//       Number(amount) <= 0
//     ) {
//       setTransactionError("Enter a valid amount.");
//       return;
//     }

//     try {
//       setProcessing(true);
//       setTransactionError("");
//       setTransactionHash("");

//       const walletAddress = address as Address;

//       await validateConnectedWallet(provider, walletAddress);

//       let hash: `0x${string}`;

//       if (operation === "deposit") {
//         hash = await depositToUserAccount(
//           provider,
//           walletAddress,
//           amount
//         );
//       } else if (operation === "withdraw") {
//         hash = await withdrawFromUserAccount(
//           provider,
//           walletAddress,
//           amount
//         );
//       } else {
//         throw new Error("Please select a valid operation.");
//       }

//       setTransactionHash(hash);
//       setAmount("");

//       await onSuccess?.();
//     } catch (error) {
//       console.error("Transaction failed:", error);

//       setTransactionError(
//         formatWalletError(error, "Transaction failed.")
//       );
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return {
//     amount,
//     setAmount,
//     processing,
//     transactionError,
//     transactionHash,
//     openOperation,
//     closeOperation,
//     executeOperation,
//   };
// }



import { useState } from "react";
import type { Address, EIP1193Provider } from "viem";

import {
  depositToUserAccount,
  withdrawFromUserAccount,
} from "../lib/aevum/userAccount";

import { validateConnectedWallet } from "../services/walletValidation";
import { formatWalletError } from "../services/walletErrors";

import type { Operation } from "../types/wallet.types";

interface UseWalletOperationsProps {
  address: string;
  provider: EIP1193Provider;
  operation: Operation;
  onSuccess?: () => Promise<void>;
}

export function useWalletOperations({
  address,
  provider,
  operation,
  onSuccess,
}: UseWalletOperationsProps) {
  const [amount, setAmount] = useState("");
  const [processing, setProcessing] = useState(false);
  const [transactionError, setTransactionError] = useState("");
  const [transactionHash, setTransactionHash] = useState("");

  const closeOperation = () => {
    if (processing) return;

    setAmount("");
    setTransactionError("");
    setTransactionHash("");
  };

  const executeOperation = async () => {
    if (processing) return;

    if (!operation) {
      setTransactionError("Please select a valid operation.");
      return;
    }

    if (
      !amount.trim() ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      setTransactionError("Enter a valid amount.");
      return;
    }

    try {
      setProcessing(true);
      setTransactionError("");
      setTransactionHash("");

      const walletAddress = address as Address;

      await validateConnectedWallet(provider, walletAddress);

      let hash: `0x${string}`;

      switch (operation) {
        case "deposit":
          hash = await depositToUserAccount(
            provider,
            walletAddress,
            amount
          );
          break;

        case "withdraw":
          hash = await withdrawFromUserAccount(
            provider,
            walletAddress,
            amount
          );
          break;

        default:
          throw new Error("Please select a valid operation.");
      }

      setTransactionHash(hash);
      setAmount("");

      await onSuccess?.();
    } catch (error) {
      console.error("Transaction failed:", error);

      setTransactionError(
        formatWalletError(error, "Transaction failed.")
      );
    } finally {
      setProcessing(false);
    }
  };

  return {
    amount,
    setAmount,
    processing,
    transactionError,
    transactionHash,
    closeOperation,
    executeOperation,
  };
}
