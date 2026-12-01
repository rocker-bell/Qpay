
import { useCallback, useEffect, useState } from "react";
import {
  formatEther,
  formatUnits,
  type Address,
} from "viem";

import {
  getCreditTokenBalance,
  getTokenDecimals,
} from "../lib/aevum/creditToken";

import {
  getUserBalance,
} from "../lib/aevum/userAccount";

export function useWalletBalances(address: string) {
  const [crdtBalance, setCrdtBalance] = useState("0");
  const [accountBalance, setAccountBalance] = useState("0");

  const [loadingBalance, setLoadingBalance] = useState(true);
  const [balanceError, setBalanceError] = useState("");

  const loadBalances = useCallback(async () => {
    try {
      setLoadingBalance(true);
      setBalanceError("");

      const walletAddress = address as Address;

      const [
        tokenBalance,
        tokenDecimals,
        userBalance,
      ] = await Promise.all([
        getCreditTokenBalance(walletAddress),
        getTokenDecimals(),
        getUserBalance(walletAddress),
      ]);

      setCrdtBalance(
        Number(formatUnits(tokenBalance, tokenDecimals))
          .toLocaleString("en-US", {
            maximumFractionDigits: 4,
          })
      );

      setAccountBalance(
        Number(formatEther(userBalance))
          .toLocaleString("en-US", {
            maximumFractionDigits: 6,
          })
      );
    } catch (error) {
      console.error("Balance loading failed:", error);

      setBalanceError(
        error instanceof Error
          ? error.message
          : "Unable to load wallet balances."
      );
    } finally {
      setLoadingBalance(false);
    }
  }, [address]);

  useEffect(() => {
    void loadBalances();
  }, [loadBalances]);

  return {
    crdtBalance,
    accountBalance,
    loadingBalance,
    balanceError,
    loadBalances,
  };
}
