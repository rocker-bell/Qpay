
import { parseAbiItem } from "viem";

export const AEVUM_TESTNET_CHAIN_ID = 44005;

export const EXPLORER_TX_BASE_URL =
  "https://explorer-test.qday.info/tx";

export const MAX_LOG_BLOCK_SPAN = 999n;

export const MAX_HISTORY_LOOKBACK_BLOCKS = 15000n;

export const LOG_BATCH_CONCURRENCY = 4;

export const DEPOSITED_EVENT = parseAbiItem(
  "event Deposited(address indexed user, uint256 amount)"
);

export const WITHDRAWN_EVENT = parseAbiItem(
  "event Withdrawn(address indexed user, uint256 amount)"
);

export const TRANSFERRED_EVENT = parseAbiItem(
  "event Transferred(address indexed from, address indexed to, uint256 amount)"
);
