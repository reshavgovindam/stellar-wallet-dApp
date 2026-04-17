import {
  isConnected,
  requestAccess,
  getPublicKey,
  signTransaction,
} from "@stellar/freighter-api";

// check wallet
export const checkConnection = async () => {
  try {
    return await isConnected();
  } catch (e) {
    return false;
  }
};

// get wallet address
export const retrievePublicKey = async () => {
  try {
    const res = await requestAccess();
    return res?.address || res?.publicKey || "";
  } catch (e) {
    return "";
  }
};

// get balance placeholder
export const getBalance = async () => {
  return "0";
};

// ⭐ ADD THIS (FIXES YOUR ERROR)
export const userSignTransaction = async (xdr) => {
  try {
    const signed = await signTransaction(xdr, {
      networkPassphrase: "Test SDF Network ; September 2015",
    });
    return signed;
  } catch (e) {
    console.error("sign error:", e);
    return null;
  }
};