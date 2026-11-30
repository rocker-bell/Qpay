
import type {
  Address,
  EIP1193Provider,
} from "viem";

import { AEVUM_TESTNET_CHAIN_ID } from "../constants/walletConstants";

export const validateConnectedWallet = async (
  provider: EIP1193Provider,
  walletAddress: Address
): Promise<void> => {
  const accounts = (await provider.request({
    method: "eth_accounts",
  })) as string[];

  const isConnected = accounts?.some(
    (account) =>
      account.toLowerCase() === walletAddress.toLowerCase()
  );

  if (!isConnected) {
    throw new Error(
      "Your connected wallet has changed or disconnected. Please reconnect."
    );
  }

  const chainId = await provider.request({
    method: "eth_chainId",
  });

  if (Number(chainId) !== AEVUM_TESTNET_CHAIN_ID) {
    throw new Error(
      "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
    );
  }
};
