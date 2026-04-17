import {
  isConnected,
  requestAccess,
  getPublicKey,
} from "@stellar/freighter-api";

export const checkConnection = async () => {
  try {
    return await isConnected();
  } catch (err) {
    console.error(err);
    return false;
  }
};

export const retrievePublicKey = async () => {
  try {
    const res = await requestAccess();
    return res?.address || res?.publicKey || "";
  } catch (err) {
    console.error(err);
    return "";
  }
};

export const getBalance = async () => {
  try {
    const key = await getPublicKey();
    if (!key) return "0";
    return "0";
  } catch (err) {
    console.error(err);
    return "0";
  }
};