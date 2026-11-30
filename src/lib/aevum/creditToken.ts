
import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  formatUnits,
  parseUnits,
  type Address,
  type Hash,
  type EIP1193Provider,
} from "viem";

import { aevumTestnet } from "./chain";

// ==========================================
// CONFIGURATION
// ==========================================

export const USER_ACCOUNT_ADDRESS =
  "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

// ==========================================
// USER ACCOUNT ABI
// ==========================================

const userAccountAbi = [
  {
    type: "function",
    name: "creditToken",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
] as const;

// ==========================================
// CREDIT TOKEN ABI
// ==========================================

export const creditTokenAbi = [
  {
    type: "function",
    name: "allowance",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "approve",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "balanceOf",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "decimals",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint8" }],
  },
  {
    type: "function",
    name: "mint",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "name",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    type: "function",
    name: "owner",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "renounceOwnership",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "symbol",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    type: "function",
    name: "totalSupply",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "transfer",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "transferFrom",
    stateMutability: "nonpayable",
    inputs: [
      { name: "sender", type: "address" },
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "transferOwnership",
    stateMutability: "nonpayable",
    inputs: [{ name: "newOwner", type: "address" }],
    outputs: [],
  },
] as const;

// ==========================================
// CLIENTS
// ==========================================

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// ==========================================
// TOKEN ADDRESS
// ==========================================

let cachedTokenAddress: Address | undefined;

export async function getCreditTokenAddress(): Promise<Address> {
  if (cachedTokenAddress) return cachedTokenAddress;

  const address = await publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "creditToken",
  });

  cachedTokenAddress = address;
  return address;
}

// ==========================================
// TOKEN INFORMATION
// ==========================================

export async function getTokenName(): Promise<string> {
  const address = await getCreditTokenAddress();

  return publicClient.readContract({
    address,
    abi: creditTokenAbi,
    functionName: "name",
  });
}

export async function getTokenSymbol(): Promise<string> {
  const address = await getCreditTokenAddress();

  return publicClient.readContract({
    address,
    abi: creditTokenAbi,
    functionName: "symbol",
  });
}

export async function getTokenDecimals(): Promise<number> {
  const address = await getCreditTokenAddress();

  return Number(
    await publicClient.readContract({
      address,
      abi: creditTokenAbi,
      functionName: "decimals",
    })
  );
}

export async function getTotalSupply(): Promise<bigint> {
  const address = await getCreditTokenAddress();

  return publicClient.readContract({
    address,
    abi: creditTokenAbi,
    functionName: "totalSupply",
  });
}

export async function getTokenOwner(): Promise<Address> {
  const address = await getCreditTokenAddress();

  return publicClient.readContract({
    address,
    abi: creditTokenAbi,
    functionName: "owner",
  });
}

// ==========================================
// USER BALANCE
// ==========================================

// export async function getUserBalance(
//   userAddress: Address
// ): Promise<bigint> {
//   const tokenAddress = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address: tokenAddress,
//     abi: creditTokenAbi,
//     functionName: "balanceOf",
//     args: [userAddress],
//   });
// }

export async function getCreditTokenBalance(
  userAddress: Address
): Promise<bigint> {
  const tokenAddress = await getCreditTokenAddress();

  return publicClient.readContract({
    address: tokenAddress,
    abi: creditTokenAbi,
    functionName: "balanceOf",
    args: [userAddress],
  });
}

// Human-readable balance
export async function getFormattedUserBalance(
  userAddress: Address
): Promise<string> {
  const [balance, decimals] = await Promise.all([
    getCreditTokenBalance(userAddress),
    getTokenDecimals(),
  ]);

  return formatUnits(balance, decimals);
}

// ==========================================
// ALLOWANCE
// ==========================================

export async function getAllowance(
  userAddress: Address,
  spender: Address
): Promise<bigint> {
  const address = await getCreditTokenAddress();

  return publicClient.readContract({
    address,
    abi: creditTokenAbi,
    functionName: "allowance",
    args: [userAddress, spender],
  });
}

// ==========================================
// WALLET WRITE CLIENT
// ==========================================

async function getWalletClient(
  provider: EIP1193Provider,
  account: Address
) {
  const client = createWalletClient({
    account,
    chain: aevumTestnet,
    transport: custom(provider),
  });

  const chainId = await client.getChainId();

  if (chainId !== 44005) {
    throw new Error("Please switch to Aevum Testnet.");
  }

  return client;
}

async function submitTransaction(
  hash: Hash
): Promise<Hash> {
  const receipt = await publicClient.waitForTransactionReceipt({
    hash,
  });

  if (receipt.status !== "success") {
    throw new Error(`CreditToken transaction reverted: ${hash}`);
  }

  return hash;
}

// ==========================================
// WRITE FUNCTIONS
// ==========================================

export async function approveTokens(
  provider: EIP1193Provider,
  account: Address,
  spender: Address,
  amount: bigint
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "approve",
    args: [spender, amount],
  });

  return submitTransaction(hash);
}

export async function transferTokens(
  provider: EIP1193Provider,
  account: Address,
  recipient: Address,
  amount: bigint
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transfer",
    args: [recipient, amount],
  });

  return submitTransaction(hash);
}

export async function transferTokensFrom(
  provider: EIP1193Provider,
  account: Address,
  sender: Address,
  recipient: Address,
  amount: bigint
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transferFrom",
    args: [sender, recipient, amount],
  });

  return submitTransaction(hash);
}

export async function mintTokens(
  provider: EIP1193Provider,
  account: Address,
  recipient: Address,
  amount: bigint
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "mint",
    args: [recipient, amount],
  });

  return submitTransaction(hash);
}

export async function transferTokenOwnership(
  provider: EIP1193Provider,
  account: Address,
  newOwner: Address
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transferOwnership",
    args: [newOwner],
  });

  return submitTransaction(hash);
}

export async function renounceTokenOwnership(
  provider: EIP1193Provider,
  account: Address
): Promise<Hash> {
  const [client, address] = await Promise.all([
    getWalletClient(provider, account),
    getCreditTokenAddress(),
  ]);

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "renounceOwnership",
  });

  return submitTransaction(hash);
}

// ==========================================
// AMOUNT HELPERS
// ==========================================

export async function parseTokenAmount(
  amount: string
): Promise<bigint> {
  const decimals = await getTokenDecimals();
  return parseUnits(amount, decimals);
}

export async function formatTokenAmount(
  amount: bigint
): Promise<string> {
  const decimals = await getTokenDecimals();
  return formatUnits(amount, decimals);
}
