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
  
// {
//   type: "function",
//   name: "transfer",
//   stateMutability: "nonpayable",
//   inputs: [
//     { name: "recipient", type: "address" },
//     { name: "amount", type: "uint256" },
//   ],
//   outputs: [],
// },

// ] as const;

// // PUBLIC RPC CLIENT

// const publicClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // CREATE CONNECTED WALLET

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

// // VERIFY NETWORK AND CONNECTED ACCOUNT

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

//   const isConnected = accounts.some(
//     (account) =>
//       account.toLowerCase() === address.toLowerCase()
//   );

//   if (!isConnected) {
//     throw new Error(
//       "Your connected wallet has changed. Please reconnect Qpay."
//     );
//   }

//   return walletClient;
// }

// // VALIDATE AND CONVERT AMOUNT

// function parseTransactionAmount(amount: string): bigint {
//   const normalized = amount.trim();

//   if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
//     throw new Error(
//       "Enter a valid amount with up to 18 decimal places."
//     );
//   }

//   const value = parseEther(normalized);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return value;
// }

// // WAIT FOR TRANSACTION CONFIRMATION

// export async function waitForUserAccountTransaction(
//   hash: `0x${string}`
// ) {
//   const receipt = await publicClient.waitForTransactionReceipt({
//     hash,
//     timeout: 120_000,
//   });

//   if (receipt.status !== "success") {
//     throw new Error("Transaction reverted on the blockchain.");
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

//   await waitForUserAccountTransaction(hash);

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


// // // Native TQDAY balance
// // const account = await userAccount.getAccount(userAddress);
// // const tqdayBalance = account.balance;

// // // USDT8 internal balance
// // const usdt8Balance = await userAccount.getTokenBalance(
// //     userAddress,
// //     USDT8_ADDRESS
// // );

// // // CREDITTOKEN internal balance
// // const creditBalance = await userAccount.getTokenBalance(
// //     userAddress,
// //     CREDIT_TOKEN_ADDRESS
// // );

// // // CREDITTOKEN wallet balance
// // const walletCreditBalance = await userAccount.getCreditTokenBalance();

// export async function getUserBalance(
//   address: Address
// ): Promise<bigint> {
//   const account = await getUserAccount(address);

//   return account[3];
// }

// // DEPOSIT TQDAY

// export async function depositToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const value = parseTransactionAmount(amount);

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "deposit",
//     account: address,
//     value,
//   });

//   // Return immediately after transaction submission.
//   // Confirmation is handled separately by WalletSuccess.

//   return hash;
// }

// // WITHDRAW TQDAY

// export async function withdrawFromUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const value = parseTransactionAmount(amount);

//   const balance = await getUserBalance(address);

//   if (value > balance) {
//     throw new Error(
//       "Insufficient UserAccount TQDAY balance."
//     );
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "withdraw",
//     args: [value],
//     account: address,
//   });

//   return hash;
// }

// export async function transferToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   // Verify network and connected wallet.
//   const walletClient = await verifyNetwork(provider, address);

//   // Validate sender registration.
//   const senderRegistered = await isUserRegistered(address);

//   if (!senderRegistered) {
//     throw new Error(
//       "Your wallet is not registered with Qpay."
//     );
//   }

//   // Validate recipient registration.
//   const recipientRegistered = await isUserRegistered(recipient);

//   if (!recipientRegistered) {
//     throw new Error(
//       "This recipient is not registered with Qpay. They must create a Qpay account before receiving TQDAY."
//     );
//   }

//   // Validate transfer amount.
//   const value = parseTransactionAmount(amount);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   // Retrieve the latest blockchain balance.
//   const balance = await getUserBalance(address);

//   if (balance < value) {
//     throw new Error(
//       "Insufficient TQDAY balance in your Qpay account."
//     );
//   }

//   // Submit transfer.
//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transfer",
//     args: [recipient, value],
//     account: address,
//   });

//   // Wait for successful blockchain confirmation.
//   const receipt = await waitForUserAccountTransaction(hash);

//   if (receipt.status !== "success") {
//     throw new Error(
//       "TQDAY transfer failed on the blockchain."
//     );
//   }

//   return hash;
// }



import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseEther,
  parseUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import { aevumTestnet } from "./index";

// ======================================================
// CONTRACT ADDRESSES
// ======================================================

export const USER_ACCOUNT_ADDRESS =
  "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

export const USDT8_ADDRESS =
  "0x456569838f1d43009A91ebA4263147Afd7233483" as Address;

export const CREDIT_TOKEN_ADDRESS =
  "0xa052d0744F093ff0175177C9370f806308d825c9" as Address;

// ======================================================
// USER ACCOUNT ABI
// ======================================================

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
  {
    type: "function",
    name: "transfer",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },

  // ERC20 INTERNAL BALANCES

  {
    type: "function",
    name: "getTokenBalance",
    stateMutability: "view",
    inputs: [
      { name: "user", type: "address" },
      { name: "token", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "depositToken",
    stateMutability: "nonpayable",
    inputs: [
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "withdrawToken",
    stateMutability: "nonpayable",
    inputs: [
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "transferToken",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },

  // CREDIT TOKEN WALLET BALANCE

  {
    type: "function",
    name: "getCreditTokenBalance",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
  },
] as const;

// ======================================================
// ERC20 ABI
// ======================================================

export const erc20Abi = [
  {
    type: "function",
    name: "approve",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    type: "function",
    name: "allowance",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "decimals",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint8" }],
  },
] as const;

// ======================================================
// PUBLIC RPC CLIENT
// ======================================================

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// ======================================================
// CREATE CONNECTED WALLET
// ======================================================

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

// ======================================================
// VERIFY NETWORK AND CONNECTED ACCOUNT
// ======================================================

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

// ======================================================
// AMOUNT VALIDATION
// ======================================================

// Native TQDAY uses 18 decimals.
function parseTransactionAmount(amount: string): bigint {
  const normalized = amount.trim();

  if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
    throw new Error(
      "Enter a valid TQDAY amount with up to 18 decimal places."
    );
  }

  const value = parseEther(normalized);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  return value;
}

// Parse ERC20 amounts using the actual token decimals.
async function parseTokenAmount(
  token: Address,
  amount: string
): Promise<bigint> {
  const normalized = amount.trim();

  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    throw new Error("Enter a valid token amount.");
  }

  const decimals = await publicClient.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "decimals",
  });

  const decimalPart = normalized.split(".")[1] ?? "";

  if (decimalPart.length > decimals) {
    throw new Error(
      `This token supports a maximum of ${decimals} decimal places.`
    );
  }

  const value = parseUnits(normalized, decimals);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  return value;
}

// ======================================================
// WAIT FOR TRANSACTION CONFIRMATION
// ======================================================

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

// ======================================================
// CHECK REGISTRATION
// ======================================================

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

// ======================================================
// REGISTER USER
// ======================================================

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

// ======================================================
// GET COMPLETE USER ACCOUNT
// ======================================================

export async function getUserAccount(address: Address) {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getAccount",
    args: [address],
  });
}

// ======================================================
// GET NATIVE TQDAY BALANCE
// ======================================================

export async function getUserBalance(
  address: Address
): Promise<bigint> {
  const account = await getUserAccount(address);

  return account[3];
}

// ======================================================
// GET ERC20 INTERNAL BALANCE
// ======================================================

export async function getUserTokenBalance(
  address: Address,
  token: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getTokenBalance",
    args: [address, token],
  });
}

// ======================================================
// GET USDT8 INTERNAL BALANCE
// ======================================================

export async function getUSDT8Balance(
  address: Address
): Promise<bigint> {
  return getUserTokenBalance(address, USDT8_ADDRESS);
}

// ======================================================
// GET CREDITTOKEN INTERNAL BALANCE
// ======================================================

export async function getCreditTokenInternalBalance(
  address: Address
): Promise<bigint> {
  return getUserTokenBalance(address, CREDIT_TOKEN_ADDRESS);
}

// ======================================================
// GET CREDITTOKEN WALLET BALANCE
// ======================================================

export async function getCreditTokenWalletBalance(
  address: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getCreditTokenBalance",
    account: address,
  });
}

// ======================================================
// DEPOSIT NATIVE TQDAY
// ======================================================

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

  return hash;
}

// ======================================================
// WITHDRAW NATIVE TQDAY
// ======================================================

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

// ======================================================
// TRANSFER NATIVE TQDAY
// ======================================================

export async function transferToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const senderRegistered = await isUserRegistered(address);

  if (!senderRegistered) {
    throw new Error(
      "Your wallet is not registered with Qpay."
    );
  }

  const recipientRegistered = await isUserRegistered(recipient);

  if (!recipientRegistered) {
    throw new Error(
      "This recipient is not registered with Qpay."
    );
  }

  const value = parseTransactionAmount(amount);

  const balance = await getUserBalance(address);

  if (balance < value) {
    throw new Error(
      "Insufficient TQDAY balance in your Qpay account."
    );
  }

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "transfer",
    args: [recipient, value],
    account: address,
  });

  await waitForUserAccountTransaction(hash);

  return hash;
}

// ======================================================
// APPROVE ERC20 TOKEN FOR USERACCOUNT
// ======================================================

async function approveUserAccountToken(
  provider: EIP1193Provider,
  address: Address,
  token: Address,
  amount: bigint
) {
  const walletClient = await verifyNetwork(provider, address);

  const currentAllowance = await publicClient.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args: [address, USER_ACCOUNT_ADDRESS],
  });

  if (currentAllowance >= amount) {
    return;
  }

  const hash = await walletClient.writeContract({
    address: token,
    abi: erc20Abi,
    functionName: "approve",
    args: [USER_ACCOUNT_ADDRESS, amount],
    account: address,
  });

  await waitForUserAccountTransaction(hash);
}

// ======================================================
// DEPOSIT ERC20 TOKEN
// ======================================================

export async function depositTokenToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  token: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const registered = await isUserRegistered(address);

  if (!registered) {
    throw new Error("Your wallet is not registered with Qpay.");
  }

  const value = await parseTokenAmount(token, amount);

  // First approve UserAccount to spend the ERC20 token.
  await approveUserAccountToken(
    provider,
    address,
    token,
    value
  );

  // Then deposit the token into UserAccount.
  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "depositToken",
    args: [token, value],
    account: address,
  });

  return hash;
}

// ======================================================
// DEPOSIT USDT8
// ======================================================

export async function depositUSDT8(
  provider: EIP1193Provider,
  address: Address,
  amount: string
) {
  return depositTokenToUserAccount(
    provider,
    address,
    USDT8_ADDRESS,
    amount
  );
}

// ======================================================
// DEPOSIT CREDITTOKEN
// ======================================================

export async function depositCreditToken(
  provider: EIP1193Provider,
  address: Address,
  amount: string
) {
  return depositTokenToUserAccount(
    provider,
    address,
    CREDIT_TOKEN_ADDRESS,
    amount
  );
}

// ======================================================
// WITHDRAW ERC20 TOKEN
// ======================================================

export async function withdrawTokenFromUserAccount(
  provider: EIP1193Provider,
  address: Address,
  token: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const value = await parseTokenAmount(token, amount);

  const balance = await getUserTokenBalance(address, token);

  if (value > balance) {
    throw new Error(
      "Insufficient internal token balance."
    );
  }

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "withdrawToken",
    args: [token, value],
    account: address,
  });

  return hash;
}

// ======================================================
// WITHDRAW USDT8
// ======================================================

export async function withdrawUSDT8(
  provider: EIP1193Provider,
  address: Address,
  amount: string
) {
  return withdrawTokenFromUserAccount(
    provider,
    address,
    USDT8_ADDRESS,
    amount
  );
}

// ======================================================
// WITHDRAW CREDITTOKEN
// ======================================================

export async function withdrawCreditToken(
  provider: EIP1193Provider,
  address: Address,
  amount: string
) {
  return withdrawTokenFromUserAccount(
    provider,
    address,
    CREDIT_TOKEN_ADDRESS,
    amount
  );
}

// ======================================================
// TRANSFER ERC20 INTERNAL BALANCE
// ======================================================

export async function transferTokenToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  token: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  const senderRegistered = await isUserRegistered(address);

  if (!senderRegistered) {
    throw new Error(
      "Your wallet is not registered with Qpay."
    );
  }

  const recipientRegistered = await isUserRegistered(recipient);

  if (!recipientRegistered) {
    throw new Error(
      "This recipient is not registered with Qpay."
    );
  }

  const value = await parseTokenAmount(token, amount);

  const balance = await getUserTokenBalance(address, token);

  if (balance < value) {
    throw new Error(
      "Insufficient internal token balance."
    );
  }

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "transferToken",
    args: [recipient, token, value],
    account: address,
  });

  await waitForUserAccountTransaction(hash);

  return hash;
}

// ======================================================
// TRANSFER USDT8
// ======================================================

export async function transferUSDT8(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
) {
  return transferTokenToUserAccount(
    provider,
    address,
    recipient,
    USDT8_ADDRESS,
    amount
  );
}

// ======================================================
// TRANSFER CREDITTOKEN
// ======================================================

export async function transferCreditToken(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
) {
  return transferTokenToUserAccount(
    provider,
    address,
    recipient,
    CREDIT_TOKEN_ADDRESS,
    amount
  );
}
