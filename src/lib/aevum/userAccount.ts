// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// // import { aevumTestnet } from "@aevum-kit/aevum";
// import { aevumTestnet } from "./index";

// export const USER_ACCOUNT_ADDRESS =
//   "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

// export const userAccountAbi = [
//   {
//     type: "function",
//     name: "isRegistered",
//     stateMutability: "view",
//     inputs: [{ name: "user", type: "address" }],
//     outputs: [{ name: "", type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "register",
//     stateMutability: "nonpayable",
//     inputs: [],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "getMyAccount",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [
//       {
//         name: "",
//         type: "tuple",
//         components: [
//           { name: "userAddress", type: "address" },
//           { name: "registered", type: "bool" },
//           { name: "registeredAt", type: "uint256" },
//           { name: "balance", type: "uint256" },
//           { name: "transactions", type: "uint256" },
//         ],
//       },
//     ],
//   },
  
// {
//   type: "function",
//   name: "getAccount",
//   stateMutability: "view",
//   inputs: [{ name: "user", type: "address" }],
//   outputs: [
//     { name: "userAddress", type: "address" },
//     { name: "registered", type: "bool" },
//     { name: "registeredAt", type: "uint256" },
//     { name: "balance", type: "uint256" },
//     { name: "transactions", type: "uint256" },
//   ],
// },

// ] as const;

// const publicClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // CHECK WHETHER A WALLET IS REGISTERED
// export async function isUserRegistered(
//   address: Address
// ): Promise<boolean> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "isRegistered",
//     args: [address],
//   });
// }

// // REGISTER A NEW USER
// export async function registerUser(
//   provider: EIP1193Provider,
//   address: Address
// ) {
//   const walletClient = createWalletClient({
//     account: address,
//     chain: aevumTestnet,
//     transport: custom(provider),
//   });

//   const chainId = await walletClient.getChainId();

//   if (chainId !== 44005) {
//     throw new Error(
//       "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
//     );
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "register",
//     account: address,
//   });

//   const receipt = await publicClient.waitForTransactionReceipt({
//     hash,
//   });

//   if (receipt.status !== "success") {
//     throw new Error("Registration transaction failed.");
//   }

//   // Confirm registration on-chain after the transaction.
//   const registered = await isUserRegistered(address);

//   if (!registered) {
//     throw new Error(
//       "Transaction confirmed, but account registration could not be verified."
//     );
//   }

//   return hash;
// }

// // GET USER ACCOUNT INFORMATION
// export async function getUserAccount(address: Address) {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getAccount",
//     args: [address],
//   });


// }

// export async function getUserBalance(address:Address) {
//     return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getAccount",
//     args: [address]
//     })
//   }



// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   parseEther,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import { aevumTestnet } from "./index";

// export const USER_ACCOUNT_ADDRESS =
//   "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

// export const userAccountAbi = [
//   {
//     type: "function",
//     name: "isRegistered",
//     stateMutability: "view",
//     inputs: [{ name: "user", type: "address" }],
//     outputs: [{ name: "", type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "register",
//     stateMutability: "nonpayable",
//     inputs: [],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "deposit",
//     stateMutability: "payable",
//     inputs: [],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "withdraw",
//     stateMutability: "nonpayable",
//     inputs: [{ name: "amount", type: "uint256" }],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "getAccount",
//     stateMutability: "view",
//     inputs: [{ name: "user", type: "address" }],
//     outputs: [
//       { name: "userAddress", type: "address" },
//       { name: "registered", type: "bool" },
//       { name: "registeredAt", type: "uint256" },
//       { name: "balance", type: "uint256" },
//       { name: "transactions", type: "uint256" },
//     ],
//   },
//   {
//     type: "function",
//     name: "getMyAccount",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [
//       {
//         name: "",
//         type: "tuple",
//         components: [
//           { name: "userAddress", type: "address" },
//           { name: "registered", type: "bool" },
//           { name: "registeredAt", type: "uint256" },
//           { name: "balance", type: "uint256" },
//           { name: "transactions", type: "uint256" },
//         ],
//       },
//     ],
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

//   return walletClient;
// }

// async function waitForSuccess(hash: `0x${string}`) {
//   const receipt = await publicClient.waitForTransactionReceipt({
//     hash,
//   });

//   if (receipt.status !== "success") {
//     throw new Error("Transaction failed on-chain.");
//   }

//   return receipt;
// }

// // CHECK REGISTRATION

// export async function isUserRegistered(
//   address: Address
// ): Promise<boolean> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "isRegistered",
//     args: [address],
//   });
// }

// // REGISTER USER

// export async function registerUser(
//   provider: EIP1193Provider,
//   address: Address
// ) {
//   const walletClient = await verifyNetwork(provider, address);

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "register",
//     account: address,
//   });

//   await waitForSuccess(hash);

//   const registered = await isUserRegistered(address);

//   if (!registered) {
//     throw new Error("Registration could not be verified.");
//   }

//   return hash;
// }

// // GET COMPLETE USER ACCOUNT

// export async function getUserAccount(address: Address) {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getAccount",
//     args: [address],
//   });
// }

// // GET USER ACCOUNT BALANCE

// // export async function getUserBalance(address: Address) {
// //   const account = await getUserAccount(address);

// //   return account[3];
// // }

// // export async function getUserBalance(address: Address) {
// //   return publicClient.readContract({
// //     address: USER_ACCOUNT_ADDRESS,
// //     abi: userAccountAbi,
// //     functionName: "getAccount",
// //     args: [address],
// //   });
// // }

// export async function getUserBalance(
//   address: Address
// ): Promise<bigint> {
//   const account = await getUserAccount(address);

//   return account[3];
// }

// // DEPOSIT TQDAY INTO USER ACCOUNT

// export async function depositToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   const walletClient = await verifyNetwork(provider, address);

//   if (!amount || Number(amount) <= 0) {
//     throw new Error("Enter a valid deposit amount.");
//   }

//   const value = parseEther(amount);

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "deposit",
//     account: address,
//     value,
//   });

//   await waitForSuccess(hash);

//   return hash;
// }

// // WITHDRAW TQDAY TO CONNECTED WALLET

// // export async function withdrawFromUserAccount(
// //   provider: EIP1193Provider,
// //   address: Address,
// //   amount: string
// // ) {
// //   const walletClient = await verifyNetwork(provider, address);

// //   if (!amount || Number(amount) <= 0) {
// //     throw new Error("Enter a valid withdrawal amount.");
// //   }

// //   const value = parseEther(amount);

// //   const balance = await getUserBalance(address);

// //   if (value > balance) {
// //     throw new Error("Insufficient UserAccount TQDAY balance.");
// //   }

// //   const hash = await walletClient.writeContract({
// //     address: USER_ACCOUNT_ADDRESS,
// //     abi: userAccountAbi,
// //     functionName: "withdraw",
// //     args: [value],
// //     account: address,
// //   });

// //   await waitForSuccess(hash);

// //   return hash;
// // }


// export async function withdrawFromUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   const walletClient = await verifyNetwork(provider, address);

//   if (!amount || Number(amount) <= 0) {
//     throw new Error("Enter a valid withdrawal amount.");
//   }

//   const value = parseEther(amount);

//   // Get complete account data
//   // const userAccount = await getUserBalance(address);

//   // Extract native balance (index 3)
//   const balance = await getUserBalance(address);

//   if (value > balance) {
//     throw new Error("Insufficient UserAccount TQDAY balance.");
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "withdraw",
//     args: [value],
//     account: address,
//   });

//   await waitForSuccess(hash);

//   return hash;
// }



import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseEther,
  type Address,
  type EIP1193Provider,
} from "viem";

import { aevumTestnet } from "./index";

export const USER_ACCOUNT_ADDRESS =
  "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

export const userAccountAbi = [
  {
    type: "function",
    name: "isRegistered",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    type: "function",
    name: "register",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "deposit",
    stateMutability: "payable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "withdraw",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "getAccount",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      { name: "userAddress", type: "address" },
      { name: "registered", type: "bool" },
      { name: "registeredAt", type: "uint256" },
      { name: "balance", type: "uint256" },
      { name: "transactions", type: "uint256" },
    ],
  },
  {
    type: "function",
    name: "getMyAccount",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "tuple",
        components: [
          { name: "userAddress", type: "address" },
          { name: "registered", type: "bool" },
          { name: "registeredAt", type: "uint256" },
          { name: "balance", type: "uint256" },
          { name: "transactions", type: "uint256" },
        ],
      },
    ],
  },
] as const;

// PUBLIC RPC CLIENT

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// CREATE CONNECTED WALLET

function createConnectedWallet(
  provider: EIP1193Provider,
  address: Address
) {
  return createWalletClient({
    account: address,
    chain: aevumTestnet,
    transport: custom(provider),
  });
}

// VERIFY NETWORK AND CONNECTED ACCOUNT

async function verifyNetwork(
  provider: EIP1193Provider,
  address: Address
) {
  const walletClient = createConnectedWallet(provider, address);

  const chainId = await walletClient.getChainId();

  if (chainId !== 44005) {
    throw new Error(
      "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
    );
  }

  const accounts = await walletClient.getAddresses();

  const isConnected = accounts.some(
    (account) =>
      account.toLowerCase() === address.toLowerCase()
  );

  if (!isConnected) {
    throw new Error(
      "Your connected wallet has changed. Please reconnect Qpay."
    );
  }

  return walletClient;
}

// VALIDATE AND CONVERT AMOUNT

function parseTransactionAmount(amount: string): bigint {
  const normalized = amount.trim();

  if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
    throw new Error(
      "Enter a valid amount with up to 18 decimal places."
    );
  }

  const value = parseEther(normalized);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  return value;
}

// WAIT FOR TRANSACTION CONFIRMATION

export async function waitForUserAccountTransaction(
  hash: `0x${string}`
) {
  const receipt = await publicClient.waitForTransactionReceipt({
    hash,
    timeout: 120_000,
  });

  if (receipt.status !== "success") {
    throw new Error("Transaction reverted on the blockchain.");
  }

  return receipt;
}

// CHECK REGISTRATION

export async function isUserRegistered(
  address: Address
): Promise<boolean> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "isRegistered",
    args: [address],
  });
}

// REGISTER USER

export async function registerUser(
  provider: EIP1193Provider,
  address: Address
) {
  const walletClient = await verifyNetwork(provider, address);

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "register",
    account: address,
  });

  await waitForUserAccountTransaction(hash);

  const registered = await isUserRegistered(address);

  if (!registered) {
    throw new Error("Registration could not be verified.");
  }

  return hash;
}

// GET COMPLETE USER ACCOUNT

export async function getUserAccount(address: Address) {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getAccount",
    args: [address],
  });
}

// GET USER ACCOUNT BALANCE

export async function getUserBalance(
  address: Address
): Promise<bigint> {
  const account = await getUserAccount(address);

  return account[3];
}

// DEPOSIT TQDAY

export async function depositToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const value = parseTransactionAmount(amount);

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "deposit",
    account: address,
    value,
  });

  // Return immediately after transaction submission.
  // Confirmation is handled separately by WalletSuccess.

  return hash;
}

// WITHDRAW TQDAY

export async function withdrawFromUserAccount(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const value = parseTransactionAmount(amount);

  const balance = await getUserBalance(address);

  if (value > balance) {
    throw new Error(
      "Insufficient UserAccount TQDAY balance."
    );
  }

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "withdraw",
    args: [value],
    account: address,
  });

  return hash;
}
