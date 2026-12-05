import type { Address, EIP1193Provider } from "viem";

export type WalletAsset = "QPAY" | "CRDT" | "TUSD8";
export type Operation = "deposit" | "withdraw" | null;

export interface WalletSuccessProps {
  address: string;
  provider: EIP1193Provider;
  onDisconnect: () => void;
}

export type TransactionType =
  | "received"
  | "sent"
  | "deposit"
  | "withdraw"
  | "tokenDeposit"
  | "tokenWithdraw"
  | "tokenReceived"
  | "tokenSent";

export interface AccountTransaction {
  hash: `0x${string}`;
  type: TransactionType;
  asset: WalletAsset;
  tokenAddress?: Address;
  counterparty: Address;
  amount: bigint;
  decimals: number;
  timestamp: number;
  blockNumber: bigint;
}

export interface WalletBalances {
  crdtBalance: string;
  accountBalance: string;
  tusdBalance: string;
  internalCrdtBalance: string;
  internalTusdBalance: string;
}

export interface TransferState {
  recipientAddress: string;
  transferAmount: string;
  recipientStatus: string;
  transferProcessing: boolean;
  transferStatusMessage: string;
  transferError: string;
  transferSuccessMessage: string;
  transferHash: string;
}
