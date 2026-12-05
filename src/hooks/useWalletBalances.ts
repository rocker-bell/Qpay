
// import { useCallback, useEffect, useState } from "react";
// import {
//   formatEther,
//   formatUnits,
//   type Address,
// } from "viem";

// import {
//   getCreditTokenBalance,
//   getTokenDecimals,
// } from "../lib/aevum/creditToken";

// import {
//   getUserBalance,
// } from "../lib/aevum/userAccount";



// export function useWalletBalances(address: string) {
//   const [crdtBalance, setCrdtBalance] = useState("0");
//   const [accountBalance, setAccountBalance] = useState("0");

//   const [loadingBalance, setLoadingBalance] = useState(true);
//   const [balanceError, setBalanceError] = useState("");



//   const loadBalances = useCallback(async () => {
//     try {
//       setLoadingBalance(true);
//       setBalanceError("");

//       const walletAddress = address as Address;

//       const [
//         tokenBalance,
//         tokenDecimals,
//         userBalance,
//       ] = await Promise.all([
//         getCreditTokenBalance(walletAddress),
//         getTokenDecimals(),
//         getUserBalance(walletAddress),
//       ]);

//       setCrdtBalance(
//         Number(formatUnits(tokenBalance, tokenDecimals))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 4,
//           })
//       );

//       setAccountBalance(
//         Number(formatEther(userBalance))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 6,
//           })
//       );
//     } catch (error) {
//       console.error("Balance loading failed:", error);

//       setBalanceError(
//         error instanceof Error
//           ? error.message
//           : "Unable to load wallet balances."
//       );
//     } finally {
//       setLoadingBalance(false);
//     }
//   }, [address]);

//   useEffect(() => {
//     void loadBalances();
//   }, [loadBalances]);

//   return {
//     crdtBalance,
//     accountBalance,
//     loadingBalance,
//     balanceError,
//     loadBalances,
//   };
// }



// import { useCallback, useEffect, useState } from "react";
// import {
//   formatEther,
//   formatUnits,
//   type Address,
// } from "viem";

// import {
//   getCreditTokenBalance,
//   getTokenDecimals,
// } from "../lib/aevum/creditToken";

// import {
//   getUserBalance,
// } from "../lib/aevum/userAccount";

// import { getTusd8Balance } from "../lib/aevum/tusd";

// export function useWalletBalances(address: string) {
//   const [crdtBalance, setCrdtBalance] = useState("0");
//   const [accountBalance, setAccountBalance] = useState("0");
//   const [tusdBalance, setTusdBalance] = useState("0");

//   const [loadingBalance, setLoadingBalance] = useState(true);
//   const [balanceError, setBalanceError] = useState("");

//   const loadBalances = useCallback(async () => {
//     if (!address) {
//       setCrdtBalance("0");
//       setAccountBalance("0");
//       setTusdBalance("0");
//       setLoadingBalance(false);
//       return;
//     }

//     try {
//       setLoadingBalance(true);
//       setBalanceError("");

//       const walletAddress = address as Address;

//       const [
//         tokenBalance,
//         tokenDecimals,
//         userBalance,
//         tusdBalanceRaw,
//       ] = await Promise.all([
//         getCreditTokenBalance(walletAddress),
//         getTokenDecimals(),
//         getUserBalance(walletAddress),
//         getTusd8Balance(walletAddress),
//       ]);

//       setCrdtBalance(
//         Number(formatUnits(tokenBalance, tokenDecimals))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 4,
//           })
//       );

//       setAccountBalance(
//         Number(formatEther(userBalance))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 6,
//           })
//       );

//       setTusdBalance(
//         Number(formatUnits(tusdBalanceRaw, 6))
//           .toLocaleString("en-US", {
//             maximumFractionDigits: 2,
//           })
//       );

//     } catch (error) {
//       console.error("Balance loading failed:", error);

//       setBalanceError(
//         error instanceof Error
//           ? error.message
//           : "Unable to load wallet balances."
//       );
//     } finally {
//       setLoadingBalance(false);
//     }
//   }, [address]);

//   useEffect(() => {
//     void loadBalances();
//   }, [loadBalances]);

//   return {
//     crdtBalance,
//     accountBalance,
//     tusdBalance,
//     loadingBalance,
//     balanceError,
//     loadBalances,
//   };
// }



import { useCallback, useEffect, useState } from "react";
import {
  formatEther,
  formatUnits,
  type Address,
} from "viem";

import {
  getCreditTokenBalance,
  getTokenDecimals,
  CREDIT_TOKEN_ADDRESS,
} from "../lib/aevum/creditToken";

import {
  getUserBalance,
  getInternalTokenBalance,
} from "../lib/aevum/userAccount";

import { getTusd8Balance } from "../lib/aevum/tusd";
import {
  TUSD8_ADDRESS,
  TUSD8_DECIMALS,
} from "../lib/aevum/contracts";

export function useWalletBalances(address: string) {
  const [crdtBalance, setCrdtBalance] = useState("0");
  const [accountBalance, setAccountBalance] = useState("0");
  const [tusdBalance, setTusdBalance] = useState("0");

  const [internalCrdtBalance, setInternalCrdtBalance] = useState("0");
  const [internalTusdBalance, setInternalTusdBalance] = useState("0");

  const [loadingBalance, setLoadingBalance] = useState(true);
  const [balanceError, setBalanceError] = useState("");

  const loadBalances = useCallback(async () => {
    if (!address) {
      setCrdtBalance("0");
      setAccountBalance("0");
      setTusdBalance("0");
      setInternalCrdtBalance("0");
      setInternalTusdBalance("0");
      setLoadingBalance(false);
      return;
    }

    try {
      setLoadingBalance(true);
      setBalanceError("");

      const walletAddress = address as Address;

      const [
        crdtWalletRaw,
        crdtDecimals,
        qpayInternalRaw,
        tusdWalletRaw,
        crdtInternalRaw,
        tusdInternalRaw,
      ] = await Promise.all([
        getCreditTokenBalance(walletAddress),
        getTokenDecimals(),
        getUserBalance(walletAddress),
        getTusd8Balance(walletAddress),
        getInternalTokenBalance(walletAddress, CREDIT_TOKEN_ADDRESS),
        getInternalTokenBalance(walletAddress, TUSD8_ADDRESS),
      ]);

      setCrdtBalance(
        Number(formatUnits(crdtWalletRaw, crdtDecimals)).toLocaleString(
          "en-US",
          { maximumFractionDigits: 4 },
        ),
      );

      setAccountBalance(
        Number(formatEther(qpayInternalRaw)).toLocaleString("en-US", {
          maximumFractionDigits: 6,
        }),
      );

      setTusdBalance(
        Number(formatUnits(tusdWalletRaw, TUSD8_DECIMALS)).toLocaleString(
          "en-US",
          { maximumFractionDigits: 2 },
        ),
      );

      setInternalCrdtBalance(
        Number(formatUnits(crdtInternalRaw, crdtDecimals)).toLocaleString(
          "en-US",
          { maximumFractionDigits: 4 },
        ),
      );

      setInternalTusdBalance(
        Number(formatUnits(tusdInternalRaw, TUSD8_DECIMALS)).toLocaleString(
          "en-US",
          { maximumFractionDigits: 2 },
        ),
      );
    } catch (error) {
      console.error("Balance loading failed:", error);

      setBalanceError(
        error instanceof Error
          ? error.message
          : "Unable to load wallet balances.",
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
    tusdBalance,
    internalCrdtBalance,
    internalTusdBalance,
    loadingBalance,
    balanceError,
    loadBalances,
  };
}
