import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  type Address,
  type EIP1193Provider,
} from "viem";

// import { aevumTestnet } from "@aevum-kit/aevum";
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

] as const;

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// CHECK WHETHER A WALLET IS REGISTERED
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

// REGISTER A NEW USER
export async function registerUser(
  provider: EIP1193Provider,
  address: Address
) {
  const walletClient = createWalletClient({
    account: address,
    chain: aevumTestnet,
    transport: custom(provider),
  });

  const chainId = await walletClient.getChainId();

  if (chainId !== 44005) {
    throw new Error(
      "Please switch MetaMask to Aevum Testnet (Chain ID: 44005)."
    );
  }

  const hash = await walletClient.writeContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "register",
    account: address,
  });

  const receipt = await publicClient.waitForTransactionReceipt({
    hash,
  });

  if (receipt.status !== "success") {
    throw new Error("Registration transaction failed.");
  }

  // Confirm registration on-chain after the transaction.
  const registered = await isUserRegistered(address);

  if (!registered) {
    throw new Error(
      "Transaction confirmed, but account registration could not be verified."
    );
  }

  return hash;
}

// GET USER ACCOUNT INFORMATION
export async function getUserAccount(address: Address) {
  return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getAccount",
    args: [address],
  });


}

export async function getUserBalance(address:Address) {
    return publicClient.readContract({
    address: USER_ACCOUNT_ADDRESS,
    abi: userAccountAbi,
    functionName: "getAccount",
    args: [address]
    })
  }
