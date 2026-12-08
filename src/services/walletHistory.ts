import {
  createPublicClient,
  http,
  parseAbi,
  type Address,
} from "viem";

import { aevumTestnet } from "../lib/aevum";
import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

import {
  CREDIT_TOKEN_ADDRESS,
  getTokenDecimals,
} from "../lib/aevum/creditToken";

import {
  TUSD8_ADDRESS,
  TUSD8_DECIMALS,
} from "../lib/aevum/contracts";

import {
  MAX_LOG_BLOCK_SPAN,
  LOG_BATCH_CONCURRENCY,
} from "../constants/walletConstants";

import type {
  AccountTransaction,
  WalletAsset,
} from "../types/wallet.types";

const publicClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

const QPAY_DECIMALS = 18;

/*
|--------------------------------------------------------------------------
| UserAccount events
|--------------------------------------------------------------------------
*/

const userAccountEvents = parseAbi([
  "event Deposited(address indexed user, uint256 amount)",
  "event Withdrawn(address indexed user, uint256 amount)",
  "event Transferred(address indexed sender, address indexed recipient, uint256 amount)",

  "event TokenDeposited(address indexed user, address indexed token, uint256 amount)",
  "event TokenWithdrawn(address indexed user, address indexed token, uint256 amount)",
  "event TokenTransferred(address indexed sender, address indexed recipient, address indexed token, uint256 amount)",
]);

/*
|--------------------------------------------------------------------------
| Types
|--------------------------------------------------------------------------
*/

interface DecodedUserAccountLog {
  transactionHash: `0x${string}` | null;
  blockNumber: bigint | null;
  args?: Record<string, unknown>;
}

interface NormalizedEvent {
  hash: `0x${string}`;
  blockNumber: bigint;
  type: AccountTransaction["type"];
  asset: WalletAsset;
  tokenAddress?: Address;
  counterparty: Address;
  amount: bigint;
}

/*
|--------------------------------------------------------------------------
| Asset helpers
|--------------------------------------------------------------------------
*/

function getTokenAsset(
  tokenAddress: Address,
): WalletAsset | null {
  if (
    tokenAddress.toLowerCase() ===
    CREDIT_TOKEN_ADDRESS.toLowerCase()
  ) {
    return "CRDT";
  }

  if (
    tokenAddress.toLowerCase() ===
    TUSD8_ADDRESS.toLowerCase()
  ) {
    return "TUSD8";
  }

  return null;
}

function getAssetDecimals(
  asset: WalletAsset,
  crdtDecimals: number,
): number {
  switch (asset) {
    case "QPAY":
      return QPAY_DECIMALS;

    case "CRDT":
      return crdtDecimals;

    case "TUSD8":
      return TUSD8_DECIMALS;

    default:
      return QPAY_DECIMALS;
  }
}

/*
|--------------------------------------------------------------------------
| Read logs in bounded block ranges
|--------------------------------------------------------------------------
*/

async function getLogsInChunks(
  fromBlock: bigint,
  toBlock: bigint,
  query: (from: bigint, to: bigint) => unknown,
): Promise<DecodedUserAccountLog[]> {
  const logs: DecodedUserAccountLog[] = [];

  const chunkSize = BigInt(MAX_LOG_BLOCK_SPAN);

  if (chunkSize <= 0n) {
    throw new Error(
      "MAX_LOG_BLOCK_SPAN must be greater than zero."
    );
  }

  if (fromBlock > toBlock) {
    return logs;
  }

  for (
    let start = fromBlock;
    start <= toBlock;
    start += chunkSize
  ) {
    const end =
      start + chunkSize - 1n > toBlock
        ? toBlock
        : start + chunkSize - 1n;

    const chunkLogs = await publicClient.getLogs(
      query(start, end) as never,
    );

    logs.push(
      ...(chunkLogs as unknown as DecodedUserAccountLog[]),
    );
  }

  return logs;
}

/*
|--------------------------------------------------------------------------
| Execute tasks with bounded concurrency
|--------------------------------------------------------------------------
*/

async function runWithConcurrency<T>(
  tasks: Array<() => Promise<T>>,
  concurrency: number,
): Promise<T[]> {
  if (tasks.length === 0) {
    return [];
  }

  const results: T[] = new Array(tasks.length);

  let nextIndex = 0;

  const worker = async () => {
    while (true) {
      const index = nextIndex++;

      if (index >= tasks.length) {
        return;
      }

      results[index] = await tasks[index]();
    }
  };

  const workerCount = Math.max(
    1,
    Math.min(
      Math.floor(concurrency) || 1,
      tasks.length,
    ),
  );

  await Promise.all(
    Array.from(
      { length: workerCount },
      () => worker(),
    ),
  );

  return results;
}

/*
|--------------------------------------------------------------------------
| Normalize transaction
|--------------------------------------------------------------------------
*/

function normalizeTransaction(
  event: NormalizedEvent,
  decimals: number,
): AccountTransaction {
  return {
    hash: event.hash,
    blockNumber: event.blockNumber,
    timestamp: 0,
    type: event.type,
    asset: event.asset,
    tokenAddress: event.tokenAddress,
    counterparty: event.counterparty,
    amount: event.amount,
    decimals,
  };
}

/*
|--------------------------------------------------------------------------
| Main wallet transaction history
|--------------------------------------------------------------------------
*/
async function getContractDeploymentBlock(
  address: Address,
  latestBlock: bigint,
): Promise<bigint> {
  const latestCode = await publicClient.getCode({
    address,
    blockNumber: latestBlock,
  });

  if (!latestCode || latestCode === "0x") {
    throw new Error(
      "No contract bytecode found at USER_ACCOUNT_ADDRESS on the configured network."
    );
  }

  const genesisCode = await publicClient.getCode({
    address,
    blockNumber: 0n,
  });

  if (genesisCode && genesisCode !== "0x") {
    return 0n;
  }

  let low = 0n;
  let high = latestBlock;

  while (low + 1n < high) {
    const middle = (low + high) / 2n;

    const code = await publicClient.getCode({
      address,
      blockNumber: middle,
    });

    if (code && code !== "0x") {
      high = middle;
    } else {
      low = middle;
    }
  }

  return high;
}

export async function getWalletTransactionHistory(
  walletAddress: Address,
): Promise<AccountTransaction[]> {
  const [latestBlock, crdtDecimals] = await Promise.all([
    publicClient.getBlockNumber(),
    getTokenDecimals(),
  ]);

  /*
  |--------------------------------------------------------------------------
  | COMPLETE HISTORY RANGE
  |--------------------------------------------------------------------------
  |
  | Start at block 0 instead of using MAX_HISTORY_LOOKBACK_BLOCKS.
  | This retrieves matching events from the beginning of the chain.
  |
  */

 const fromBlock = await getContractDeploymentBlock(
  USER_ACCOUNT_ADDRESS,
  latestBlock,
);

const toBlock = latestBlock;

console.log(
  "[History] Contract deployment block:",
  fromBlock.toString()
);

console.log(
  "[History] Latest block:",
  toBlock.toString()
);

  const user = walletAddress;

  const tokenAddresses: Address[] = [
    CREDIT_TOKEN_ADDRESS,
    TUSD8_ADDRESS,
  ];

  /*
  |--------------------------------------------------------------------------
  | Native QPAY queries
  |--------------------------------------------------------------------------
  */

  const nativeTasks: Array<
    () => Promise<DecodedUserAccountLog[]>
  > = [
    // QPAY deposit
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[0],
          args: { user },
          fromBlock,
          toBlock,
        }),
      ),

    // QPAY withdrawal
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[1],
          args: { user },
          fromBlock,
          toBlock,
        }),
      ),

    // QPAY sent
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[2],
          args: { sender: user },
          fromBlock,
          toBlock,
        }),
      ),

    // QPAY received
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[2],
          args: { recipient: user },
          fromBlock,
          toBlock,
        }),
      ),
  ];

  /*
  |--------------------------------------------------------------------------
  | ERC-20 queries
  |--------------------------------------------------------------------------
  */

  const tokenTasks: Array<
    () => Promise<DecodedUserAccountLog[]>
  > = tokenAddresses.flatMap((token) => [
    // Token deposit
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[3],
          args: { user, token },
          fromBlock,
          toBlock,
        }),
      ),

    // Token withdrawal
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[4],
          args: { user, token },
          fromBlock,
          toBlock,
        }),
      ),

    // Token sent
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[5],
          args: { sender: user, token },
          fromBlock,
          toBlock,
        }),
      ),

    // Token received
    () =>
      getLogsInChunks(
        fromBlock,
        toBlock,
        (fromBlock, toBlock) => ({
          address: USER_ACCOUNT_ADDRESS,
          event: userAccountEvents[5],
          args: { recipient: user, token },
          fromBlock,
          toBlock,
        }),
      ),
  ]);

  /*
  |--------------------------------------------------------------------------
  | Fetch all logs
  |--------------------------------------------------------------------------
  */

  const [nativeResults, tokenResults] = await Promise.all([
    runWithConcurrency(
      nativeTasks,
      LOG_BATCH_CONCURRENCY,
    ),

    runWithConcurrency(
      tokenTasks,
      LOG_BATCH_CONCURRENCY,
    ),
  ]);

  const normalizedEvents: NormalizedEvent[] = [];

  /*
  |--------------------------------------------------------------------------
  | Normalize native QPAY events
  |--------------------------------------------------------------------------
  */

  const addNativeEvents = (
    logs: readonly DecodedUserAccountLog[],
    type: AccountTransaction["type"],
    counterpartyKey: "sender" | "recipient" | "user",
  ) => {
    for (const log of logs) {
      if (
        !log.transactionHash ||
        log.blockNumber === null ||
        !log.args
      ) {
        continue;
      }

      const counterparty =
        counterpartyKey === "user"
          ? walletAddress
          : (log.args[counterpartyKey] as Address | undefined);

      const amount = log.args.amount as bigint | undefined;

      if (
        !counterparty ||
        amount === undefined
      ) {
        continue;
      }

      normalizedEvents.push({
        hash: log.transactionHash,
        blockNumber: log.blockNumber,
        type,
        asset: "QPAY",
        counterparty,
        amount,
      });
    }
  };

  addNativeEvents(
    nativeResults[0],
    "deposit",
    "user",
  );

  addNativeEvents(
    nativeResults[1],
    "withdraw",
    "user",
  );

  addNativeEvents(
    nativeResults[2],
    "sent",
    "recipient",
  );

  addNativeEvents(
    nativeResults[3],
    "received",
    "sender",
  );

  /*
  |--------------------------------------------------------------------------
  | Normalize ERC-20 events
  |--------------------------------------------------------------------------
  */

  for (
    let tokenIndex = 0;
    tokenIndex < tokenAddresses.length;
    tokenIndex++
  ) {
    const token = tokenAddresses[tokenIndex];

    const asset = getTokenAsset(token);

    if (!asset) {
      continue;
    }

    const resultIndex = tokenIndex * 4;

    const tokenDeposits =
      tokenResults[resultIndex];

    const tokenWithdrawals =
      tokenResults[resultIndex + 1];

    const tokenSent =
      tokenResults[resultIndex + 2];

    const tokenReceived =
      tokenResults[resultIndex + 3];

    const addTokenEvents = (
      logs: readonly DecodedUserAccountLog[],
      type: AccountTransaction["type"],
      counterpartyKey: "sender" | "recipient" | "user",
    ) => {
      for (const log of logs) {
        if (
          !log.transactionHash ||
          log.blockNumber === null ||
          !log.args
        ) {
          continue;
        }

        const counterparty =
          counterpartyKey === "user"
            ? walletAddress
            : (log.args[counterpartyKey] as Address | undefined);

        const amount = log.args.amount as bigint | undefined;

        if (
          !counterparty ||
          amount === undefined
        ) {
          continue;
        }

        normalizedEvents.push({
          hash: log.transactionHash,
          blockNumber: log.blockNumber,
          type,
          asset,
          tokenAddress: token,
          counterparty,
          amount,
        });
      }
    };

    addTokenEvents(
      tokenDeposits,
      "tokenDeposit",
      "user",
    );

    addTokenEvents(
      tokenWithdrawals,
      "tokenWithdraw",
      "user",
    );

    addTokenEvents(
      tokenSent,
      "tokenSent",
      "recipient",
    );

    addTokenEvents(
      tokenReceived,
      "tokenReceived",
      "sender",
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Apply asset decimals
  |--------------------------------------------------------------------------
  */

  const transactions = normalizedEvents.map((event) => {
    const decimals = getAssetDecimals(
      event.asset,
      crdtDecimals,
    );

    return normalizeTransaction(
      event,
      decimals,
    );
  });

  /*
  |--------------------------------------------------------------------------
  | Fetch block timestamps
  |--------------------------------------------------------------------------
  */

  const uniqueBlockNumbers = [
    ...new Set(
      transactions.map((transaction) =>
        transaction.blockNumber.toString(),
      ),
    ),
  ].map(BigInt);

  const timestampEntries = await runWithConcurrency(
    uniqueBlockNumbers.map((blockNumber) => async () => {
      try {
        const block = await publicClient.getBlock({
          blockNumber,
        });

        return [
          blockNumber.toString(),
          Number(block.timestamp),
        ] as const;
      } catch (error) {
        console.error(
          `Failed to fetch timestamp for block ${blockNumber}:`,
          error,
        );

        return [
          blockNumber.toString(),
          0,
        ] as const;
      }
    }),

    LOG_BATCH_CONCURRENCY,
  );

  const timestamps = new Map(timestampEntries);

  for (const transaction of transactions) {
    transaction.timestamp =
      timestamps.get(
        transaction.blockNumber.toString(),
      ) ?? 0;
  }

  /*
  |--------------------------------------------------------------------------
  | Sort newest first
  |--------------------------------------------------------------------------
  */

  return transactions.sort((a, b) => {
    if (a.blockNumber > b.blockNumber) {
      return -1;
    }

    if (a.blockNumber < b.blockNumber) {
      return 1;
    }

    return 0;
  });
}