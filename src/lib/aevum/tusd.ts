import { createPublicClient, http, type Address } from "viem";
import {
  TUSD8_ADDRESS,
  erc20Abi,
} from "./contracts.ts";

import {  aevumTestnet } from "./index.ts";

const publicClient = createPublicClient({
    chain: aevumTestnet,
    transport: http()
})

export async function getTusd8Balance(address: Address) {
  const balance = await publicClient.readContract({
    address: TUSD8_ADDRESS,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address],
  });

  return balance;
}