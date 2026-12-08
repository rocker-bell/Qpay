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
  name: "applicationAllowances",
  stateMutability: "view",
  inputs: [
    { name: "", type: "address" },
    { name: "", type: "address" },
  ],
  outputs: [{ name: "", type: "uint256" }],
},
{
  type: "function",
  name: "authorizedApplications",
  stateMutability: "view",
  inputs: [{ name: "", type: "address" }],
  outputs: [{ name: "", type: "bool" }],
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

