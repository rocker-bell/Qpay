
// import {
//   createPublicClient,
//   http,
//   parseAbiItem,
//   type Address,
// } from "viem";

// import { aevumTestnet } from "../lib/aevum";
// import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

// import {
//   MAX_LOG_BLOCK_SPAN,
//   MAX_HISTORY_LOOKBACK_BLOCKS,
//   LOG_BATCH_CONCURRENCY,
// } from "../constants/walletConstants";

// import type { AccountTransaction } from "../types/wallet.types";

// // ==========================================
// // PUBLIC HISTORY CLIENT
// // ==========================================

// const historyClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // ==========================================
// // CONTRACT EVENTS
// // ==========================================

// const DEPOSITED_EVENT = parseAbiItem(
//   "event Deposited(address indexed user, uint256 amount)"
// );

// const WITHDRAWN_EVENT = parseAbiItem(
//   "event Withdrawn(address indexed user, uint256 amount)"
// );

// const TRANSFERRED_EVENT = parseAbiItem(
//   "event Transferred(address indexed from, address indexed to, uint256 amount)"
// );

// // ==========================================
// // EVENT LOG TYPES
// // ==========================================

// type DepositLog = {
//   address: Address;
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type WithdrawalLog = {
//   address: Address;
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type TransferLog = {
//   address: Address;
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   args?: {
//     from?: Address;
//     to?: Address;
//     amount?: bigint;
//   };
// };

// // ==========================================
// // FETCH LOGS IN BLOCK CHUNKS
// // ==========================================

// async function fetchLogsInChunks(
//   buildQuery: (
//     start: bigint,
//     end: bigint
//   ) => Parameters<typeof historyClient.getLogs>[0],
//   fromBlock: bigint,
//   toBlock: bigint
// ) {
//   if (toBlock < fromBlock) return [];

//   const ranges: Array<{
//     start: bigint;
//     end: bigint;
//   }> = [];

//   for (
//     let start = fromBlock;
//     start <= toBlock;
//     start += MAX_LOG_BLOCK_SPAN + 1n
//   ) {
//     const end =
//       start + MAX_LOG_BLOCK_SPAN > toBlock
//         ? toBlock
//         : start + MAX_LOG_BLOCK_SPAN;

//     ranges.push({ start, end });
//   }

//   const results: Awaited<
//     ReturnType<typeof historyClient.getLogs>
//   > = [];

//   for (
//     let i = 0;
//     i < ranges.length;
//     i += LOG_BATCH_CONCURRENCY
//   ) {
//     const batch = ranges.slice(
//       i,
//       i + LOG_BATCH_CONCURRENCY
//     );

//     const batchLogs = await Promise.all(
//       batch.map(({ start, end }) =>
//         historyClient.getLogs(buildQuery(start, end))
//       )
//     );

//     for (const logs of batchLogs) {
//       results.push(...logs);
//     }
//   }

//   return results;
// }

// // ==========================================
// // GET WALLET TRANSACTION HISTORY
// // ==========================================

// export async function getWalletTransactionHistory(
//   walletAddress: Address
// ): Promise<AccountTransaction[]> {
//   const [accountInfo, latestBlock] = await Promise.all([
//     historyClient.readContract({
//       address: USER_ACCOUNT_ADDRESS,
//       abi: [
//         {
//           type: "function",
//           name: "getAccount",
//           stateMutability: "view",
//           inputs: [
//             {
//               name: "user",
//               type: "address",
//             },
//           ],
//           outputs: [
//             {
//               name: "userAddress",
//               type: "address",
//             },
//             {
//               name: "registered",
//               type: "bool",
//             },
//             {
//               name: "registeredAt",
//               type: "uint256",
//             },
//             {
//               name: "balance",
//               type: "uint256",
//             },
//             {
//               name: "transactions",
//               type: "uint256",
//             },
//           ],
//         },
//       ],
//       functionName: "getAccount",
//       args: [walletAddress],
//     }),

//     historyClient.getBlockNumber(),
//   ]);

//   if (accountInfo[4] === 0n) {
//     return [];
//   }

//   // ==========================================
//   // HISTORY LOOKBACK RANGE
//   // ==========================================

//   const fromBlock =
//     latestBlock > MAX_HISTORY_LOOKBACK_BLOCKS
//       ? latestBlock - MAX_HISTORY_LOOKBACK_BLOCKS
//       : 0n;

//   const toBlock = latestBlock;

//   // ==========================================
//   // FETCH ALL FOUR EVENT CATEGORIES
//   // ==========================================

//   const [
//     rawDepositLogs,
//     rawWithdrawalLogs,
//     rawSentLogs,
//     rawReceivedLogs,
//   ] = await Promise.all([
//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: DEPOSITED_EVENT,
//         args: {
//           user: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: WITHDRAWN_EVENT,
//         args: {
//           user: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: TRANSFERRED_EVENT,
//         args: {
//           from: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: TRANSFERRED_EVENT,
//         args: {
//           to: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),
//   ]);

//   // ==========================================
//   // NORMALIZE EVENT LOGS
//   // ==========================================

//   const depositLogs = rawDepositLogs as DepositLog[];
//   const withdrawalLogs = rawWithdrawalLogs as WithdrawalLog[];
//   const sentLogs = rawSentLogs as TransferLog[];
//   const receivedLogs = rawReceivedLogs as TransferLog[];

//   const history: AccountTransaction[] = [];

//   // ==========================================
//   // DEPOSITS
//   // ==========================================

//   for (const log of depositLogs) {
//     if (
//       log.args?.amount === undefined ||
//       log.blockNumber === null ||
//       !log.transactionHash
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "deposit",
//       counterparty: walletAddress,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // WITHDRAWALS
//   // ==========================================

//   for (const log of withdrawalLogs) {
//     if (
//       log.args?.amount === undefined ||
//       log.blockNumber === null ||
//       !log.transactionHash
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "withdraw",
//       counterparty: walletAddress,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // SENT TRANSFERS
//   // ==========================================

//   for (const log of sentLogs) {
//     if (
//       log.args?.amount === undefined ||
//       !log.args.to ||
//       log.blockNumber === null ||
//       !log.transactionHash
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "sent",
//       counterparty: log.args.to,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // RECEIVED TRANSFERS
//   // ==========================================

//   for (const log of receivedLogs) {
//     if (
//       log.args?.amount === undefined ||
//       !log.args.from ||
//       log.blockNumber === null ||
//       !log.transactionHash
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "received",
//       counterparty: log.args.from,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // SORT NEWEST FIRST
//   // ==========================================

//   history.sort((a, b) => {
//     if (a.blockNumber > b.blockNumber) return -1;
//     if (a.blockNumber < b.blockNumber) return 1;
//     return 0;
//   });

//   // ==========================================
//   // GET UNIQUE BLOCK NUMBERS
//   // ==========================================

//   const uniqueBlocks = [
//     ...new Set(
//       history.map((tx) => tx.blockNumber.toString())
//     ),
//   ];

//   const blockTimestamps = new Map<string, number>();

//   // ==========================================
//   // FETCH BLOCK TIMESTAMPS IN BATCHES
//   // ==========================================

//   for (
//     let i = 0;
//     i < uniqueBlocks.length;
//     i += LOG_BATCH_CONCURRENCY
//   ) {
//     const batch = uniqueBlocks.slice(
//       i,
//       i + LOG_BATCH_CONCURRENCY
//     );

//     await Promise.all(
//       batch.map(async (blockNumber) => {
//         try {
//           const block = await historyClient.getBlock({
//             blockNumber: BigInt(blockNumber),
//           });

//           blockTimestamps.set(
//             blockNumber,
//             Number(block.timestamp)
//           );
//         } catch {
//           blockTimestamps.set(blockNumber, 0);
//         }
//       })
//     );
//   }

//   // ==========================================
//   // RETURN COMPLETE TRANSACTION HISTORY
//   // ==========================================

//   return history.map((tx) => ({
//     ...tx,
//     timestamp:
//       blockTimestamps.get(
//         tx.blockNumber.toString()
//       ) ?? 0,
//   }));
// }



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
  MAX_HISTORY_LOOKBACK_BLOCKS,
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
|
| The event queries are constructed by the caller.
| The cast is only used at the Viem typing boundary because
| the generic getLogs helper cannot retain the decoded event ABI.
|
*/

async function getLogsInChunks(
  fromBlock: bigint,
  toBlock: bigint,
  query: (from: bigint, to: bigint) => unknown,
): Promise<DecodedUserAccountLog[]> {
  const logs: DecodedUserAccountLog[] = [];

  const chunkSize = BigInt(MAX_LOG_BLOCK_SPAN);

  if (chunkSize <= 0n) {
    throw new Error("MAX_LOG_BLOCK_SPAN must be greater than zero.");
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

export async function getWalletTransactionHistory(
  walletAddress: Address,
): Promise<AccountTransaction[]> {
  const [latestBlock, crdtDecimals] = await Promise.all([
    publicClient.getBlockNumber(),
    getTokenDecimals(),
  ]);

  const lookback = BigInt(
    MAX_HISTORY_LOOKBACK_BLOCKS,
  );

  const fromBlock =
    latestBlock > lookback
      ? latestBlock - lookback
      : 0n;

  const toBlock = latestBlock;

  const user = walletAddress;

  const tokenAddresses: Address[] = [
    CREDIT_TOKEN_ADDRESS,
    TUSD8_ADDRESS,
  ];

  /*
  |--------------------------------------------------------------------------
  | Native QPAY queries
  |--------------------------------------------------------------------------
  |
  | 0: Deposited
  | 1: Withdrawn
  | 2: Transferred (sent)
  | 3: Transferred (received)
  |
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
  |
  | Four queries per token:
  | 0: TokenDeposited
  | 1: TokenWithdrawn
  | 2: TokenTransferred (sent)
  | 3: TokenTransferred (received)
  |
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
  |
  | Each unique block is fetched once, avoiding duplicate RPC calls.
  |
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
      const block = await publicClient.getBlock({
        blockNumber,
      });

      return [
        blockNumber.toString(),
        Number(block.timestamp),
      ] as const;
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





// import {
//   createPublicClient,
//   http,
//   parseAbiItem,
//   type Address,
//   type Log,
// } from "viem";

// import { aevumTestnet } from "../lib/aevum";
// import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

// import {
//   MAX_LOG_BLOCK_SPAN,
//   MAX_HISTORY_LOOKBACK_BLOCKS,
//   LOG_BATCH_CONCURRENCY,
// } from "../constants/walletConstants";

// import type { AccountTransaction } from "../types/wallet.types";

// // ==========================================
// // PUBLIC HISTORY CLIENT
// // ==========================================

// const historyClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // ==========================================
// // CONTRACT EVENTS
// // ==========================================

// const DEPOSITED_EVENT = parseAbiItem(
//   "event Deposited(address indexed user, uint256 amount)"
// );

// const WITHDRAWN_EVENT = parseAbiItem(
//   "event Withdrawn(address indexed user, uint256 amount)"
// );

// const TRANSFERRED_EVENT = parseAbiItem(
//   "event Transferred(address indexed from, address indexed to, uint256 amount)"
// );

// // ==========================================
// // EVENT LOG TYPES
// // ==========================================

// type DepositLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type WithdrawalLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type TransferLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     from?: Address;
//     to?: Address;
//     amount?: bigint;
//   };
// };

// // ==========================================
// // FETCH LOGS IN BLOCK CHUNKS
// // ==========================================

// type LogQuery = Parameters<typeof historyClient.getLogs>[0];

// async function fetchLogsInChunks(
//   buildQuery: (
//     start: bigint,
//     end: bigint
//   ) => LogQuery,
//   fromBlock: bigint,
//   toBlock: bigint
// ): Promise<Log[]> {
//   if (toBlock < fromBlock) {
//     return [];
//   }

//   const ranges: Array<{
//     start: bigint;
//     end: bigint;
//   }> = [];

//   for (
//     let start = fromBlock;
//     start <= toBlock;
//     start += MAX_LOG_BLOCK_SPAN + 1n
//   ) {
//     const end =
//       start + MAX_LOG_BLOCK_SPAN > toBlock
//         ? toBlock
//         : start + MAX_LOG_BLOCK_SPAN;

//     ranges.push({ start, end });
//   }

//   const results: Log[] = [];

//   const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

//   for (
//     let i = 0;
//     i < ranges.length;
//     i += concurrency
//   ) {
//     const batch = ranges.slice(i, i + concurrency);

//     const batchLogs = await Promise.all(
//       batch.map(({ start, end }) =>
//         historyClient.getLogs(
//           buildQuery(start, end) as never
//         )
//       )
//     );

//     for (const logs of batchLogs) {
//       results.push(...(logs as Log[]));
//     }
//   }

//   return results;
// }

// // ==========================================
// // TRANSACTION DEDUPLICATION
// // ==========================================

// function getLogKey(log: {
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   blockNumber: bigint | null;
// }): string {
//   return [
//     log.transactionHash ?? "unknown",
//     log.logIndex ?? "unknown",
//     log.blockNumber?.toString() ?? "unknown",
//   ].join(":");
// }

// // ==========================================
// // GET WALLET TRANSACTION HISTORY
// // ==========================================

// export async function getWalletTransactionHistory(
//   walletAddress: Address
// ): Promise<AccountTransaction[]> {
//   // ==========================================
//   // GET LATEST BLOCK
//   // ==========================================

//   const latestBlock = await historyClient.getBlockNumber();

//   // ==========================================
//   // HISTORY LOOKBACK RANGE
//   // ==========================================

//   const fromBlock =
//     latestBlock > MAX_HISTORY_LOOKBACK_BLOCKS
//       ? latestBlock - MAX_HISTORY_LOOKBACK_BLOCKS
//       : 0n;

//   const toBlock = latestBlock;

//   // ==========================================
//   // FETCH ALL EVENT CATEGORIES
//   // ==========================================

//   const [
//     rawDepositLogs,
//     rawWithdrawalLogs,
//     rawSentLogs,
//     rawReceivedLogs,
//   ] = await Promise.all([
//     // DEPOSITS
//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: DEPOSITED_EVENT,
//         args: {
//           user: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     // WITHDRAWALS
//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: WITHDRAWN_EVENT,
//         args: {
//           user: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     // SENT TRANSFERS
//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: TRANSFERRED_EVENT,
//         args: {
//           from: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),

//     // RECEIVED TRANSFERS
//     fetchLogsInChunks(
//       (start, end) => ({
//         address: USER_ACCOUNT_ADDRESS,
//         event: TRANSFERRED_EVENT,
//         args: {
//           to: walletAddress,
//         },
//         fromBlock: start,
//         toBlock: end,
//       }),
//       fromBlock,
//       toBlock
//     ),
//   ]);

//   // ==========================================
//   // NORMALIZE EVENT LOGS
//   // ==========================================

//   const depositLogs = rawDepositLogs as unknown as DepositLog[];
//   const withdrawalLogs = rawWithdrawalLogs as unknown as WithdrawalLog[];
//   const sentLogs = rawSentLogs as unknown as TransferLog[];
//   const receivedLogs = rawReceivedLogs as unknown as TransferLog[];

//   const history: AccountTransaction[] = [];

//   // Prevent duplicate events, especially self-transfers.
//   const processedLogs = new Set<string>();

//   function isDuplicate(log: {
//     transactionHash: `0x${string}` | null;
//     logIndex: number | null;
//     blockNumber: bigint | null;
//   }): boolean {
//     const key = getLogKey(log);

//     if (processedLogs.has(key)) {
//       return true;
//     }

//     processedLogs.add(key);
//     return false;
//   }

//   // ==========================================
//   // DEPOSITS
//   // ==========================================

//   for (const log of depositLogs) {
//     if (
//       log.args?.amount === undefined ||
//       log.blockNumber === null ||
//       !log.transactionHash ||
//       isDuplicate(log)
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "deposit",
//       counterparty: walletAddress,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // WITHDRAWALS
//   // ==========================================

//   for (const log of withdrawalLogs) {
//     if (
//       log.args?.amount === undefined ||
//       log.blockNumber === null ||
//       !log.transactionHash ||
//       isDuplicate(log)
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "withdraw",
//       counterparty: walletAddress,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // SENT TRANSFERS
//   // ==========================================

//   for (const log of sentLogs) {
//     if (
//       log.args?.amount === undefined ||
//       !log.args.to ||
//       log.blockNumber === null ||
//       !log.transactionHash ||
//       isDuplicate(log)
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "sent",
//       counterparty: log.args.to,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // RECEIVED TRANSFERS
//   // ==========================================

//   for (const log of receivedLogs) {
//     if (
//       log.args?.amount === undefined ||
//       !log.args.from ||
//       log.blockNumber === null ||
//       !log.transactionHash ||
//       isDuplicate(log)
//     ) {
//       continue;
//     }

//     history.push({
//       hash: log.transactionHash,
//       type: "received",
//       counterparty: log.args.from,
//       amount: log.args.amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//   }

//   // ==========================================
//   // SORT NEWEST FIRST
//   // ==========================================

//   history.sort((a, b) => {
//     if (a.blockNumber > b.blockNumber) return -1;
//     if (a.blockNumber < b.blockNumber) return 1;
//     return 0;
//   });

//   // ==========================================
//   // GET UNIQUE BLOCK NUMBERS
//   // ==========================================

//   const uniqueBlocks = [
//     ...new Set(
//       history.map((tx) => tx.blockNumber.toString())
//     ),
//   ];

//   const blockTimestamps = new Map<string, number>();

//   // ==========================================
//   // FETCH BLOCK TIMESTAMPS IN BATCHES
//   // ==========================================

//   const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

//   for (
//     let i = 0;
//     i < uniqueBlocks.length;
//     i += concurrency
//   ) {
//     const batch = uniqueBlocks.slice(
//       i,
//       i + concurrency
//     );

//     await Promise.all(
//       batch.map(async (blockNumber) => {
//         try {
//           const block = await historyClient.getBlock({
//             blockNumber: BigInt(blockNumber),
//           });

//           blockTimestamps.set(
//             blockNumber,
//             Number(block.timestamp)
//           );
//         } catch (error) {
//           console.error(
//             `Failed to fetch block ${blockNumber}:`,
//             error
//           );

//           blockTimestamps.set(blockNumber, 0);
//         }
//       })
//     );
//   }

//   // ==========================================
//   // RETURN TRANSACTION HISTORY
//   // ==========================================

//   return history.map((tx) => ({
//     ...tx,
//     timestamp:
//       blockTimestamps.get(
//         tx.blockNumber.toString()
//       ) ?? 0,
//   }));
// }



// import {
//   createPublicClient,
//   http,
//   parseAbiItem,
//   type Address,
//   type Log,
// } from "viem";

// import { aevumTestnet } from "../lib/aevum";
// import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

// import {
//   MAX_LOG_BLOCK_SPAN,
//   LOG_BATCH_CONCURRENCY,
// } from "../constants/walletConstants";

// import type { AccountTransaction } from "../types/wallet.types";

// const historyClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // Contract events
// const DEPOSITED_EVENT = parseAbiItem(
//   "event Deposited(address indexed user, uint256 amount)"
// );

// const WITHDRAWN_EVENT = parseAbiItem(
//   "event Withdrawn(address indexed user, uint256 amount)"
// );

// const TRANSFERRED_EVENT = parseAbiItem(
//   "event Transferred(address indexed from, address indexed to, uint256 amount)"
// );

// // Retrieve logs in chunks to respect RPC provider limits.
// async function fetchLogs(
//   event: typeof DEPOSITED_EVENT | typeof WITHDRAWN_EVENT | typeof TRANSFERRED_EVENT,
//   args: Record<string, Address>,
//   fromBlock: bigint,
//   toBlock: bigint
// ): Promise<Log[]> {
//   const logs: Log[] = [];
//   const span = MAX_LOG_BLOCK_SPAN + 1n;
//   const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

//   const ranges: { start: bigint; end: bigint }[] = [];

//   for (let start = fromBlock; start <= toBlock; start += span) {
//     ranges.push({
//       start,
//       end: start + MAX_LOG_BLOCK_SPAN > toBlock
//         ? toBlock
//         : start + MAX_LOG_BLOCK_SPAN,
//     });
//   }

//   for (let i = 0; i < ranges.length; i += concurrency) {
//     const batch = ranges.slice(i, i + concurrency);

//     const results = await Promise.all(
//       batch.map(({ start, end }) =>
//         historyClient.getLogs({
//           address: USER_ACCOUNT_ADDRESS,
//           event,
//           args,
//           fromBlock: start,
//           toBlock: end,
//         } as never)
//       )
//     );

//     results.forEach((result) => logs.push(...(result as Log[])));
//   }
//   console.log(`logs ${logs}`)
//   return logs;
 
// }

// export async function getWalletTransactionHistory(
//   walletAddress: Address
// ): Promise<AccountTransaction[]> {
//   const latestBlock = await historyClient.getBlockNumber();

//   // Start from the beginning of the blockchain history.
//   const fromBlock = 0n;

//   // Fetch all events concerning this wallet.
//   const [deposits, withdrawals, sent, received] = await Promise.all([
//     fetchLogs(
//       DEPOSITED_EVENT,
//       { user: walletAddress },
//       fromBlock,
//       latestBlock
//     ),

//     fetchLogs(
//       WITHDRAWN_EVENT,
//       { user: walletAddress },
//       fromBlock,
//       latestBlock
//     ),

//     fetchLogs(
//       TRANSFERRED_EVENT,
//       { from: walletAddress },
//       fromBlock,
//       latestBlock
//     ),

//     fetchLogs(
//       TRANSFERRED_EVENT,
//       { to: walletAddress },
//       fromBlock,
//       latestBlock
//     ),
//   ]);

//   const transactions: AccountTransaction[] = [];
//   const processed = new Set<string>();

//   function addTransaction(
//     log: Log,
//     type: AccountTransaction["type"],
//     counterparty: Address,
//     amount: bigint
//   ) {
//     if (!log.blockNumber || !log.transactionHash) return;

//     const key = `${log.transactionHash}-${log.logIndex}`;

//     if (processed.has(key)) return;
//     processed.add(key);

//     transactions.push({
//       hash: log.transactionHash,
//       type,
//       counterparty,
//       amount,
//       timestamp: 0,
//       blockNumber: log.blockNumber,
//     });
//     console.log(`transactions ${transactions}`)
//   }

//   // Deposits
//   for (const log of deposits as any[]) {
//     if (log.args?.amount !== undefined) {
//       addTransaction(
//         log,
//         "deposit",
//         walletAddress,
//         log.args.amount
//       );
//     }
//   }

//   // Withdrawals
//   for (const log of withdrawals as any[]) {
//     if (log.args?.amount !== undefined) {
//       addTransaction(
//         log,
//         "withdraw",
//         walletAddress,
//         log.args.amount
//       );
//     }
//   }

//   // Sent transfers
//   for (const log of sent as any[]) {
//     if (log.args?.to && log.args?.amount !== undefined) {
//       addTransaction(
//         log,
//         "sent",
//         log.args.to,
//         log.args.amount
//       );
//     }
//   }

//   // Received transfers
//   for (const log of received as any[]) {
//     if (log.args?.from && log.args?.amount !== undefined) {
//       addTransaction(
//         log,
//         "received",
//         log.args.from,
//         log.args.amount
//       );
//     }
//   }

//   // Newest transactions first
//   transactions.sort((a, b) => {
//     if (a.blockNumber > b.blockNumber) return -1;
//     if (a.blockNumber < b.blockNumber) return 1;
//     return 0;
//   });

//   // Fetch timestamps for transaction blocks
//   const uniqueBlocks = [
//     ...new Set(transactions.map((tx) => tx.blockNumber.toString())),
//   ];

//   const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

//   for (let i = 0; i < uniqueBlocks.length; i += concurrency) {
//     const batch = uniqueBlocks.slice(i, i + concurrency);

//     await Promise.all(
//       batch.map(async (blockNumber) => {
//         try {
//           const block = await historyClient.getBlock({
//             blockNumber: BigInt(blockNumber),
//           });

//           const timestamp = Number(block.timestamp);

//           transactions
//             .filter((tx) => tx.blockNumber.toString() === blockNumber)
//             .forEach((tx) => {
//               tx.timestamp = timestamp;
//             });
//         } catch (error) {
//           console.error("Failed to retrieve block timestamp:", error);
//         }
//       })
//     );
//   }

//   return transactions;
// }



// import {
//   createPublicClient,
//   http,
//   parseAbiItem,
//   type Address,
//   type Log,
// } from "viem";

// import { aevumTestnet } from "../lib/aevum";
// import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

// import {
//   MAX_LOG_BLOCK_SPAN,
//   LOG_BATCH_CONCURRENCY,
// } from "../constants/walletConstants";

// import type { AccountTransaction } from "../types/wallet.types";

// // ==========================================
// // PUBLIC HISTORY CLIENT
// // ==========================================

// const historyClient = createPublicClient({
//   chain: aevumTestnet,
//   transport: http(),
// });

// // ==========================================
// // HISTORY CONFIGURATION
// // ==========================================

// // IMPORTANT:
// // Replace 0n with the actual UserAccount deployment block
// // when you know it.
// //
// // This scans all available blocks from the beginning
// // of the chain when set to 0n.

// const HISTORY_START_BLOCK = 0n;

// // ==========================================
// // CONTRACT EVENTS
// // ==========================================

// const DEPOSITED_EVENT = parseAbiItem(
//   "event Deposited(address indexed user, uint256 amount)"
// );

// const WITHDRAWN_EVENT = parseAbiItem(
//   "event Withdrawn(address indexed user, uint256 amount)"
// );

// const TRANSFERRED_EVENT = parseAbiItem(
//   "event Transferred(address indexed from, address indexed to, uint256 amount)"
// );

// // ==========================================
// // EVENT LOG TYPES
// // ==========================================

// type DepositLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type WithdrawalLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     user?: Address;
//     amount?: bigint;
//   };
// };

// type TransferLog = {
//   blockNumber: bigint | null;
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   args?: {
//     from?: Address;
//     to?: Address;
//     amount?: bigint;
//   };
// };

// // Internal transaction type used for sorting.
// // logIndex is removed before returning the history.

// type HistoryEntry = AccountTransaction & {
//   logIndex: number;
// };

// // ==========================================
// // FETCH LOGS IN BLOCK CHUNKS
// // ==========================================

// type LogQuery = Parameters<typeof historyClient.getLogs>[0];

// async function fetchLogsInChunks(
//   buildQuery: (
//     start: bigint,
//     end: bigint
//   ) => LogQuery,
//   fromBlock: bigint,
//   toBlock: bigint
// ): Promise<Log[]> {
//   if (toBlock < fromBlock) {
//     return [];
//   }

//   const blockSpan = MAX_LOG_BLOCK_SPAN;

//   if (blockSpan <= 0n) {
//     throw new Error("MAX_LOG_BLOCK_SPAN must be greater than zero.");
//   }

//   const concurrency = Math.max(
//     1,
//     LOG_BATCH_CONCURRENCY
//   );

//   const ranges: Array<{
//     start: bigint;
//     end: bigint;
//   }> = [];

//   // Split the history into smaller block ranges.

//   for (
//     let start = fromBlock;
//     start <= toBlock;
//     start += blockSpan + 1n
//   ) {
//     const end =
//       start + blockSpan > toBlock
//         ? toBlock
//         : start + blockSpan;

//     ranges.push({
//       start,
//       end,
//     });
//   }

//   const results: Log[] = [];

//   // Process ranges in controlled batches.

//   for (
//     let i = 0;
//     i < ranges.length;
//     i += concurrency
//   ) {
//     const batch = ranges.slice(
//       i,
//       i + concurrency
//     );

//     const batchResults = await Promise.all(
//       batch.map(({ start, end }) =>
//         historyClient.getLogs(
//           buildQuery(start, end) as never
//         )
//       )
//     );

//     for (const logs of batchResults) {
//       results.push(...(logs as Log[]));
//     }
//   }

//   return results;
// }

// // ==========================================
// // LOG DEDUPLICATION
// // ==========================================

// function getLogKey(log: {
//   transactionHash: `0x${string}` | null;
//   logIndex: number | null;
//   blockNumber: bigint | null;
// }): string {
//   return [
//     log.transactionHash ?? "unknown",
//     log.logIndex ?? "unknown",
//     log.blockNumber?.toString() ?? "unknown",
//   ].join(":");
// }

// // ==========================================
// // GET WALLET TRANSACTION HISTORY
// // ==========================================

// export async function getWalletTransactionHistory(
//   walletAddress: Address
// ): Promise<AccountTransaction[]> {
//   try {
//     // ==========================================
//     // GET LATEST BLOCK
//     // ==========================================

//     const latestBlock =
//       await historyClient.getBlockNumber();

//     const fromBlock = HISTORY_START_BLOCK;
//     const toBlock = latestBlock;

//     if (fromBlock > toBlock) {
//       return [];
//     }

//     // ==========================================
//     // FETCH ALL EVENT CATEGORIES
//     // ==========================================

//     const [
//       rawDepositLogs,
//       rawWithdrawalLogs,
//       rawSentLogs,
//       rawReceivedLogs,
//     ] = await Promise.all([
//       // ----------------------------------------
//       // DEPOSITS
//       // ----------------------------------------

//       fetchLogsInChunks(
//         (start, end) => ({
//           address: USER_ACCOUNT_ADDRESS,
//           event: DEPOSITED_EVENT,
//           args: {
//             user: walletAddress,
//           },
//           fromBlock: start,
//           toBlock: end,
//         }),
//         fromBlock,
//         toBlock
//       ),

//       // ----------------------------------------
//       // WITHDRAWALS
//       // ----------------------------------------

//       fetchLogsInChunks(
//         (start, end) => ({
//           address: USER_ACCOUNT_ADDRESS,
//           event: WITHDRAWN_EVENT,
//           args: {
//             user: walletAddress,
//           },
//           fromBlock: start,
//           toBlock: end,
//         }),
//         fromBlock,
//         toBlock
//       ),

//       // ----------------------------------------
//       // SENT TRANSFERS
//       // ----------------------------------------

//       fetchLogsInChunks(
//         (start, end) => ({
//           address: USER_ACCOUNT_ADDRESS,
//           event: TRANSFERRED_EVENT,
//           args: {
//             from: walletAddress,
//           },
//           fromBlock: start,
//           toBlock: end,
//         }),
//         fromBlock,
//         toBlock
//       ),

//       // ----------------------------------------
//       // RECEIVED TRANSFERS
//       // ----------------------------------------

//       fetchLogsInChunks(
//         (start, end) => ({
//           address: USER_ACCOUNT_ADDRESS,
//           event: TRANSFERRED_EVENT,
//           args: {
//             to: walletAddress,
//           },
//           fromBlock: start,
//           toBlock: end,
//         }),
//         fromBlock,
//         toBlock
//       ),
//     ]);

//     // ==========================================
//     // NORMALIZE EVENT LOGS
//     // ==========================================

//     const depositLogs =
//       rawDepositLogs as unknown as DepositLog[];

//     const withdrawalLogs =
//       rawWithdrawalLogs as unknown as WithdrawalLog[];

//     const sentLogs =
//       rawSentLogs as unknown as TransferLog[];

//     const receivedLogs =
//       rawReceivedLogs as unknown as TransferLog[];

//     const history: HistoryEntry[] = [];

//     // ==========================================
//     // PREVENT DUPLICATE EVENTS
//     // ==========================================

//     const processedLogs = new Set<string>();

//     function isDuplicate(log: {
//       transactionHash: `0x${string}` | null;
//       logIndex: number | null;
//       blockNumber: bigint | null;
//     }): boolean {
//       const key = getLogKey(log);

//       if (processedLogs.has(key)) {
//         return true;
//       }

//       processedLogs.add(key);

//       return false;
//     }

//     // ==========================================
//     // DEPOSITS
//     // ==========================================

//     for (const log of depositLogs) {
//       if (
//         log.args?.amount === undefined ||
//         log.blockNumber === null ||
//         !log.transactionHash ||
//         log.logIndex === null ||
//         isDuplicate(log)
//       ) {
//         continue;
//       }

//       history.push({
//         hash: log.transactionHash,
//         type: "deposit",
//         counterparty: walletAddress,
//         amount: log.args.amount,
//         timestamp: 0,
//         blockNumber: log.blockNumber,
//         logIndex: log.logIndex,
//       });
//     }

//     // ==========================================
//     // WITHDRAWALS
//     // ==========================================

//     for (const log of withdrawalLogs) {
//       if (
//         log.args?.amount === undefined ||
//         log.blockNumber === null ||
//         !log.transactionHash ||
//         log.logIndex === null ||
//         isDuplicate(log)
//       ) {
//         continue;
//       }

//       history.push({
//         hash: log.transactionHash,
//         type: "withdraw",
//         counterparty: walletAddress,
//         amount: log.args.amount,
//         timestamp: 0,
//         blockNumber: log.blockNumber,
//         logIndex: log.logIndex,
//       });
//     }

//     // ==========================================
//     // SENT TRANSFERS
//     // ==========================================

//     for (const log of sentLogs) {
//       if (
//         log.args?.amount === undefined ||
//         !log.args.to ||
//         log.blockNumber === null ||
//         !log.transactionHash ||
//         log.logIndex === null ||
//         isDuplicate(log)
//       ) {
//         continue;
//       }

//       history.push({
//         hash: log.transactionHash,
//         type: "sent",
//         counterparty: log.args.to,
//         amount: log.args.amount,
//         timestamp: 0,
//         blockNumber: log.blockNumber,
//         logIndex: log.logIndex,
//       });
//     }

//     // ==========================================
//     // RECEIVED TRANSFERS
//     // ==========================================

//     for (const log of receivedLogs) {
//       if (
//         log.args?.amount === undefined ||
//         !log.args.from ||
//         log.blockNumber === null ||
//         !log.transactionHash ||
//         log.logIndex === null ||
//         isDuplicate(log)
//       ) {
//         continue;
//       }

//       history.push({
//         hash: log.transactionHash,
//         type: "received",
//         counterparty: log.args.from,
//         amount: log.args.amount,
//         timestamp: 0,
//         blockNumber: log.blockNumber,
//         logIndex: log.logIndex,
//       });
//     }

//     // ==========================================
//     // SORT NEWEST FIRST
//     // ==========================================

//     history.sort((a, b) => {
//       if (a.blockNumber > b.blockNumber) {
//         return -1;
//       }

//       if (a.blockNumber < b.blockNumber) {
//         return 1;
//       }

//       return b.logIndex - a.logIndex;
//     });

//     // ==========================================
//     // GET UNIQUE BLOCK NUMBERS
//     // ==========================================

//     const uniqueBlocks = [
//       ...new Set(
//         history.map((tx) =>
//           tx.blockNumber.toString()
//         )
//       ),
//     ];

//     const blockTimestamps = new Map<
//       string,
//       number
//     >();

//     // ==========================================
//     // FETCH BLOCK TIMESTAMPS
//     // ==========================================

//     const concurrency = Math.max(
//       1,
//       LOG_BATCH_CONCURRENCY
//     );

//     for (
//       let i = 0;
//       i < uniqueBlocks.length;
//       i += concurrency
//     ) {
//       const batch = uniqueBlocks.slice(
//         i,
//         i + concurrency
//       );

//       await Promise.all(
//         batch.map(async (blockNumber) => {
//           try {
//             const block = await historyClient.getBlock({
//               blockNumber: BigInt(blockNumber),
//             });

//             blockTimestamps.set(
//               blockNumber,
//               Number(block.timestamp)
//             );
//           } catch (error) {
//             console.error(
//               `Failed to fetch block ${blockNumber}:`,
//               error
//             );

//             blockTimestamps.set(
//               blockNumber,
//               0
//             );
//           }
//         })
//       );
//     }

//     // ==========================================
//     // RETURN COMPLETE HISTORY
//     // ==========================================

//     return history.map(
//       ({ logIndex, ...tx }) => ({
//         ...tx,
//         timestamp:
//           blockTimestamps.get(
//             tx.blockNumber.toString()
//           ) ?? 0,
//       })
//     );

//   } catch (error) {
//     console.error(
//       "Failed to fetch wallet transaction history:",
//       error
//     );

//     throw error;
//   }
// }
