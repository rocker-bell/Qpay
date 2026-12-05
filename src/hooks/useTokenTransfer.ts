
// import { useState } from "react";
// import {
//   isAddress,
//   parseEther,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import {
//   getUserBalance,
//   isUserRegistered,
//   transferToUserAccount,
// } from "../lib/aevum/userAccount";

// import { validateConnectedWallet } from "../services/walletValidation";
// import { formatWalletError } from "../services/walletErrors";

// interface UseTokenTransferProps {
//   address: string;
//   provider: EIP1193Provider;
//   onSuccess?: () => Promise<void>;
// }

// export function useTokenTransfer({
//   address,
//   provider,
//   onSuccess,
// }: UseTokenTransferProps) {
//   const [recipientAddress, setRecipientAddress] = useState("");
//   const [transferAmount, setTransferAmount] = useState("");

//   const [recipientStatus, setRecipientStatus] = useState("");
//   const [transferProcessing, setTransferProcessing] = useState(false);

//   const [transferStatusMessage, setTransferStatusMessage] = useState("");
//   const [transferError, setTransferError] = useState("");
//   const [transferSuccessMessage, setTransferSuccessMessage] = useState("");
//   const [transferHash, setTransferHash] = useState("");

// //   const resetTransfer = () => {
// //     setRecipientAddress("");
// //     setTransferAmount("");
// //     setRecipientStatus("");
// //     setTransferProcessing(false);
// //     setTransferStatusMessage("");
// //     setTransferError("");
// //     setTransferSuccessMessage("");
// //     setTransferHash("");
// //   };

//   const executeTransfer = async () => {
//     if (transferProcessing) return;

//     setTransferError("");
//     setTransferSuccessMessage("");
//     setTransferStatusMessage("");
//     setTransferHash("");
//     setRecipientStatus("");

//     const trimmedRecipient = recipientAddress.trim();
//     const senderAddress = address as Address;

//     if (!isAddress(trimmedRecipient)) {
//       setRecipientStatus("Invalid recipient address");
//       setTransferError(
//         "Please enter a valid Ethereum recipient address."
//       );
//       return;
//     }

//     const normalizedRecipient = trimmedRecipient as Address;

//     if (
//       normalizedRecipient.toLowerCase() ===
//       senderAddress.toLowerCase()
//     ) {
//       setRecipientStatus("Cannot transfer to your own address");
//       setTransferError(
//         "You cannot transfer TQDAY to your own wallet address."
//       );
//       return;
//     }

//     try {
//       setTransferProcessing(true);

//       setTransferStatusMessage(
//         "Verifying connected wallet and network..."
//       );

//       await validateConnectedWallet(provider, senderAddress);

//       setTransferStatusMessage("Checking account registration...");

//       const senderRegistered = await isUserRegistered(senderAddress);

//       if (!senderRegistered) {
//         throw new Error(
//           "Your wallet is not registered with Qpay. Please register your Qpay account before sending TQDAY."
//         );
//       }

//       setRecipientStatus("Checking recipient registration...");
//       setTransferStatusMessage("Verifying recipient registration...");

//       const recipientRegistered =
//         await isUserRegistered(normalizedRecipient);

//       if (!recipientRegistered) {
//         setRecipientStatus("Recipient not registered");

//         throw new Error(
//           "This recipient is not registered with Qpay. They must create a Qpay account before receiving TQDAY."
//         );
//       }

//       setRecipientStatus("Verified Qpay account");

//       setTransferStatusMessage(
//         "Verifying sender TQDAY balance..."
//       );

//       const latestSenderBalanceWei =
//         await getUserBalance(senderAddress);

//       const normalizedAmount = transferAmount.trim();

//       if (
//         !normalizedAmount ||
//         !/^\d+(\.\d{1,18})?$/.test(normalizedAmount)
//       ) {
//         throw new Error(
//           "Enter a valid TQDAY amount with up to 18 decimal places."
//         );
//       }

//       let amountWei: bigint;

//       try {
//         amountWei = parseEther(normalizedAmount);
//       } catch {
//         throw new Error("Enter a valid TQDAY amount.");
//       }

//       if (amountWei <= 0n) {
//         throw new Error(
//           "Transfer amount must be greater than zero."
//         );
//       }

//       if (amountWei > latestSenderBalanceWei) {
//         throw new Error(
//           "Insufficient TQDAY balance in your Qpay account."
//         );
//       }

//       setTransferStatusMessage(
//         "Submitting transfer and waiting for confirmation..."
//       );

//       const hash = await transferToUserAccount(
//         provider,
//         senderAddress,
//         normalizedRecipient,
//         normalizedAmount
//       );

//       setTransferHash(hash);
//       setTransferSuccessMessage("Transfer successful!");
//       setTransferStatusMessage("");

//       setRecipientAddress("");
//       setTransferAmount("");
//       setRecipientStatus("");

//       await onSuccess?.();
//     } catch (error) {
//       console.error("Transfer failed:", error);

//       setTransferStatusMessage("");
//       setTransferError(
//         formatWalletError(
//           error,
//           "Transfer failed due to an unexpected error."
//         )
//       );
//     } finally {
//       setTransferProcessing(false);
//     }
//   };


// return {
//   recipientAddress,
//   setRecipientAddress,

//   transferAmount,
//   setTransferAmount,

//   recipientStatus,
//   setRecipientStatus,

//   transferProcessing,
//   transferStatusMessage,
//   transferError,
//   setTransferError,

//   transferSuccessMessage,
//   transferHash,

//   executeTransfer,
// };
// }



import { useState } from "react";
import {
  createPublicClient,
  createWalletClient,
  custom,
  formatUnits,
  isAddress,
  parseEther,
  parseUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import {
  getUserBalance,
  getInternalTokenBalance,
  isUserRegistered,
  transferToUserAccount,
  USER_ACCOUNT_ADDRESS,
} from "../lib/aevum/userAccount";

import { getTokenDecimals, CREDIT_TOKEN_ADDRESS } from "../lib/aevum/creditToken";
import {
  TUSD8_ADDRESS,
  TUSD8_DECIMALS,
} from "../lib/aevum/contracts";

import { aevumTestnet } from "../lib/aevum";

import { validateConnectedWallet } from "../services/walletValidation";
import { formatWalletError } from "../services/walletErrors";

export type WalletAsset = "QPAY" | "CRDT" | "TUSD8";

interface UseTokenTransferProps {
  address: string;
  provider: EIP1193Provider;
  asset: WalletAsset;
  onSuccess?: () => Promise<void>;
}

const userAccountTransferAbi = [
  {
    type: "function",
    name: "transferToken",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
] as const;

export function useTokenTransfer({
  address,
  provider,
  asset,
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
      setTransferError("Please enter a valid Ethereum recipient address.");
      return;
    }

    const normalizedRecipient = trimmedRecipient as Address;

    if (
      normalizedRecipient.toLowerCase() ===
      senderAddress.toLowerCase()
    ) {
      setRecipientStatus("Cannot transfer to your own address");
      setTransferError("You cannot transfer tokens to your own wallet address.");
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
          "Your wallet is not registered with Qpay. Please register your Qpay account before sending tokens."
        );
      }

      setRecipientStatus("Checking recipient registration...");
      setTransferStatusMessage("Verifying recipient registration...");

      const recipientRegistered =
        await isUserRegistered(normalizedRecipient);

      if (!recipientRegistered) {
        setRecipientStatus("Recipient not registered");

        throw new Error(
          "This recipient is not registered with Qpay. They must create a Qpay account before receiving tokens."
        );
      }

      setRecipientStatus("Verified Qpay account");

      const normalizedAmount = transferAmount.trim();

      if (!normalizedAmount || !/^\d+(\.\d+)?$/.test(normalizedAmount)) {
        throw new Error("Enter a valid transfer amount.");
      }

      let tokenAddress: Address | undefined;
      let decimals = 18;

      if (asset === "CRDT") {
        tokenAddress = CREDIT_TOKEN_ADDRESS;
        decimals = await getTokenDecimals();
      } else if (asset === "TUSD8") {
        tokenAddress = TUSD8_ADDRESS;
        decimals = TUSD8_DECIMALS;
      }

      const decimalPattern = new RegExp(
        `^\\d+(\\.\\d{1,${decimals}})?$`
      );

      if (!decimalPattern.test(normalizedAmount)) {
        throw new Error(
          `Enter a valid ${asset} amount with up to ${decimals} decimal places.`
        );
      }

      const amountWei =
        asset === "QPAY"
          ? parseEther(normalizedAmount)
          : parseUnits(normalizedAmount, decimals);

      if (amountWei <= 0n) {
        throw new Error("Transfer amount must be greater than zero.");
      }

      setTransferStatusMessage(
        `Checking your internal ${asset} balance...`
      );

      let senderBalance: bigint;

      if (asset === "QPAY") {
        senderBalance = await getUserBalance(senderAddress);
      } else {
        senderBalance = await getInternalTokenBalance(
          senderAddress,
          tokenAddress!
        );
      }

      if (amountWei > senderBalance) {
        throw new Error(
          `Insufficient ${asset} balance in your Qpay account. Available: ${formatUnits(
            senderBalance,
            decimals
          )} ${asset}.`
        );
      }

      setTransferStatusMessage(
        `Submitting ${asset} transfer and waiting for confirmation...`
      );

      let hash: `0x${string}`;

      if (asset === "QPAY") {
        // Native TQDAY transfer: preserve the existing working path.
        hash = await transferToUserAccount(
          provider,
          senderAddress,
          normalizedRecipient,
          normalizedAmount
        );
      } else {
        // ERC-20 transfer: move tokens from the sender's
        // internal Qpay balance to the recipient's internal balance.
        const walletClient = createWalletClient({
          account: senderAddress,
          chain: aevumTestnet,
          transport: custom(provider),
        });

        const publicClient = createPublicClient({
          chain: aevumTestnet,
          transport: custom(provider),
        });

        hash = await walletClient.writeContract({
          address: USER_ACCOUNT_ADDRESS,
          abi: userAccountTransferAbi,
          functionName: "transferToken",
          args: [
            normalizedRecipient,
            tokenAddress!,
            amountWei,
          ],
          account: senderAddress,
          chain: aevumTestnet,
        });

        await publicClient.waitForTransactionReceipt({ hash });
      }

      setTransferHash(hash);
      setTransferSuccessMessage(`${asset} transfer successful!`);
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
          `${asset} transfer failed due to an unexpected error.`
        )
      );
    } finally {
      setTransferProcessing(false);
    }
  };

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
