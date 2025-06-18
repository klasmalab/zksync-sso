import { defineChain } from "viem/utils";
import { chainConfig } from "viem/zksync";

// TODO: temporary fix, PR: https://github.com/wevm/viem/pull/3135
export const klasmazkEVMTestnet = defineChain({
  ...chainConfig,
  id: 240,
  name: "Klasma zkEVM Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Klasma zkEVM Test Coin",
    symbol: "zkTCRO",
  },
  rpcUrls: {
    default: { http: ["https://testnet.zkevm.klasma.org"] },
  },
  blockExplorers: {
    default: {
      name: "Klasma zkEVM Testnet Explorer",
      url: "https://explorer.zkevm.klasma.org/testnet",
    },
    native: {
      name: "Klasma zkEVM Testnet Explorer",
      url: "https://explorer.zkevm.klasma.org/testnet",
    },
  },
  testnet: true,
});

export const klasmaZKEVMMainnet = defineChain({
  ...chainConfig,
  id: 388,
  name: "Klasma zkEVM",
  nativeCurrency: {
    decimals: 18,
    name: "Klasma zkEVM Coin",
    symbol: "zkCRO",
  },
  rpcUrls: {
    default: { http: ["https://seed.zkevm.klasma.org/"] },
  },
  blockExplorers: {
    default: {
      name: "Klasma zkEVM Explorer",
      url: "https://explorer.zkevm.klasma.org",
    },
    native: {
      name: "Klasma zkEVM Explorer",
      url: "https://explorer.zkevm.klasma.org",
    },
  },
  testnet: false,
});
