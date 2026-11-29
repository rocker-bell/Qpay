/**
 * @qpay/aevum — local copy of the Aevum chain helpers.
 *
 * Originally from packages/aevum/src (Aevum Starter Kit, MIT, PQA Labs).
 * Vendored here so QPay stays a standalone Vite project with no workspace
 * dependency. Only peer dependency: viem ^2.57.0.
 *
 * Re-export everything from one place:
 *   import { aevumTestnet, TUSD8_ADDRESS, paymentTypedData, getLogsChunked } from "@/lib/aevum"
 */
export * from "./chain";
export * from "./contracts";
export * from "./eip3009";
export * from "./logs";
export * from "./anvil";
