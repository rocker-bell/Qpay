
import { formatEther, formatUnits } from "viem";

export const formatCreditBalance = (
  balance: bigint,
  decimals: number
): string => {
  return Number(formatUnits(balance, decimals)).toLocaleString(
    "en-US",
    { maximumFractionDigits: 4 }
  );
};

export const formatAccountBalance = (
  balance: bigint
): string => {
  return Number(formatEther(balance)).toLocaleString(
    "en-US",
    { maximumFractionDigits: 6 }
  );
};

export const formatTransactionAmount = (
  amount: bigint
): string => {
  return Number(formatEther(amount)).toLocaleString(
    "en-US",
    { maximumFractionDigits: 6 }
  );
};
