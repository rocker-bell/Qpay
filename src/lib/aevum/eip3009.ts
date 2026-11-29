import type { Address, Hex } from "viem";
import { tusd8Domain } from "./contracts";

/**
 * EIP-712 types for the message a buyer signs to pay via receiveWithAuthorization.
 *
 * Source: packages/aevum/src/eip3009.ts (Aevum Starter Kit, MIT, PQA Labs)
 */
export const receiveWithAuthorizationTypes = {
  ReceiveWithAuthorization: [
    { name: "from", type: "address" },
    { name: "to", type: "address" },
    { name: "value", type: "uint256" },
    { name: "validAfter", type: "uint256" },
    { name: "validBefore", type: "uint256" },
    { name: "nonce", type: "bytes32" },
  ],
} as const;

export interface PaymentAuthorization {
  from: Address;
  /** Must be the QPay contract address. */
  to: Address;
  value: bigint;
  validAfter: bigint;
  validBefore: bigint;
  /** Must be `QPay.authorizationNonce(transferId)`. */
  nonce: Hex;
}

/**
 * Builds typed data for `signTypedData` (viem / wagmi).
 * Pass the result straight to wallet.signTypedData().
 *
 * @example
 * const sig = await walletClient.signTypedData({
 *   account,
 *   ...paymentTypedData(chainId, TUSD8_ADDRESS, { from, to: qpayAddress, value: amount, validAfter, validBefore, nonce })
 * })
 */
export function paymentTypedData(
  chainId: number,
  token: Address,
  message: PaymentAuthorization
) {
  return {
    domain: tusd8Domain(chainId, token),
    types: receiveWithAuthorizationTypes,
    primaryType: "ReceiveWithAuthorization" as const,
    message,
  };
}

/**
 * Returns a signature validity window.
 * validAfter = 0 (avoids clock-drift rejections).
 * validBefore = now + seconds.
 *
 * @param seconds - How long the signature is valid. Default: 600s (10 min).
 */
export function authorizationWindow(seconds = 600, nowMs = Date.now()) {
  const now = BigInt(Math.floor(nowMs / 1000));
  return { validAfter: 0n, validBefore: now + BigInt(seconds) };
}
