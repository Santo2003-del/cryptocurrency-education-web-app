import { createThirdwebClient, getContract } from "thirdweb";
import { bsc } from "thirdweb/chains";

// Initialize Thirdweb Client
export const client = createThirdwebClient({
  clientId: import.meta.env.VITE_THIRDWEB_CLIENT_ID || "6d27f2453dad69cd0deb85929916f889",
});

// BSC Chain reference
export const chain = bsc;

// USDT BEP20 Contract on BSC Mainnet
export const USDT_CONTRACT_ADDRESS =
  import.meta.env.VITE_USDT_CONTRACT ||
  "0x55d398326f99059fF775485246999027B3197955";

// Admin wallet that receives all payments
export const ADMIN_WALLET_ADDRESS =
  import.meta.env.VITE_ADMIN_WALLET ||
  "0xf24adaDeF4a83322eC384Dc17377B19E390FbbFd";

// USDT Contract Instance
export const USDT_CONTRACT = getContract({
  client,
  chain: bsc,
  address: USDT_CONTRACT_ADDRESS,
});
