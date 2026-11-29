import { parseAbi, type Address } from "viem";

/**
 * tUSD8 on Aevum testnet: a USDC-style token (FiatTokenV2) with 6 decimals,
 * EIP-2612 permit and EIP-3009 signed transfers.
 *
 * Source: packages/aevum/src/contracts.ts (Aevum Starter Kit, MIT, PQA Labs)
 */
export const TUSD8_ADDRESS: Address = "0x456569838f1d43009A91ebA4263147Afd7233483";
export const TUSD8_DECIMALS = 6;

/** EIP-712 domain of tUSD8. MockUSD8 (local) uses the same name and version. */
export function tusd8Domain(chainId: number, verifyingContract: Address) {
  return { name: "tUSD8", version: "2", chainId, verifyingContract } as const;
}

/** Standard ERC-20 ABI — balances, approvals, transfers. */
export const erc20Abi = parseAbi([
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
]);

/** EIP-3009 ABI — USDC-style signed transfers supported by tUSD8. */
export const eip3009Abi = parseAbi([
  "function authorizationState(address authorizer, bytes32 nonce) view returns (bool)",
  "function transferWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
  "function receiveWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
]);

/** ABI of the QPay payment contract (extends Checkout.sol). */
export const qpayAbi = parseAbi([
  "function token() view returns (address)",
  "function pay(bytes32 transferId, uint256 amount)",
  "function payWithAuthorization(bytes32 transferId, address from, uint256 amount, uint256 validAfter, uint256 validBefore, uint8 v, bytes32 r, bytes32 s)",
  "function authorizationNonce(bytes32 transferId) view returns (bytes32)",
  "function isPaid(bytes32 transferId) view returns (bool)",
  "function paymentOf(bytes32 transferId) view returns ((address payer, address recipient, uint64 paidAt, uint256 amount, string note))",
  "event Paid(bytes32 indexed transferId, address indexed from, address indexed to, uint256 amount, string note)",
  "error AlreadyPaid(bytes32 transferId)",
  "error ZeroAmount()",
  "error ZeroAddress()",
]);
