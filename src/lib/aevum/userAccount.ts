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


// second



import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseEther,
  parseUnits,
  formatEther,
  formatUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import { aevumTestnet } from "./index";
import { CREDIT_TOKEN_ADDRESS } from "./creditToken";
import { MAILER_ADDRESS } from "./Mailer";

// ==========================================
// CONFIGURATION
// ==========================================

export const USER_ACCOUNT_ADDRESS =
  "0xB006D1FAad43d6e3E1c6715969b13d98A1b79Fc2" as Address;

const TOKEN_DECIMALS = 18;

// ==========================================
// USER ACCOUNT ABI
// ==========================================

export const userAccountAbi = [
  {
    type: "function",
    name: "isRegistered",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "bool" }],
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
    name: "transfer",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" },
    ],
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
  {
    type: "function",
    name: "setSupportedToken",
    stateMutability: "nonpayable",
    inputs: [
      { name: "token", type: "address" },
      { name: "supported", type: "bool" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "setAuthorizedApplication",
    stateMutability: "nonpayable",
    inputs: [
      { name: "application", type: "address" },
      { name: "authorized", type: "bool" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "approveApplication",
    stateMutability: "nonpayable",
    inputs: [
      { name: "application", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "revokeApplication",
    stateMutability: "nonpayable",
    inputs: [{ name: "application", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "applicationCharge",
    stateMutability: "nonpayable",
    inputs: [
      { name: "user", type: "address" },
      { name: "token", type: "address" },
      { name: "feeRecipient", type: "address" },
      { name: "feeAmount", type: "uint256" },
      { name: "taxRecipient", type: "address" },
      { name: "taxAmount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "getTokenBalance",
    stateMutability: "view",
    inputs: [
      { name: "user", type: "address" },
      { name: "token", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "getCreditTokenBalance",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "getContractBalance",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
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
    name: "CREDIT_TOKEN_ADDRESS",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "creditToken",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "supportedTokens",
    stateMutability: "view",
    inputs: [{ name: "token", type: "address" }],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "authorizedApplications",
    stateMutability: "view",
    inputs: [{ name: "application", type: "address" }],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "applicationAllowances",
    stateMutability: "view",
    inputs: [
      { name: "user", type: "address" },
      { name: "application", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "totalTokenLiabilities",
    stateMutability: "view",
    inputs: [{ name: "token", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
] as const;

// ==========================================
// PUBLIC RPC CLIENT
// ==========================================

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// ==========================================
// CONNECTED WALLET
// ==========================================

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

// ==========================================
// VERIFY NETWORK AND ACCOUNT
// ==========================================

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

// ==========================================
// AMOUNT VALIDATION
// ==========================================

function parseNativeAmount(amount: string): bigint {
  const normalized = amount.trim();

  if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
    throw new Error(
      "Enter a valid amount with up to 18 decimals."
    );
  }

  const value = parseEther(normalized);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  return value;
}

function parseTokenAmount(amount: string): bigint {
  const normalized = amount.trim();

  if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
    throw new Error(
      "Enter a valid token amount with up to 18 decimals."
    );
  }

  const value = parseUnits(normalized, TOKEN_DECIMALS);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  return value;
}

// ==========================================
// WAIT FOR TRANSACTION CONFIRMATION
// ==========================================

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

// ==========================================
// REGISTRATION
// ==========================================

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

// ==========================================
// ACCOUNT INFORMATION
// ==========================================

export async function getUserAccount(address: Address) {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getAccount",
    args: [address],
  });
}

export async function getMyUserAccount() {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getMyAccount",
  });
}

// ==========================================
// NATIVE tQDAY BALANCE
// ==========================================

export async function getUserBalance(
  address: Address
): Promise<bigint> {
  const account = await getUserAccount(address);
  return account[3];
}

export async function getFormattedUserBalance(
  address: Address
): Promise<string> {
  return formatEther(await getUserBalance(address));
}

// ==========================================
// DEPOSIT tQDAY
// ==========================================

export async function depositToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);
  const value = parseNativeAmount(amount);

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "deposit",
    account: address,
    value,
  });
}

// ==========================================
// WITHDRAW tQDAY
// ==========================================

export async function withdrawFromUserAccount(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);
  const value = parseNativeAmount(amount);

  const balance = await getUserBalance(address);

  if (value > balance) {
    throw new Error("Insufficient UserAccount tQDAY balance.");
  }

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "withdraw",
    args: [value],
    account: address,
  });
}

// ==========================================
// TRANSFER tQDAY
// ==========================================

export async function transferToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (!(await isUserRegistered(address))) {
    throw new Error("Your wallet is not registered with Qpay.");
  }

  if (!(await isUserRegistered(recipient))) {
    throw new Error(
      "Recipient is not registered with Qpay."
    );
  }

  const value = parseNativeAmount(amount);
  const balance = await getUserBalance(address);

  if (balance < value) {
    throw new Error("Insufficient tQDAY balance.");
  }

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "transfer",
    args: [recipient, value],
    account: address,
  });
}

// ==========================================
// INTERNAL TOKEN BALANCE
// ==========================================

export async function getInternalTokenBalance(
  user: Address,
  token: Address = CREDIT_TOKEN_ADDRESS
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getTokenBalance",
    args: [user, token],
  });
}

export async function getFormattedInternalTokenBalance(
  user: Address,
  token: Address = CREDIT_TOKEN_ADDRESS
): Promise<string> {
  const balance = await getInternalTokenBalance(user, token);
  return formatUnits(balance, TOKEN_DECIMALS);
}

// ==========================================
// DEPOSIT CRDT
// ==========================================

export async function depositCreditToken(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);
  const value = parseTokenAmount(amount);

  // The user must first call approveTokens()
  // in creditToken.ts for UserAccount to spend CRDT.

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "depositToken",
    args: [CREDIT_TOKEN_ADDRESS, value],
    account: address,
  });
}

// ==========================================
// WITHDRAW CRDT
// ==========================================

export async function withdrawCreditToken(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);
  const value = parseTokenAmount(amount);

  const balance = await getInternalTokenBalance(address);

  if (value > balance) {
    throw new Error("Insufficient internal CRDT balance.");
  }

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "withdrawToken",
    args: [CREDIT_TOKEN_ADDRESS, value],
    account: address,
  });
}

// ==========================================
// TRANSFER INTERNAL CRDT
// ==========================================

export async function transferCreditTokenInternally(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (!(await isUserRegistered(address))) {
    throw new Error("Your wallet is not registered with Qpay.");
  }

  if (!(await isUserRegistered(recipient))) {
    throw new Error(
      "Recipient is not registered with Qpay."
    );
  }

  const value = parseTokenAmount(amount);
  const balance = await getInternalTokenBalance(address);

  if (balance < value) {
    throw new Error("Insufficient internal CRDT balance.");
  }

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "transferToken",
    args: [recipient, CREDIT_TOKEN_ADDRESS, value],
    account: address,
  });
}

// ==========================================
// EXTERNAL WALLET CRDT BALANCE
// ==========================================

export async function getUserCreditTokenWalletBalance(
  address: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: CREDIT_TOKEN_ADDRESS,
    abi: [
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [{ name: "account", type: "address" }],
        outputs: [{ type: "uint256" }],
      },
    ],
    functionName: "balanceOf",
    args: [address],
  });
}

export async function getFormattedCreditTokenWalletBalance(
  address: Address
): Promise<string> {
  const balance = await getUserCreditTokenWalletBalance(address);
  return formatUnits(balance, TOKEN_DECIMALS);
}

// ==========================================
// APPLICATION APPROVAL
// ==========================================

export async function approveApplication(
  provider: EIP1193Provider,
  address: Address,
  application: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);
  const value = parseTokenAmount(amount);

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "approveApplication",
    args: [application, value],
    account: address,
  });
}

// ==========================================
// REVOKE APPLICATION APPROVAL
// ==========================================

export async function revokeApplication(
  provider: EIP1193Provider,
  address: Address,
  application: Address
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "revokeApplication",
    args: [application],
    account: address,
  });
}

// ==========================================
// APPLICATION ALLOWANCE
// ==========================================

export async function getApplicationAllowance(
  user: Address,
  application: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "applicationAllowances",
    args: [user, application],
  });
}

// ==========================================
// APPLICATION AUTHORIZATION
// ==========================================

export async function isApplicationAuthorized(
  application: Address
): Promise<boolean> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "authorizedApplications",
    args: [application],
  });
}

// Owner only: authorize or revoke an application.

export async function setApplicationAuthorization(
  provider: EIP1193Provider,
  address: Address,
  application: Address,
  authorized: boolean
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "setAuthorizedApplication",
    args: [application, authorized],
    account: address,
  });
}

// ==========================================
// MAILER HELPERS
// ==========================================

export async function approveMailer(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  return approveApplication(
    provider,
    address,
    MAILER_ADDRESS,
    amount
  );
}

export async function revokeMailerAllowance(
  provider: EIP1193Provider,
  address: Address
): Promise<`0x${string}`> {
  return revokeApplication(
    provider,
    address,
    MAILER_ADDRESS
  );
}

export async function getMailerAllowance(
  address: Address
): Promise<bigint> {
  return getApplicationAllowance(address, MAILER_ADDRESS);
}

export async function isMailerAuthorized(): Promise<boolean> {
  return isApplicationAuthorized(MAILER_ADDRESS);
}

// ==========================================
// SUPPORTED TOKEN MANAGEMENT
// ==========================================

// Owner only.

export async function setSupportedToken(
  provider: EIP1193Provider,
  address: Address,
  token: Address,
  supported: boolean
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "setSupportedToken",
    args: [token, supported],
    account: address,
  });
}

export async function isTokenSupported(
  token: Address = CREDIT_TOKEN_ADDRESS
): Promise<boolean> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "supportedTokens",
    args: [token],
  });
}

// ==========================================
// TOKEN LIABILITIES
// ==========================================

export async function getTotalTokenLiabilities(
  token: Address = CREDIT_TOKEN_ADDRESS
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "totalTokenLiabilities",
    args: [token],
  });
}

// ==========================================
// CONTRACT INFORMATION
// ==========================================

export async function getUserAccountOwner(): Promise<Address> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "owner",
  });
}

export async function getUserAccountContractBalance(): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getContractBalance",
  });
}

export async function getUserAccountCreditTokenAddress(): Promise<Address> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "creditToken",
  });
}



// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   parseEther,
//   parseUnits,
//   formatEther,
//   formatUnits,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import { aevumTestnet } from "./index";
// import { CREDIT_TOKEN_ADDRESS } from "./creditToken";
// import { MAILER_ADDRESS } from "./Mailer"

// export const USER_ACCOUNT_ADDRESS =
//   "0x5Adf965e22a2349c9442E9BddE139255D16bE167" as Address;

// export const userAccountAbi = [
//   {
//     type: "function",
//     name: "isRegistered",
//     stateMutability: "view",
//     inputs: [{ name: "user", type: "address" }],
//     outputs: [{ type: "bool" }],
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
//     name: "transfer",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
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
//   {
//     type: "function",
//     name: "depositToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "withdrawToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "transferToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "setSupportedToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "token", type: "address" },
//       { name: "supported", type: "bool" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "setAuthorizedApplication",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "application", type: "address" },
//       { name: "authorized", type: "bool" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "approveApplication",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "application", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "revokeApplication",
//     stateMutability: "nonpayable",
//     inputs: [{ name: "application", type: "address" }],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "applicationCharge",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "user", type: "address" },
//       { name: "token", type: "address" },
//       { name: "feeRecipient", type: "address" },
//       { name: "feeAmount", type: "uint256" },
//       { name: "taxRecipient", type: "address" },
//       { name: "taxAmount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "getTokenBalance",
//     stateMutability: "view",
//     inputs: [
//       { name: "user", type: "address" },
//       { name: "token", type: "address" },
//     ],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "getCreditTokenBalance",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "getContractBalance",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint256" }],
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
//     name: "supportedTokens",
//     stateMutability: "view",
//     inputs: [{ name: "", type: "address" }],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "authorizedApplications",
//     stateMutability: "view",
//     inputs: [{ name: "", type: "address" }],
//     outputs: [{ type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "applicationAllowances",
//     stateMutability: "view",
//     inputs: [
//       { name: "", type: "address" },
//       { name: "", type: "address" },
//     ],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "totalTokenLiabilities",
//     stateMutability: "view",
//     inputs: [{ name: "", type: "address" }],
//     outputs: [{ type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "getContractBalance",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ type: "uint256" }],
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
//     throw new Error(
//       "Your connected wallet has changed. Please reconnect Qpay."
//     );
//   }

//   return walletClient;
// }

// function parseNativeAmount(amount: string): bigint {
//   const normalized = amount.trim();

//   if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
//     throw new Error("Enter a valid amount with up to 18 decimals.");
//   }

//   const value = parseEther(normalized);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return value;
// }

// function parseTokenAmount(amount: string): bigint {
//   const normalized = amount.trim();

//   if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
//     throw new Error("Enter a valid token amount.");
//   }

//   const value = parseUnits(normalized, 18);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return value;
// }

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

// // REGISTRATION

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

//   if (!(await isUserRegistered(address))) {
//     throw new Error("Registration could not be verified.");
//   }

//   return hash;
// }

// // ACCOUNT INFORMATION

// export async function getUserAccount(address: Address) {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getAccount",
//     args: [address],
//   });
// }

// export async function getUserBalance(
//   address: Address
// ): Promise<bigint> {
//   const account = await getUserAccount(address);
//   return account[3];
// }

// export async function getFormattedUserBalance(
//   address: Address
// ): Promise<string> {
//   return formatEther(await getUserBalance(address));
// }

// // NATIVE tQDAY DEPOSIT

// export async function depositToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const value = parseNativeAmount(amount);

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "deposit",
//     account: address,
//     value,
//   });
// }

// // NATIVE tQDAY WITHDRAW

// export async function withdrawFromUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const value = parseNativeAmount(amount);

//   const balance = await getUserBalance(address);

//   if (value > balance) {
//     throw new Error("Insufficient UserAccount tQDAY balance.");
//   }

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "withdraw",
//     args: [value],
//     account: address,
//   });
// }

// // NATIVE tQDAY TRANSFER

// export async function transferToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   if (!(await isUserRegistered(address))) {
//     throw new Error("Your wallet is not registered with Qpay.");
//   }

//   if (!(await isUserRegistered(recipient))) {
//     throw new Error("Recipient is not registered with Qpay.");
//   }

//   const value = parseNativeAmount(amount);
//   const balance = await getUserBalance(address);

//   if (balance < value) {
//     throw new Error("Insufficient tQDAY balance.");
//   }

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transfer",
//     args: [recipient, value],
//     account: address,
//   });
// }

// // INTERNAL CRDT BALANCE

// export async function getInternalTokenBalance(
//   user: Address,
//   token: Address = CREDIT_TOKEN_ADDRESS
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getTokenBalance",
//     args: [user, token],
//   });
// }

// export async function getFormattedInternalTokenBalance(
//   user: Address,
//   token: Address = CREDIT_TOKEN_ADDRESS
// ): Promise<string> {
//   return formatUnits(
//     await getInternalTokenBalance(user, token),
//     18
//   );
// }

// // CRDT DEPOSIT

// export async function depositCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const value = parseTokenAmount(amount);

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "depositToken",
//     args: [CREDIT_TOKEN_ADDRESS, value],
//     account: address,
//   });
// }

// // CRDT WITHDRAW

// export async function withdrawCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const value = parseTokenAmount(amount);

//   const balance = await getInternalTokenBalance(address);

//   if (value > balance) {
//     throw new Error("Insufficient internal CRDT balance.");
//   }

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "withdrawToken",
//     args: [CREDIT_TOKEN_ADDRESS, value],
//     account: address,
//   });
// }

// // INTERNAL CRDT TRANSFER

// export async function transferCreditTokenInternally(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   if (!(await isUserRegistered(address))) {
//     throw new Error("Your wallet is not registered with Qpay.");
//   }

//   if (!(await isUserRegistered(recipient))) {
//     throw new Error("Recipient is not registered with Qpay.");
//   }

//   const value = parseTokenAmount(amount);
//   const balance = await getInternalTokenBalance(address);

//   if (balance < value) {
//     throw new Error("Insufficient internal CRDT balance.");
//   }

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transferToken",
//     args: [recipient, CREDIT_TOKEN_ADDRESS, value],
//     account: address,
//   });
// }

// // APPROVE APPLICATION SPENDING

// export async function approveApplication(
//   provider: EIP1193Provider,
//   address: Address,
//   application: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);
//   const value = parseTokenAmount(amount);

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "approveApplication",
//     args: [application, value],
//     account: address,
//   });
// }

// // REVOKE APPLICATION SPENDING

// export async function revokeApplication(
//   provider: EIP1193Provider,
//   address: Address,
//   application: Address
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "revokeApplication",
//     args: [application],
//     account: address,
//   });
// }

// // APPLICATION ALLOWANCE

// export async function getApplicationAllowance(
//   user: Address,
//   application: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "applicationAllowances",
//     args: [user, application],
//   });
// }

// // APPLICATION AUTHORIZATION STATUS

// export async function isApplicationAuthorized(
//   application: Address
// ): Promise<boolean> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "authorizedApplications",
//     args: [application],
//   });
// }

// // CONTRACT CONFIGURATION

// export async function isTokenSupported(
//   token: Address = CREDIT_TOKEN_ADDRESS
// ): Promise<boolean> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "supportedTokens",
//     args: [token],
//   });
// }

// export async function getUserCreditTokenWalletBalance(
//   address: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: CREDIT_TOKEN_ADDRESS,
//     abi: [
//       {
//         type: "function",
//         name: "balanceOf",
//         stateMutability: "view",
//         inputs: [{ name: "account", type: "address" }],
//         outputs: [{ type: "uint256" }],
//       },
//     ],
//     functionName: "balanceOf",
//     args: [address],
//   });
// }

// export async function getUserAccountOwner(): Promise<Address> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "owner",
//   });
// }


// export async function approveMailer(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const value = parseUnits(amount, 18);

//   if (value <= 0n) {
//     throw new Error("Allowance must be greater than zero.");
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "approveApplication",
//     args: [MAILER_ADDRESS, value],
//     account: address,
//   });

//   return hash;
// }

// export async function revokeMailerAllowance(
//   provider: EIP1193Provider,
//   address: Address
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   return walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "revokeApplication",
//     args: [MAILER_ADDRESS],
//     account: address,
//   });
// }

// export async function getMailerAllowance(
//   address: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "applicationAllowances",
//     args: [address, MAILER_ADDRESS],
//   });
// }



// import {
//   createPublicClient,
//   createWalletClient,
//   custom,
//   http,
//   parseEther,
//   parseUnits,
//   type Address,
//   type EIP1193Provider,
// } from "viem";

// import { aevumTestnet } from "./index";

// // ======================================================
// // CONTRACT ADDRESSES
// // ======================================================

// export const USER_ACCOUNT_ADDRESS =
//   "0x07f9941C00Db33242023354559DD224CF677Db35" as Address;

// export const USDT8_ADDRESS =
//   "0x456569838f1d43009A91ebA4263147Afd7233483" as Address;

// export const CREDIT_TOKEN_ADDRESS =
//   "0xa052d0744F093ff0175177C9370f806308d825c9" as Address;

// // ======================================================
// // USER ACCOUNT ABI
// // ======================================================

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
//   {
//     type: "function",
//     name: "transfer",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },

//   // ERC20 INTERNAL BALANCES

//   {
//     type: "function",
//     name: "getTokenBalance",
//     stateMutability: "view",
//     inputs: [
//       { name: "user", type: "address" },
//       { name: "token", type: "address" },
//     ],
//     outputs: [{ name: "", type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "depositToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "withdrawToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },
//   {
//     type: "function",
//     name: "transferToken",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "recipient", type: "address" },
//       { name: "token", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [],
//   },

//   // CREDIT TOKEN WALLET BALANCE

//   {
//     type: "function",
//     name: "getCreditTokenBalance",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ name: "", type: "uint256" }],
//   },
// ] as const;

// // ======================================================
// // ERC20 ABI
// // ======================================================

// export const erc20Abi = [
//   {
//     type: "function",
//     name: "approve",
//     stateMutability: "nonpayable",
//     inputs: [
//       { name: "spender", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     outputs: [{ name: "", type: "bool" }],
//   },
//   {
//     type: "function",
//     name: "allowance",
//     stateMutability: "view",
//     inputs: [
//       { name: "owner", type: "address" },
//       { name: "spender", type: "address" },
//     ],
//     outputs: [{ name: "", type: "uint256" }],
//   },
//   {
//     type: "function",
//     name: "decimals",
//     stateMutability: "view",
//     inputs: [],
//     outputs: [{ name: "", type: "uint8" }],
//   },
// ] as const;

// // ======================================================
// // PUBLIC RPC CLIENT
// // ======================================================

// const publicClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // ======================================================
// // CREATE CONNECTED WALLET
// // ======================================================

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

// // ======================================================
// // VERIFY NETWORK AND CONNECTED ACCOUNT
// // ======================================================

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

// // ======================================================
// // AMOUNT VALIDATION
// // ======================================================

// // Native TQDAY uses 18 decimals.
// function parseTransactionAmount(amount: string): bigint {
//   const normalized = amount.trim();

//   if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
//     throw new Error(
//       "Enter a valid TQDAY amount with up to 18 decimal places."
//     );
//   }

//   const value = parseEther(normalized);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return value;
// }

// // Parse ERC20 amounts using the actual token decimals.
// async function parseTokenAmount(
//   token: Address,
//   amount: string
// ): Promise<bigint> {
//   const normalized = amount.trim();

//   if (!/^\d+(\.\d+)?$/.test(normalized)) {
//     throw new Error("Enter a valid token amount.");
//   }

//   const decimals = await publicClient.readContract({
//     address: token,
//     abi: erc20Abi,
//     functionName: "decimals",
//   });

//   const decimalPart = normalized.split(".")[1] ?? "";

//   if (decimalPart.length > decimals) {
//     throw new Error(
//       `This token supports a maximum of ${decimals} decimal places.`
//     );
//   }

//   const value = parseUnits(normalized, decimals);

//   if (value <= 0n) {
//     throw new Error("Amount must be greater than zero.");
//   }

//   return value;
// }

// // ======================================================
// // WAIT FOR TRANSACTION CONFIRMATION
// // ======================================================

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

// // ======================================================
// // CHECK REGISTRATION
// // ======================================================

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

// // ======================================================
// // REGISTER USER
// // ======================================================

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

// // ======================================================
// // GET COMPLETE USER ACCOUNT
// // ======================================================

// export async function getUserAccount(address: Address) {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getAccount",
//     args: [address],
//   });
// }

// // ======================================================
// // GET NATIVE TQDAY BALANCE
// // ======================================================

// export async function getUserBalance(
//   address: Address
// ): Promise<bigint> {
//   const account = await getUserAccount(address);

//   return account[3];
// }

// // ======================================================
// // GET ERC20 INTERNAL BALANCE
// // ======================================================

// export async function getUserTokenBalance(
//   address: Address,
//   token: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getTokenBalance",
//     args: [address, token],
//   });
// }

// // ======================================================
// // GET USDT8 INTERNAL BALANCE
// // ======================================================

// export async function getUSDT8Balance(
//   address: Address
// ): Promise<bigint> {
//   return getUserTokenBalance(address, USDT8_ADDRESS);
// }

// // ======================================================
// // GET CREDITTOKEN INTERNAL BALANCE
// // ======================================================

// export async function getCreditTokenInternalBalance(
//   address: Address
// ): Promise<bigint> {
//   return getUserTokenBalance(address, CREDIT_TOKEN_ADDRESS);
// }

// // ======================================================
// // GET CREDITTOKEN WALLET BALANCE
// // ======================================================

// export async function getCreditTokenWalletBalance(
//   address: Address
// ): Promise<bigint> {
//   return publicClient.readContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "getCreditTokenBalance",
//     account: address,
//   });
// }

// // ======================================================
// // DEPOSIT NATIVE TQDAY
// // ======================================================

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

//   return hash;
// }

// // ======================================================
// // WITHDRAW NATIVE TQDAY
// // ======================================================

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

// // ======================================================
// // TRANSFER NATIVE TQDAY
// // ======================================================

// export async function transferToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const senderRegistered = await isUserRegistered(address);

//   if (!senderRegistered) {
//     throw new Error(
//       "Your wallet is not registered with Qpay."
//     );
//   }

//   const recipientRegistered = await isUserRegistered(recipient);

//   if (!recipientRegistered) {
//     throw new Error(
//       "This recipient is not registered with Qpay."
//     );
//   }

//   const value = parseTransactionAmount(amount);

//   const balance = await getUserBalance(address);

//   if (balance < value) {
//     throw new Error(
//       "Insufficient TQDAY balance in your Qpay account."
//     );
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transfer",
//     args: [recipient, value],
//     account: address,
//   });

//   await waitForUserAccountTransaction(hash);

//   return hash;
// }

// // ======================================================
// // APPROVE ERC20 TOKEN FOR USERACCOUNT
// // ======================================================

// async function approveUserAccountToken(
//   provider: EIP1193Provider,
//   address: Address,
//   token: Address,
//   amount: bigint
// ) {
//   const walletClient = await verifyNetwork(provider, address);

//   const currentAllowance = await publicClient.readContract({
//     address: token,
//     abi: erc20Abi,
//     functionName: "allowance",
//     args: [address, USER_ACCOUNT_ADDRESS],
//   });

//   if (currentAllowance >= amount) {
//     return;
//   }

//   const hash = await walletClient.writeContract({
//     address: token,
//     abi: erc20Abi,
//     functionName: "approve",
//     args: [USER_ACCOUNT_ADDRESS, amount],
//     account: address,
//   });

//   await waitForUserAccountTransaction(hash);
// }

// // ======================================================
// // DEPOSIT ERC20 TOKEN
// // ======================================================

// export async function depositTokenToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   token: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const registered = await isUserRegistered(address);

//   if (!registered) {
//     throw new Error("Your wallet is not registered with Qpay.");
//   }

//   const value = await parseTokenAmount(token, amount);

//   // First approve UserAccount to spend the ERC20 token.
//   await approveUserAccountToken(
//     provider,
//     address,
//     token,
//     value
//   );

//   // Then deposit the token into UserAccount.
//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "depositToken",
//     args: [token, value],
//     account: address,
//   });

//   return hash;
// }

// // ======================================================
// // DEPOSIT USDT8
// // ======================================================

// export async function depositUSDT8(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   return depositTokenToUserAccount(
//     provider,
//     address,
//     USDT8_ADDRESS,
//     amount
//   );
// }

// // ======================================================
// // DEPOSIT CREDITTOKEN
// // ======================================================

// export async function depositCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   return depositTokenToUserAccount(
//     provider,
//     address,
//     CREDIT_TOKEN_ADDRESS,
//     amount
//   );
// }

// // ======================================================
// // WITHDRAW ERC20 TOKEN
// // ======================================================

// export async function withdrawTokenFromUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   token: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const value = await parseTokenAmount(token, amount);

//   const balance = await getUserTokenBalance(address, token);

//   if (value > balance) {
//     throw new Error(
//       "Insufficient internal token balance."
//     );
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "withdrawToken",
//     args: [token, value],
//     account: address,
//   });

//   return hash;
// }

// // ======================================================
// // WITHDRAW USDT8
// // ======================================================

// export async function withdrawUSDT8(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   return withdrawTokenFromUserAccount(
//     provider,
//     address,
//     USDT8_ADDRESS,
//     amount
//   );
// }

// // ======================================================
// // WITHDRAW CREDITTOKEN
// // ======================================================

// export async function withdrawCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   amount: string
// ) {
//   return withdrawTokenFromUserAccount(
//     provider,
//     address,
//     CREDIT_TOKEN_ADDRESS,
//     amount
//   );
// }

// // ======================================================
// // TRANSFER ERC20 INTERNAL BALANCE
// // ======================================================

// export async function transferTokenToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   token: Address,
//   amount: string
// ): Promise<`0x${string}`> {
//   const walletClient = await verifyNetwork(provider, address);

//   const senderRegistered = await isUserRegistered(address);

//   if (!senderRegistered) {
//     throw new Error(
//       "Your wallet is not registered with Qpay."
//     );
//   }

//   const recipientRegistered = await isUserRegistered(recipient);

//   if (!recipientRegistered) {
//     throw new Error(
//       "This recipient is not registered with Qpay."
//     );
//   }

//   const value = await parseTokenAmount(token, amount);

//   const balance = await getUserTokenBalance(address, token);

//   if (balance < value) {
//     throw new Error(
//       "Insufficient internal token balance."
//     );
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transferToken",
//     args: [recipient, token, value],
//     account: address,
//   });

//   await waitForUserAccountTransaction(hash);

//   return hash;
// }

// // ======================================================
// // TRANSFER USDT8
// // ======================================================

// export async function transferUSDT8(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ) {
//   return transferTokenToUserAccount(
//     provider,
//     address,
//     recipient,
//     USDT8_ADDRESS,
//     amount
//   );
// }

// // ======================================================
// // TRANSFER CREDITTOKEN
// // ======================================================

// export async function transferCreditToken(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ) {
//   return transferTokenToUserAccount(
//     provider,
//     address,
//     recipient,
//     CREDIT_TOKEN_ADDRESS,
//     amount
//   );
// }
