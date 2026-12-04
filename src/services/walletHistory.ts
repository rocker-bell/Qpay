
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
  parseAbiItem,
  type Address,
  type Log,
} from "viem";

import { aevumTestnet } from "../lib/aevum";
import { USER_ACCOUNT_ADDRESS } from "../lib/aevum/userAccount";

import {
  MAX_LOG_BLOCK_SPAN,
  MAX_HISTORY_LOOKBACK_BLOCKS,
  LOG_BATCH_CONCURRENCY,
} from "../constants/walletConstants";

import type { AccountTransaction } from "../types/wallet.types";

// ==========================================
// PUBLIC HISTORY CLIENT
// ==========================================

const historyClient = createPublicClient({
  chain: aevumTestnet,
  transport: http(),
});

// ==========================================
// CONTRACT EVENTS
// ==========================================

const DEPOSITED_EVENT = parseAbiItem(
  "event Deposited(address indexed user, uint256 amount)"
);

const WITHDRAWN_EVENT = parseAbiItem(
  "event Withdrawn(address indexed user, uint256 amount)"
);

const TRANSFERRED_EVENT = parseAbiItem(
  "event Transferred(address indexed from, address indexed to, uint256 amount)"
);

// ==========================================
// EVENT LOG TYPES
// ==========================================

type DepositLog = {
  blockNumber: bigint | null;
  transactionHash: `0x${string}` | null;
  logIndex: number | null;
  args?: {
    user?: Address;
    amount?: bigint;
  };
};

type WithdrawalLog = {
  blockNumber: bigint | null;
  transactionHash: `0x${string}` | null;
  logIndex: number | null;
  args?: {
    user?: Address;
    amount?: bigint;
  };
};

type TransferLog = {
  blockNumber: bigint | null;
  transactionHash: `0x${string}` | null;
  logIndex: number | null;
  args?: {
    from?: Address;
    to?: Address;
    amount?: bigint;
  };
};

// ==========================================
// FETCH LOGS IN BLOCK CHUNKS
// ==========================================

type LogQuery = Parameters<typeof historyClient.getLogs>[0];

async function fetchLogsInChunks(
  buildQuery: (
    start: bigint,
    end: bigint
  ) => LogQuery,
  fromBlock: bigint,
  toBlock: bigint
): Promise<Log[]> {
  if (toBlock < fromBlock) {
    return [];
  }

  const ranges: Array<{
    start: bigint;
    end: bigint;
  }> = [];

  for (
    let start = fromBlock;
    start <= toBlock;
    start += MAX_LOG_BLOCK_SPAN + 1n
  ) {
    const end =
      start + MAX_LOG_BLOCK_SPAN > toBlock
        ? toBlock
        : start + MAX_LOG_BLOCK_SPAN;

    ranges.push({ start, end });
  }

  const results: Log[] = [];

  const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

  for (
    let i = 0;
    i < ranges.length;
    i += concurrency
  ) {
    const batch = ranges.slice(i, i + concurrency);

    const batchLogs = await Promise.all(
      batch.map(({ start, end }) =>
        historyClient.getLogs(
          buildQuery(start, end) as never
        )
      )
    );

    for (const logs of batchLogs) {
      results.push(...(logs as Log[]));
    }
  }

  return results;
}

// ==========================================
// TRANSACTION DEDUPLICATION
// ==========================================

function getLogKey(log: {
  transactionHash: `0x${string}` | null;
  logIndex: number | null;
  blockNumber: bigint | null;
}): string {
  return [
    log.transactionHash ?? "unknown",
    log.logIndex ?? "unknown",
    log.blockNumber?.toString() ?? "unknown",
  ].join(":");
}

// ==========================================
// GET WALLET TRANSACTION HISTORY
// ==========================================

export async function getWalletTransactionHistory(
  walletAddress: Address
): Promise<AccountTransaction[]> {
  // ==========================================
  // GET LATEST BLOCK
  // ==========================================

  const latestBlock = await historyClient.getBlockNumber();

  // ==========================================
  // HISTORY LOOKBACK RANGE
  // ==========================================

  const fromBlock =
    latestBlock > MAX_HISTORY_LOOKBACK_BLOCKS
      ? latestBlock - MAX_HISTORY_LOOKBACK_BLOCKS
      : 0n;

  const toBlock = latestBlock;

  // ==========================================
  // FETCH ALL EVENT CATEGORIES
  // ==========================================

  const [
    rawDepositLogs,
    rawWithdrawalLogs,
    rawSentLogs,
    rawReceivedLogs,
  ] = await Promise.all([
    // DEPOSITS
    fetchLogsInChunks(
      (start, end) => ({
        address: USER_ACCOUNT_ADDRESS,
        event: DEPOSITED_EVENT,
        args: {
          user: walletAddress,
        },
        fromBlock: start,
        toBlock: end,
      }),
      fromBlock,
      toBlock
    ),

    // WITHDRAWALS
    fetchLogsInChunks(
      (start, end) => ({
        address: USER_ACCOUNT_ADDRESS,
        event: WITHDRAWN_EVENT,
        args: {
          user: walletAddress,
        },
        fromBlock: start,
        toBlock: end,
      }),
      fromBlock,
      toBlock
    ),

    // SENT TRANSFERS
    fetchLogsInChunks(
      (start, end) => ({
        address: USER_ACCOUNT_ADDRESS,
        event: TRANSFERRED_EVENT,
        args: {
          from: walletAddress,
        },
        fromBlock: start,
        toBlock: end,
      }),
      fromBlock,
      toBlock
    ),

    // RECEIVED TRANSFERS
    fetchLogsInChunks(
      (start, end) => ({
        address: USER_ACCOUNT_ADDRESS,
        event: TRANSFERRED_EVENT,
        args: {
          to: walletAddress,
        },
        fromBlock: start,
        toBlock: end,
      }),
      fromBlock,
      toBlock
    ),
  ]);

  // ==========================================
  // NORMALIZE EVENT LOGS
  // ==========================================

  const depositLogs = rawDepositLogs as unknown as DepositLog[];
  const withdrawalLogs = rawWithdrawalLogs as unknown as WithdrawalLog[];
  const sentLogs = rawSentLogs as unknown as TransferLog[];
  const receivedLogs = rawReceivedLogs as unknown as TransferLog[];

  const history: AccountTransaction[] = [];

  // Prevent duplicate events, especially self-transfers.
  const processedLogs = new Set<string>();

  function isDuplicate(log: {
    transactionHash: `0x${string}` | null;
    logIndex: number | null;
    blockNumber: bigint | null;
  }): boolean {
    const key = getLogKey(log);

    if (processedLogs.has(key)) {
      return true;
    }

    processedLogs.add(key);
    return false;
  }

  // ==========================================
  // DEPOSITS
  // ==========================================

  for (const log of depositLogs) {
    if (
      log.args?.amount === undefined ||
      log.blockNumber === null ||
      !log.transactionHash ||
      isDuplicate(log)
    ) {
      continue;
    }

    history.push({
      hash: log.transactionHash,
      type: "deposit",
      counterparty: walletAddress,
      amount: log.args.amount,
      timestamp: 0,
      blockNumber: log.blockNumber,
    });
  }

  // ==========================================
  // WITHDRAWALS
  // ==========================================

  for (const log of withdrawalLogs) {
    if (
      log.args?.amount === undefined ||
      log.blockNumber === null ||
      !log.transactionHash ||
      isDuplicate(log)
    ) {
      continue;
    }

    history.push({
      hash: log.transactionHash,
      type: "withdraw",
      counterparty: walletAddress,
      amount: log.args.amount,
      timestamp: 0,
      blockNumber: log.blockNumber,
    });
  }

  // ==========================================
  // SENT TRANSFERS
  // ==========================================

  for (const log of sentLogs) {
    if (
      log.args?.amount === undefined ||
      !log.args.to ||
      log.blockNumber === null ||
      !log.transactionHash ||
      isDuplicate(log)
    ) {
      continue;
    }

    history.push({
      hash: log.transactionHash,
      type: "sent",
      counterparty: log.args.to,
      amount: log.args.amount,
      timestamp: 0,
      blockNumber: log.blockNumber,
    });
  }

  // ==========================================
  // RECEIVED TRANSFERS
  // ==========================================

  for (const log of receivedLogs) {
    if (
      log.args?.amount === undefined ||
      !log.args.from ||
      log.blockNumber === null ||
      !log.transactionHash ||
      isDuplicate(log)
    ) {
      continue;
    }

    history.push({
      hash: log.transactionHash,
      type: "received",
      counterparty: log.args.from,
      amount: log.args.amount,
      timestamp: 0,
      blockNumber: log.blockNumber,
    });
  }

  // ==========================================
  // SORT NEWEST FIRST
  // ==========================================

  history.sort((a, b) => {
    if (a.blockNumber > b.blockNumber) return -1;
    if (a.blockNumber < b.blockNumber) return 1;
    return 0;
  });

  // ==========================================
  // GET UNIQUE BLOCK NUMBERS
  // ==========================================

  const uniqueBlocks = [
    ...new Set(
      history.map((tx) => tx.blockNumber.toString())
    ),
  ];

  const blockTimestamps = new Map<string, number>();

  // ==========================================
  // FETCH BLOCK TIMESTAMPS IN BATCHES
  // ==========================================

  const concurrency = Math.max(1, LOG_BATCH_CONCURRENCY);

  for (
    let i = 0;
    i < uniqueBlocks.length;
    i += concurrency
  ) {
    const batch = uniqueBlocks.slice(
      i,
      i + concurrency
    );

    await Promise.all(
      batch.map(async (blockNumber) => {
        try {
          const block = await historyClient.getBlock({
            blockNumber: BigInt(blockNumber),
          });

          blockTimestamps.set(
            blockNumber,
            Number(block.timestamp)
          );
        } catch (error) {
          console.error(
            `Failed to fetch block ${blockNumber}:`,
            error
          );

          blockTimestamps.set(blockNumber, 0);
        }
      })
    );
  }

  // ==========================================
  // RETURN TRANSACTION HISTORY
  // ==========================================

  return history.map((tx) => ({
    ...tx,
    timestamp:
      blockTimestamps.get(
        tx.blockNumber.toString()
      ) ?? 0,
  }));
}
