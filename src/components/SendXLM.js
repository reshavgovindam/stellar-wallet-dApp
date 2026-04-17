import React, { useState } from "react";
import { retrievePublicKey, userSignTransaction } from "./Freighter";
import * as StellarSdk from "stellar-sdk";

// Horizon server (correct)
const server = new StellarSdk.Server(
  "https://horizon-testnet.stellar.org"
);

const networkPassphrase = StellarSdk.Networks.TESTNET;

const SendXLM = ({ publicKey: propPublicKey, onBack }) => {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [memo, setMemo] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [txHash, setTxHash] = useState("");
  const [done, setDone] = useState(false);

  const validateForm = () => {
    const err = {};

    if (!recipient.trim()) {
      err.recipient = "Recipient required";
    } else if (
      !StellarSdk.StrKey.isValidEd25519PublicKey(recipient)
    ) {
      err.recipient = "Invalid Stellar address";
    }

    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num <= 0) {
      err.amount = "Enter valid amount";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const sendPayment = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setAlert({ type: "info", message: "Preparing transaction..." });

      const sender =
        propPublicKey || (await retrievePublicKey());

      const account = await server.loadAccount(sender);

      let tx = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase,
      }).addOperation(
        StellarSdk.Operation.payment({
          destination: recipient,
          asset: StellarSdk.Asset.native(),
          amount: parseFloat(amount).toFixed(7),
        })
      );

      if (memo.trim()) {
        tx.addMemo(StellarSdk.Memo.text(memo.slice(0, 28)));
      }

      const builtTx = tx.setTimeout(180).build();

      setAlert({
        type: "info",
        message: "Waiting for wallet signature...",
      });

      const signedXdr = await userSignTransaction(
        builtTx.toXDR(),
        networkPassphrase,
        sender
      );

      const txToSubmit =
        StellarSdk.TransactionBuilder.fromXDR(
          signedXdr,
          networkPassphrase
        );

      setAlert({
        type: "info",
        message: "Submitting transaction...",
      });

      const result = await server.submitTransaction(txToSubmit);

      setTxHash(result.hash);
      setDone(true);

      setRecipient("");
      setAmount("");
      setMemo("");
      setErrors({});
    } catch (err) {
      console.error(err);
      setAlert({
        type: "error",
        message: err.message || "Transaction failed",
      });
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="bg-slate-800 p-8 rounded-lg text-center">
          <h2 className="text-green-400 text-2xl mb-4">
            Transaction Successful
          </h2>

          <p className="text-blue-400 text-xs break-all">{txHash}</p>

          <a
            href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-blue-400 underline"
          >
            View on Explorer
          </a>

          <button
            onClick={onBack}
            className="mt-6 bg-slate-700 px-4 py-2 rounded text-white"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <form
        onSubmit={sendPayment}
        className="bg-slate-800 p-8 rounded-lg w-full max-w-md space-y-4"
      >
        <button type="button" onClick={onBack} className="text-blue-400">
          ← Back
        </button>

        <h2 className="text-white text-2xl">Send XLM</h2>

        {alert && <div className="text-sm text-white">{alert.message}</div>}

        <input
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient Address"
          className="w-full p-2 bg-slate-700 text-white rounded"
        />

        {errors.recipient && (
          <p className="text-red-400 text-xs">{errors.recipient}</p>
        )}

        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          type="number"
          className="w-full p-2 bg-slate-700 text-white rounded"
        />

        {errors.amount && (
          <p className="text-red-400 text-xs">{errors.amount}</p>
        )}

        <input
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="Memo (optional)"
          className="w-full p-2 bg-slate-700 text-white rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 py-2 rounded text-white"
        >
          {loading ? "Processing..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default SendXLM;