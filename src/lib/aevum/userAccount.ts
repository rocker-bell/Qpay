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

// async function waitForSuccess(hash: `0x${string}`) {
//   const receipt = await publicClient.waitForTransactionReceipt({
//     hash,
//   });

//   if (receipt.status !== "success") {
//     throw new Error("Transaction failed on-chain.");
//   }

//   return receipt;
// }

// export async function transferToUserAccount(
//   provider: EIP1193Provider,
//   address: Address,
//   recipient: Address,
//   amount: string
// ) {
//   const walletClient = await verifyNetwork(provider, address);

//   if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
//     throw new Error("Enter a valid transfer amount.");
//   }

//   if (recipient.toLowerCase() === address.toLowerCase()) {
//     throw new Error("You cannot transfer to yourself.");
//   }

//   const recipientRegistered = await isUserRegistered(recipient);

//   if (!recipientRegistered) {
//     throw new Error("Recipient is not registered with Qpay.");
//   }

//   const value = parseEther(amount);

//   const balance = await getUserBalance(address);

//   if (value > balance) {
//     throw new Error("Insufficient UserAccount TQDAY balance.");
//   }

//   const hash = await walletClient.writeContract({
//     address: USER_ACCOUNT_ADDRESS,
//     abi: userAccountAbi,
//     functionName: "transfer",
//     args: [recipient, value],
//     account: address,
//   });

//   await waitForSuccess(hash);

//   return hash;
// }


export async function transferToUserAccount(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  amount: string
): Promise<`0x${string}`> {
  // Verify network and connected wallet.
  const walletClient = await verifyNetwork(provider, address);

  // Validate sender registration.
  const senderRegistered = await isUserRegistered(address);

  if (!senderRegistered) {
    throw new Error(
      "Your wallet is not registered with Qpay."
    );
  }

  // Validate recipient registration.
  const recipientRegistered = await isUserRegistered(recipient);

  if (!recipientRegistered) {
    throw new Error(
      "This recipient is not registered with Qpay. They must create a Qpay account before receiving TQDAY."
    );
  }

  // Validate transfer amount.
  const value = parseTransactionAmount(amount);

  if (value <= 0n) {
    throw new Error("Amount must be greater than zero.");
  }

  // Retrieve the latest blockchain balance.
  const balance = await getUserBalance(address);

  if (balance < value) {
    throw new Error(
      "Insufficient TQDAY balance in your Qpay account."
    );
  }

  // Submit transfer.
  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "transfer",
    args: [recipient, value],
    account: address,
  });

  // Wait for successful blockchain confirmation.
  const receipt = await waitForUserAccountTransaction(hash);

  if (receipt.status !== "success") {
    throw new Error(
      "TQDAY transfer failed on the blockchain."
    );
  }

  return hash;
}