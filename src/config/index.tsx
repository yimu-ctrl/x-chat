import { cookieStorage, createStorage, http } from "wagmi";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { sepolia } from "@reown/appkit/networks";
import type { AppKitNetwork } from "@reown/appkit/networks";

export const juchaintest = {
  id: 202599,
  name: "JuChain Testnet",
  network: "juchain-testnet",
  nativeCurrency: {
    name: "JU",
    symbol: "JU",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["https://testnet-rpc.juchain.org"] },
  },
  blockExplorers: {
    default: {
      name: "JuchainScan",
      url: "http://explorer-testnet.juchain.org/",
    },
  },
};

export const juchainMain = {
  id: 210000,
  name: "JuChain Mainnet",
  network: "juchain-mainnet",
  nativeCurrency: {
    name: "JU",
    symbol: "JU",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.juchain.org"],
      webSocket: ["wss://ws.juchain.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "Juscan",
      url: "https://juscan.io",
    },
  },
};

// Get projectId from https://cloud.reown.com
export const projectId =
  process.env.NEXT_PUBLIC_PROJECT_ID || "b56e18d47c72ab683b10814fe9495694"; // this is a public projectId only to use on localhost

if (!projectId) {
  throw new Error("Project ID is not defined");
}

export const networks = [juchaintest] as [AppKitNetwork, ...AppKitNetwork[]];

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  transports: {
    // [sepolia.id]: http(),
    [juchaintest.id]: http("https://testnet-rpc.juchain.org"),
    // [juchainMain.id]: http("https://rpc.juchain.org"),
  },
  ssr: true,
  projectId,
  networks,
});

export const config = wagmiAdapter.wagmiConfig;
