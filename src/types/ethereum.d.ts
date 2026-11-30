// import type { EIP1193Provider } from "viem";

// declare global {
//   interface Window {
//     ethereum?: EIP1193Provider & {
//       isMetaMask?: boolean;
//       providers?: Array<
//         EIP1193Provider & {
//           isMetaMask?: boolean;
//         }
//       >;
//     };
//   }
// }

// export {};


import type { EIP1193Provider } from "viem";

interface EthereumProvider extends EIP1193Provider {
  isMetaMask?: boolean;
  providers?: EthereumProvider[];
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

export {};