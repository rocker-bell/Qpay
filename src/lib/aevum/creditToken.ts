
// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   formatUnits,
//   parseUnits,
//   type Address,
//   type Hash,
//   type EIP1193Provider,
// } from "viem";

// import { aevumTestnet } from "./chain";

// // ==========================================
// // CONFIGURATION
// // ==========================================

// export const USER_ACCOUNT_ADDRESS =
//   "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

// // ==========================================
// // USER ACCOUNT ABI
// // ==========================================

// const userAccountAbi = [
//   {
//     type: "function",
//     name: "creditToken",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "address" }],
//   },
// ] as const;

// // ==========================================
// // CREDIT TOKEN ABI
// // ==========================================

// export const creditTokenAbi = [
//   {
//     type: "function",
//     name: "allowance",
//     stateMutability: "view",
//     inputs: [
//       { name: "owner", type: "address" },
//       { name: "spender", type: "address" },
//     ],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "approve",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "spender", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "balanceOf",
//     stateMutability: "view",
//     inputs: [{ name: "account", type: "address" }],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "decimals",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint8" }],
//   },
//   {
//     type: "function",
//     name: "mint",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "name",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "string" }],
//   },
//   {
//     type: "function",
//     name: "owner",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "address" }],
//   },
//   {
//     type: "function",
//     name: "renounceOwnership",
//     stateMutability: "nonpayable",
//     inputs: [],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "symbol",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "string" }],
//   },
//   {
//     type: "function",
//     name: "totalSupply",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "transfer",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "transferFrom",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "sender", type: "address" },
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "transferOwnership",
//     stateMutability: "nonpayable",
//     inputs: [{ name: "newOwner", type: "address" }],
//     outputs: [],
//   },
// ] as const;

// // ==========================================
// // CLIENTS
// // ==========================================

// const publicClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // ==========================================
// // TOKEN ADDRESS
// // ==========================================

// let cachedTokenAddress: Address | undefined;

// export async function getCreditTokenAddress(): Promise<Address> {
//   if (cachedTokenAddress) return cachedTokenAddress;

//   const address = await publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "creditToken",
//   });

//   cachedTokenAddress = address;
//   return address;
// }

// // ==========================================
// // TOKEN INFORMATION
// // ==========================================

// export async function getTokenName(): Promise<string> {
//   const address = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "name",
//   });
// }

// export async function getTokenSymbol(): Promise<string> {
//   const address = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "symbol",
//   });
// }

// export async function getTokenDecimals(): Promise<number> {
//   const address = await getCreditTokenAddress();

//   return Number(
//     await publicClient.readContract({
//       address,
//       abi: creditTokenAbi,
//       functionName: "decimals",
//     })
//   );
// }

// export async function getTotalSupply(): Promise<bigint> {
//   const address = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "totalSupply",
//   });
// }

// export async function getTokenOwner(): Promise<Address> {
//   const address = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "owner",
//   });
// }



// export async function getCreditTokenBalance(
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

// // Human-readable balance
// export async function getFormattedUserBalance(
//   userAddress: Address
// ): Promise<string> {
//   const [balance, decimals] = await Promise.all([
//     getCreditTokenBalance(userAddress),
//     getTokenDecimals(),
//   ]);

//   return formatUnits(balance, decimals);
// }

// // ==========================================
// // ALLOWANCE
// // ==========================================

// export async function getAllowance(
//   userAddress: Address,
//   spender: Address
// ): Promise<bigint> {
//   const address = await getCreditTokenAddress();

//   return publicClient.readContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "allowance",
//     args: [userAddress, spender],
//   });
// }

// // ==========================================
// // WALLET WRITE CLIENT
// // ==========================================

// async function getWalletClient(
//   provider: EIP1193Provider,
//   account: Address
// ) {
//   const client = createWalletClient({
//     account,
//     chain: aevumTestnet,
//     transport: custom(provider),
//   });

//   const chainId = await client.getChainId();

//   if (chainId !== 44005) {
//     throw new Error("Please switch to Aevum Testnet.");
//   }

//   return client;
// }

// async function submitTransaction(
//   hash: Hash
// ): Promise<Hash> {
//   const receipt = await publicClient.waitForTransactionReceipt({
//     hash,
//   });

//   if (receipt.status !== "success") {
//     throw new Error(`CreditToken transaction reverted: ${hash}`);
//   }

//   return hash;
// }

// // ==========================================
// // WRITE FUNCTIONS
// // ==========================================

// export async function approveTokens(
//   provider: EIP1193Provider,
//   account: Address,
//   spender: Address,
//   amount: bigint
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "approve",
//     args: [spender, amount],
//   });

//   return submitTransaction(hash);
// }

// export async function transferTokens(
//   provider: EIP1193Provider,
//   account: Address,
//   recipient: Address,
//   amount: bigint
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "transfer",
//     args: [recipient, amount],
//   });

//   return submitTransaction(hash);
// }

// export async function transferTokensFrom(
//   provider: EIP1193Provider,
//   account: Address,
//   sender: Address,
//   recipient: Address,
//   amount: bigint
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "transferFrom",
//     args: [sender, recipient, amount],
//   });

//   return submitTransaction(hash);
// }

// export async function mintTokens(
//   provider: EIP1193Provider,
//   account: Address,
//   recipient: Address,
//   amount: bigint
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "mint",
//     args: [recipient, amount],
//   });

//   return submitTransaction(hash);
// }

// export async function transferTokenOwnership(
//   provider: EIP1193Provider,
//   account: Address,
//   newOwner: Address
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "transferOwnership",
//     args: [newOwner],
//   });

//   return submitTransaction(hash);
// }

// export async function renounceTokenOwnership(
//   provider: EIP1193Provider,
//   account: Address
// ): Promise<Hash> {
//   const [client, address] = await Promise.all([
//     getWalletClient(provider, account),
//     getCreditTokenAddress(),
//   ]);

//   const hash = await client.writeContract({
//     address,
//     abi: creditTokenAbi,
//     functionName: "renounceOwnership",
//   });

//   return submitTransaction(hash);
// }

// // ==========================================
// // AMOUNT HELPERS
// // ==========================================

// export async function parseTokenAmount(
//   amount: string
// ): Promise<bigint> {
//   const decimals = await getTokenDecimals();
//   return parseUnits(amount, decimals);
// }

// export async function formatTokenAmount(
//   amount: bigint
// ): Promise<string> {
//   const decimals = await getTokenDecimals();
//   return formatUnits(amount, decimals);
// }




// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   parseUnits,
//   formatUnits,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import { aevumTestnet } from "./index";

// export const CREDIT_TOKEN_ADDRESS =
//   "0x554372003Bea9E438A1f5b5DEcA61C18C9163aa1" as Address;

// export const creditTokenAbi = [
//   {
//     type: "function",
//     name: "name",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "string" }],
//   },
//   {
//     type: "function",
//     name: "symbol",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "string" }],
//   },
//   {
//     type: "function",
//     name: "decimals",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint8" }],
//   },
//   {
//     type: "function",
//     name: "totalSupply",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "balanceOf",
//     stateMutability: "view",
//     inputs: [{ name: "account", type: "address" }],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "transfer",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "to", type: "address" },
//       { name: "value", type: "uint256" },
//     ],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "approve",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "spender", type: "address" },
//       { name: "value", type: "uint256" },
//     ],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "allowance",
//     stateMutability: "view",
//     inputs: [
//       { name: "owner", type: "address" },
//       { name: "spender", type: "address" },
//     ],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "mint",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
// ] as const;

// const publicClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// function createConnectedWallet(
//   provider: EIP1193Provider,
//   address: Address
// ) {
//   return createWalletClient({
//     account: address,
//     chain: aevumTestnet,
//     transport: custom(provider),
//   });
// }

// async function verifyNetwork(
//   provider: EIP1193Provider,
//   address: Address
// ) {
//   const walletClient = createConnectedWallet(provider, address);

//   const chainId = await walletClient.getChainId();

//   if (chainId !== 44005) {
//     throw new Error(
//       "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
//     );
//   }

//   const accounts = await walletClient.getAddresses();

//   if (
//     !accounts.some(
//       (account) =>
//         account.toLowerCase() === address.toLowerCase()
//     )
//   ) {
//     throw new Error("Your connected wallet has changed.");
//   }

//   return walletClient;
// }

// export async function getCreditTokenDecimals(): Promise<number> {
//   return Number(
//     await publicClient.readContract({
//       address: CREDIT_TOKEN_ADDRESS,
//       abi: creditTokenAbi,
//       functionName: "decimals",
//     })
//   );
// }

// export async function getCreditTokenBalance(
//   address: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: CREDIT_TOKEN_ADDRESS,
//     abi: creditTokenAbi,
//     functionName: "balanceOf",
//     args: [address],
//   });
// }

// export async function getFormattedCreditTokenBalance(
//   address: Address
// ): Promise<string> {
//   const [balance, decimals] = await Promise.all([
//     getCreditTokenBalance(address),
//     getCreditTokenDecimals(),
//   ]);

//   return formatUnits(balance, decimals);
// }

// export async function transferCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const decimals = await getCreditTokenDecimals();

//   const value = parseUnits(amount, decimals);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return walletClient.writeContract({
//     address: CREDIT_TOKEN_ADDRESS,
//     abi: creditTokenAbi,
//     functionName: "transfer",
//     args: [recipient, value],
//     account: address,
//   });
// }

// export async function approveCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   spender: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const decimals = await getCreditTokenDecimals();

//   const value = parseUnits(amount, decimals);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return walletClient.writeContract({
//     address: CREDIT_TOKEN_ADDRESS,
//     abi: creditTokenAbi,
//     functionName: "approve",
//     args: [spender, value],
//     account: address,
//   });
// }

// export async function getCreditTokenAllowance(
//   owner: Address,
//   spender: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: CREDIT_TOKEN_ADDRESS,
//     abi: creditTokenAbi,
//     functionName: "allowance",
//     args: [owner, spender],
//   });
// }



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
  "0xB006D1FAad43d6e3E1c6715969b13d98A1b79Fc2" as Address;

export const CREDIT_TOKEN_ADDRESS =
  "0x090219B24fcea5A67Ee9380c6F52Cb845cc70090" as Address;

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

  if (
    address.toLowerCase() !==
    CREDIT_TOKEN_ADDRESS.toLowerCase()
  ) {
    throw new Error(
      `Unexpected CreditToken address returned by UserAccount: ${address}`
    );
  }

  const code = await publicClient.getCode({ address });

  if (!code || code === "0x") {
    throw new Error("CreditToken contract is not deployed at this address.");
  }

  cachedTokenAddress = address;
  return address;
}

// Alias for existing or newer code.
export const getTokenAddress = getCreditTokenAddress;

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
// TOKEN BALANCES
// ==========================================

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

// Alias for convenience.
export const getTokenBalance = getCreditTokenBalance;

// Human-readable balance.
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

  const accounts = await client.getAddresses();

  if (
    !accounts.some(
      (connected) =>
        connected.toLowerCase() === account.toLowerCase()
    )
  ) {
    throw new Error(
      "The selected wallet account does not match the connected account."
    );
  }

  return client;
}

// ==========================================
// TRANSACTION HANDLING
// ==========================================

async function submitTransaction(
  hash: Hash
): Promise<Hash> {
  const receipt = await publicClient.waitForTransactionReceipt({
    hash,
    timeout: 120_000,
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

  if (amount < 0n) {
    throw new Error("Invalid approval amount.");
  }

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "approve",
    args: [spender, amount],
    account,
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

  if (recipient === "0x0000000000000000000000000000000000000000") {
    throw new Error("Invalid recipient address.");
  }

  if (amount <= 0n) {
    throw new Error("Transfer amount must be greater than zero.");
  }

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transfer",
    args: [recipient, amount],
    account,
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

  if (amount <= 0n) {
    throw new Error("Transfer amount must be greater than zero.");
  }

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transferFrom",
    args: [sender, recipient, amount],
    account,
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

  if (amount <= 0n) {
    throw new Error("Mint amount must be greater than zero.");
  }

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "mint",
    args: [recipient, amount],
    account,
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

  if (newOwner === "0x0000000000000000000000000000000000000000") {
    throw new Error("Invalid new owner address.");
  }

  const hash = await client.writeContract({
    address,
    abi: creditTokenAbi,
    functionName: "transferOwnership",
    args: [newOwner],
    account,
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
    account,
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

  if (!/^\d+(\.\d+)?$/.test(amount.trim())) {
    throw new Error("Invalid token amount.");
  }

  return parseUnits(amount.trim(), decimals);
}

export async function formatTokenAmount(
  amount: bigint
): Promise<string> {
  const decimals = await getTokenDecimals();

  return formatUnits(amount, decimals);
}
