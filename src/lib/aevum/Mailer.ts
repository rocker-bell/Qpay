
import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseUnits,
  formatUnits,
  type Address,
  type EIP1193Provider,
} from "viem";

import { aevumTestnet } from "./index";
import {
  USER_ACCOUNT_ADDRESS,
  userAccountAbi,
} from "./userAccount";
import { CREDIT_TOKEN_ADDRESS } from "./creditToken";

export const MAILER_ADDRESS =
  "0x0D963dA13dFa88F4Bf49b991c676c68F2EA7DBA1" as Address;

export const mailerAbi = [
  {
    type: "function",
    name: "sendMessage",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "messageContent", type: "string" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "getReceivedMessages",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      {
        name: "",
        type: "tuple[]",
        components: [
          { name: "timestamp", type: "uint256" },
          { name: "sender", type: "address" },
          { name: "recipient", type: "address" },
          { name: "content", type: "string" },
        ],
      },
    ],
  },
  {
    type: "function",
    name: "getSentMessages",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      {
        name: "",
        type: "tuple[]",
        components: [
          { name: "timestamp", type: "uint256" },
          { name: "sender", type: "address" },
          { name: "recipient", type: "address" },
          { name: "content", type: "string" },
        ],
      },
    ],
  },
  {
    type: "function",
    name: "getReceivedMessageCount",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "getSentMessageCount",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "blockedAddresses",
    stateMutability: "view",
    inputs: [{ name: "", type: "address" }],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "isBlocked",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "blockAddress",
    stateMutability: "nonpayable",
    inputs: [{ name: "user", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "unblockAddress",
    stateMutability: "nonpayable",
    inputs: [{ name: "user", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "messageCost",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "taxBasisPoints",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "feeRecipient",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "taxTreasury",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "paymentToken",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "userAccount",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "PAYMENT_TOKEN_ADDRESS",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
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
    name: "setMessageCost",
    stateMutability: "nonpayable",
    inputs: [{ name: "newCost", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "setTaxBasisPoints",
    stateMutability: "nonpayable",
    inputs: [{ name: "newTax", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "setFeeRecipient",
    stateMutability: "nonpayable",
    inputs: [{ name: "newRecipient", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "setTaxTreasury",
    stateMutability: "nonpayable",
    inputs: [{ name: "newTreasury", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "getPaymentInfo",
    stateMutability: "view",
    inputs: [],
    outputs: [
      { name: "token", type: "address" },
      { name: "cost", type: "uint256" },
      { name: "tax", type: "uint256" },
      { name: "totalCost", type: "uint256" },
      { name: "recipient", type: "address" },
      { name: "treasury", type: "address" },
    ],
  },
  {
    type: "function",
    name: "getInteractions",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "tuple[]",
        components: [
          { name: "timestamp", type: "uint256" },
          { name: "account", type: "address" },
          { name: "action", type: "string" },
          { name: "amount", type: "uint256" },
        ],
      },
    ],
  },
  {
    type: "function",
    name: "getInteractionCount",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
] as const;

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// CONNECT WALLET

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

// VERIFY NETWORK AND ACCOUNT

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

  if (
    !accounts.some(
      (account) =>
        account.toLowerCase() === address.toLowerCase()
    )
  ) {
    throw new Error(
      "Your connected wallet has changed. Please reconnect Qpay."
    );
  }

  return walletClient;
}

// WAIT FOR TRANSACTION

export async function waitForMailerTransaction(
  hash: `0x${string}`
) {
  const receipt = await publicClient.waitForTransactionReceipt({
    hash,
    timeout: 120_000,
  });

  if (receipt.status !== "success") {
    throw new Error("Mailer transaction reverted.");
  }

  return receipt;
}

// CHECK USER REGISTRATION

export async function isMailerUserRegistered(
  address: Address
): Promise<boolean> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "isRegistered",
    args: [address],
  });
}

// SEND MESSAGE

export async function sendMailerMessage(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address,
  messageContent: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (!messageContent.trim()) {
    throw new Error("Message cannot be empty.");
  }

  if (recipient.toLowerCase() === address.toLowerCase()) {
    throw new Error("You cannot message yourself.");
  }

  const senderRegistered = await isMailerUserRegistered(address);

  if (!senderRegistered) {
    throw new Error("Your wallet is not registered with Qpay.");
  }

  const recipientRegistered =
    await isMailerUserRegistered(recipient);

  if (!recipientRegistered) {
    throw new Error(
      "This recipient is not registered with Qpay."
    );
  }

  const recipientBlocked = await isMailerAddressBlocked(recipient);

  if (recipientBlocked) {
    throw new Error("This recipient is blocked.");
  }

  const senderBlocked = await isMailerAddressBlocked(address);

  if (senderBlocked) {
    throw new Error("Your address is blocked.");
  }

  const paymentInfo = await getMailerPaymentInfo();

  const internalBalance = await publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getTokenBalance",
    args: [address, CREDIT_TOKEN_ADDRESS],
  });

  if (internalBalance < paymentInfo.totalCost) {
    throw new Error(
      "Insufficient internal CRDT balance. Deposit CRDT into your Qpay account."
    );
  }

  const applicationAllowance = await publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "applicationAllowances",
    args: [address, MAILER_ADDRESS],
  });

  if (applicationAllowance < paymentInfo.totalCost) {
    throw new Error(
      "Insufficient Mailer allowance. Approve Mailer to spend your CRDT first."
    );
  }

  const authorized = await publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "authorizedApplications",
    args: [MAILER_ADDRESS],
  });

  if (!authorized) {
    throw new Error("Mailer is not authorized by UserAccount.");
  }

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "sendMessage",
    args: [recipient, messageContent.trim()],
    account: address,
  });
}

// GET RECEIVED MESSAGES

export async function getReceivedMessages(address: Address) {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getReceivedMessages",
    args: [address],
  });
}

// GET SENT MESSAGES

export async function getSentMessages(address: Address) {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getSentMessages",
    args: [address],
  });
}

// GET RECEIVED MESSAGE COUNT

export async function getReceivedMessageCount(
  address: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getReceivedMessageCount",
    args: [address],
  });
}

// GET SENT MESSAGE COUNT

export async function getSentMessageCount(
  address: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getSentMessageCount",
    args: [address],
  });
}

// CHECK BLOCK STATUS

export async function isMailerAddressBlocked(
  address: Address
): Promise<boolean> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "isBlocked",
    args: [address],
  });
}

// BLOCK ADDRESS - OWNER ONLY

export async function blockMailerAddress(
  provider: EIP1193Provider,
  address: Address,
  user: Address
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "blockAddress",
    args: [user],
    account: address,
  });
}

// UNBLOCK ADDRESS - OWNER ONLY

export async function unblockMailerAddress(
  provider: EIP1193Provider,
  address: Address,
  user: Address
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "unblockAddress",
    args: [user],
    account: address,
  });
}

// GET PAYMENT INFORMATION

export async function getMailerPaymentInfo() {
  const [
    token,
    cost,
    tax,
    totalCost,
    recipient,
    treasury,
  ] = await publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getPaymentInfo",
  });

  return {
    token,
    cost,
    tax,
    totalCost,
    recipient,
    treasury,
    formattedCost: formatUnits(cost, 18),
    formattedTax: formatUnits(tax, 18),
    formattedTotalCost: formatUnits(totalCost, 18),
  };
}

// GET MESSAGE COST

export async function getMailerMessageCost(): Promise<bigint> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "messageCost",
  });
}

// GET TAX BASIS POINTS

export async function getMailerTaxBasisPoints(): Promise<bigint> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "taxBasisPoints",
  });
}

// UPDATE MESSAGE COST - OWNER ONLY
// Amount is expressed in CRDT, e.g. "10" means 10 CRDT.

export async function setMailerMessageCost(
  provider: EIP1193Provider,
  address: Address,
  amount: string
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (!/^\d+(\.\d{1,18})?$/.test(amount.trim())) {
    throw new Error("Enter a valid CRDT amount.");
  }

  const value = parseUnits(amount.trim(), 18);

  if (value <= 0n) {
    throw new Error("Message cost must be greater than zero.");
  }

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "setMessageCost",
    args: [value],
    account: address,
  });
}

// UPDATE TAX - OWNER ONLY
// 200 = 2%, 500 = 5%, 10000 = 100%.

export async function setMailerTaxBasisPoints(
  provider: EIP1193Provider,
  address: Address,
  basisPoints: number
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (
    !Number.isInteger(basisPoints) ||
    basisPoints < 0 ||
    basisPoints > 10000
  ) {
    throw new Error("Tax must be between 0 and 10000 basis points.");
  }

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "setTaxBasisPoints",
    args: [BigInt(basisPoints)],
    account: address,
  });
}

// UPDATE FEE RECIPIENT - OWNER ONLY

export async function setMailerFeeRecipient(
  provider: EIP1193Provider,
  address: Address,
  recipient: Address
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "setFeeRecipient",
    args: [recipient],
    account: address,
  });
}

// UPDATE TAX TREASURY - OWNER ONLY

export async function setMailerTaxTreasury(
  provider: EIP1193Provider,
  address: Address,
  treasury: Address
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  return walletClient.writeContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "setTaxTreasury",
    args: [treasury],
    account: address,
  });
}

// GET ALL INTERACTIONS

export async function getMailerInteractions() {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getInteractions",
  });
}

// GET INTERACTION COUNT

export async function getMailerInteractionCount(): Promise<bigint> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "getInteractionCount",
  });
}

// GET MAILER OWNER

export async function getMailerOwner(): Promise<Address> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "owner",
  });
}

// GET PAYMENT TOKEN ADDRESS

export async function getMailerPaymentToken(): Promise<Address> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "PAYMENT_TOKEN_ADDRESS",
  });
}

// GET USER ACCOUNT ADDRESS

export async function getMailerUserAccount(): Promise<Address> {
  return publicClient.readContract({
    address: MAILER_ADDRESS,
    abi: mailerAbi,
    functionName: "userAccount",
  });
}


// GET CURRENT MAILER ALLOWANCE

export async function getMailerAllowance(
  address: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "applicationAllowances",
    args: [address, MAILER_ADDRESS],
  });
}

// APPROVE MAILER TO SPEND INTERNAL CRDT

// messageCount = number of messages the user wants to authorize.
// Default: 1 message.

export async function approveMailer(
  provider: EIP1193Provider,
  address: Address,
  messageCount: number = 1
): Promise<`0x${string}`> {
  const walletClient = await verifyNetwork(provider, address);

  if (!Number.isInteger(messageCount) || messageCount < 1) {
    throw new Error("Message count must be at least 1.");
  }

  const registered = await isMailerUserRegistered(address);

  if (!registered) {
    throw new Error("Your wallet is not registered with QPay.");
  }

  const authorized = await publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "authorizedApplications",
    args: [MAILER_ADDRESS],
  });

  if (!authorized) {
    throw new Error("Mailer is not authorized by UserAccount.");
  }

  const paymentInfo = await getMailerPaymentInfo();

  const approvalAmount =
    paymentInfo.totalCost * BigInt(messageCount);

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "approveApplication",
    args: [MAILER_ADDRESS, approvalAmount],
    account: address,
  });

  return hash;
}
