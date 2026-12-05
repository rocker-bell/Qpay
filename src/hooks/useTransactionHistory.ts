
// import { useCallback, useEffect, useState } from "react";
// import type { Address } from "viem";

// import type { AccountTransaction } from "../types/wallet.types";
// import { getWalletTransactionHistory } from "../services/walletHistory";

// export function useTransactionHistory(address: string) {
//   const [transactions, setTransactions] = useState<AccountTransaction[]>([]);
//   const [loadingTransactions, setLoadingTransactions] = useState(false);
//   const [transactionHistoryError, setTransactionHistoryError] = useState("");

//   const loadTransactions = useCallback(async () => {
//     try {
//       setLoadingTransactions(true);
//       setTransactionHistoryError("");

//       const history = await getWalletTransactionHistory(
//         address as Address
//       );

//       setTransactions(history);
//     } catch (error) {
//       console.error("Transaction history loading failed:", error);

//       setTransactionHistoryError(
//         error instanceof Error
//           ? error.message
//           : "Unable to retrieve transaction history."
//       );
//     } finally {
//       setLoadingTransactions(false);
//     }
//   }, [address]);

//   useEffect(() => {
//     void loadTransactions();
//   }, [loadTransactions]);

//   return {
//     transactions,
//     loadingTransactions,
//     transactionHistoryError,
//     loadTransactions,
//   };
// }






import { useCallback, useEffect, useState } from "react";
import type { Address } from "viem";
import type { AccountTransaction } from "../types/wallet.types";
import { getWalletTransactionHistory } from "../services/walletHistory";

export function useTransactionHistory(address: string) {
  const [transactions, setTransactions] = useState<AccountTransaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [transactionHistoryError, setTransactionHistoryError] = useState("");

  const loadTransactions = useCallback(async () => {
    try {
      setLoadingTransactions(true);
      setTransactionHistoryError("");

      const history = await getWalletTransactionHistory(
        address as Address
      );

      setTransactions(history);
    } catch (error) {
      console.error("Transaction history loading failed:", error);

      setTransactionHistoryError(
        error instanceof Error
          ? error.message
          : "Unable to retrieve transaction history."
      );
    } finally {
      setLoadingTransactions(false);
    }
  }, [address]);

  useEffect(() => {
    void loadTransactions();
  }, [loadTransactions]);

  return {
    transactions,
    loadingTransactions,
    transactionHistoryError,
    loadTransactions,
  };
}
