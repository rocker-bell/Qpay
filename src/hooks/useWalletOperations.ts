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
//       !amount.trim() ||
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

//       switch (operation) {
//         case "deposit":
//           hash = await depositToUserAccount(
//             provider,
//             walletAddress,
//             amount
//           );
//           break;

//         case "withdraw":
//           hash = await withdrawFromUserAccount(
//             provider,
//             walletAddress,
//             amount
//           );
//           break;

//         default:
//           throw new Error("Please select a valid operation.");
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
//     closeOperation,
//     executeOperation,
//   };
// }



import { useState } from "react";
import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseAbi,
  parseUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import {
  depositToUserAccount,
  withdrawFromUserAccount,
  getInternalTokenBalance,
  USER_ACCOUNT_ADDRESS,
} from "../lib/aevum/userAccount";

import {
  CREDIT_TOKEN_ADDRESS,
  getTokenDecimals,
} from "../lib/aevum/creditToken";

import {
  TUSD8_ADDRESS,
  TUSD8_DECIMALS,
  erc20Abi,
} from "../lib/aevum/contracts";

import { aevumTestnet } from "../lib/aevum";

import { validateConnectedWallet } from "../services/walletValidation";
import { formatWalletError } from "../services/walletErrors";

import type {
  Operation,
  WalletAsset,
} from "../types/wallet.types";

interface UseWalletOperationsProps {
  address: string;
  provider: EIP1193Provider;
  operation: Operation;
  onSuccess?: () => Promise<void>;
}

const userAccountTokenAbi = parseAbi([
  "function depositToken(address token, uint256 amount) external",
  "function withdrawToken(address token, uint256 amount) external",
]);

const erc20AllowanceAbi = parseAbi([
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
]);

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

const TOKEN_CONFIG = {
  QPAY: {
    symbol: "QPAY",
    decimals: 18,
  },
  CRDT: {
    symbol: "CRDT",
  },
  TUSD8: {
    symbol: "tUSDT8",
    decimals: TUSD8_DECIMALS,
  },
} as const;

export function useWalletOperations({
  address,
  provider,
  operation,
  onSuccess,
}: UseWalletOperationsProps) {
  const [amount, setAmount] = useState("");
  const [asset, setAsset] = useState<WalletAsset>("QPAY");
  const [processing, setProcessing] = useState(false);
  const [transactionError, setTransactionError] = useState("");
  const [transactionHash, setTransactionHash] = useState("");

  const closeOperation = () => {
    if (processing) return;

    setAmount("");
    setTransactionError("");
    setTransactionHash("");
  };

  const getAssetDecimals = async (): Promise<number> => {
    if (asset === "QPAY") return 18;
    if (asset === "TUSD8") return TUSD8_DECIMALS;

    return await getTokenDecimals();
  };

  const getTokenAddress = (): Address | null => {
    if (asset === "CRDT") return CREDIT_TOKEN_ADDRESS;
    if (asset === "TUSD8") return TUSD8_ADDRESS;
    return null;
  };

  const executeErc20Operation = async (
    walletAddress: Address,
    tokenAddress: Address,
    tokenAmount: bigint,
  ): Promise<`0x${string}`> => {
    const walletClient = createWalletClient({
      account: walletAddress,
      chain: aevumTestnet,
      transport: custom(provider),
    });

    if (operation === "deposit") {
      const allowance = await publicClient.readContract({
        address: tokenAddress,
        abi: erc20AllowanceAbi,
        functionName: "allowance",
        args: [walletAddress, USER_ACCOUNT_ADDRESS],
      });

      if (allowance < tokenAmount) {
        const approvalHash = await walletClient.writeContract({
          address: tokenAddress,
          abi: erc20AllowanceAbi,
          functionName: "approve",
          args: [USER_ACCOUNT_ADDRESS, tokenAmount],
        });

        const approvalReceipt =
          await publicClient.waitForTransactionReceipt({
            hash: approvalHash,
          });

        if (approvalReceipt.status !== "success") {
          throw new Error("Token approval failed.");
        }
      }

      const depositHash = await walletClient.writeContract({
        address: USER_ACCOUNT_ADDRESS,
        abi: userAccountTokenAbi,
        functionName: "depositToken",
        args: [tokenAddress, tokenAmount],
      });

      const receipt = await publicClient.waitForTransactionReceipt({
        hash: depositHash,
      });

      if (receipt.status !== "success") {
        throw new Error("Token deposit failed.");
      }

      return depositHash;
    }

    if (operation === "withdraw") {
      const internalBalance = await getInternalTokenBalance(
        walletAddress,
        tokenAddress,
      );

      if (internalBalance < tokenAmount) {
        throw new Error("Insufficient UserAccount token balance.");
      }

      const withdrawHash = await walletClient.writeContract({
        address: USER_ACCOUNT_ADDRESS,
        abi: userAccountTokenAbi,
        functionName: "withdrawToken",
        args: [tokenAddress, tokenAmount],
      });

      const receipt = await publicClient.waitForTransactionReceipt({
        hash: withdrawHash,
      });

      if (receipt.status !== "success") {
        throw new Error("Token withdrawal failed.");
      }

      return withdrawHash;
    }

    throw new Error("Please select a valid operation.");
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

      const decimals = await getAssetDecimals();
      const parsedAmount = parseUnits(amount, decimals);

      if (parsedAmount <= 0n) {
        throw new Error("Enter an amount greater than zero.");
      }

      let hash: `0x${string}`;

      if (asset === "QPAY") {
        if (operation === "deposit") {
          hash = await depositToUserAccount(
            provider,
            walletAddress,
            amount,
          );
        } else {
          hash = await withdrawFromUserAccount(
            provider,
            walletAddress,
            amount,
          );
        }

        const receipt = await publicClient.waitForTransactionReceipt({
          hash,
        });

        if (receipt.status !== "success") {
          throw new Error("QPAY transaction failed.");
        }
      } else {
        const tokenAddress = getTokenAddress();

        if (!tokenAddress) {
          throw new Error("Unsupported token selected.");
        }

        hash = await executeErc20Operation(
          walletAddress,
          tokenAddress,
          parsedAmount,
        );
      }

      setTransactionHash(hash);
      setAmount("");

      await onSuccess?.();
    } catch (error) {
      console.error("Transaction failed:", error);

      setTransactionError(
        formatWalletError(error, "Transaction failed."),
      );
    } finally {
      setProcessing(false);
    }
  };

  return {
    amount,
    setAmount,
    asset,
    setAsset,
    processing,
    transactionError,
    transactionHash,
    closeOperation,
    executeOperation,
  };
}
