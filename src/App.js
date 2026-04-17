import React, { useState, useEffect } from "react";
import {
checkConnection,
retrievePublicKey,
getBalance,
} from "./components/Freighter";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { QRCodeSVG } from "qrcode.react";
import SendXLM from "./components/SendXLM";
import History from "./components/History";
import "./App.css";

function App() {
const [connected, setConnected] = useState(false);
const [publicKey, setPublicKey] = useState("");
const [balance, setBalance] = useState("");
const [showQR, setShowQR] = useState(false);
const [copied, setCopied] = useState(false);
const [showSend, setShowSend] = useState(false);
const [showHistory, setShowHistory] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

// auto reset copied text
useEffect(() => {
if (copied) {
const timer = setTimeout(() => setCopied(false), 2000);
return () => clearTimeout(timer);
}
}, [copied]);

const connectWallet = async () => {
setLoading(true);
setError("");

```
try {
  await checkConnection();

  const pk = await retrievePublicKey();
  if (!pk) throw new Error("No public key returned");

  setPublicKey(pk);

  const bal = await getBalance();
  setBalance(bal);

  setConnected(true);
} catch (e) {
  console.error(e);
  setError(e.message || "Failed to connect wallet");
} finally {
  setLoading(false);
}
```

};

const disconnectWallet = () => {
setConnected(false);
setPublicKey("");
setBalance("");
};

return ( <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">

```
  {/* ERROR */}
  {error && (
    <div className="fixed top-5 bg-red-500 text-white px-4 py-2 rounded shadow">
      {error}
    </div>
  )}

  {/* LANDING */}
  {!connected && (
    <div className="flex flex-col items-center justify-center h-screen w-full">
      <h1 className="text-5xl font-bold text-white mb-8">
        Stellar dApp
      </h1>

      <button
        onClick={connectWallet}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-12 rounded-xl text-2xl"
      >
        {loading ? "Connecting..." : "Connect Wallet"}
      </button>
    </div>
  )}

  {/* WALLET */}
  {connected && (
    <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl border border-slate-700 p-6">

      <h2 className="text-white text-xl mb-4">Wallet Connected</h2>

      {/* BALANCE */}
      <div className="mb-4">
        <p className="text-slate-400 text-sm">Balance</p>
        <p className="text-3xl text-blue-400 font-bold">
          {balance} XLM
        </p>
      </div>

      {/* ADDRESS */}
      <div className="mb-4">
        <p className="text-slate-400 text-sm">Address</p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-300 font-mono break-all">
            {publicKey}
          </span>

          <CopyToClipboard text={publicKey} onCopy={() => setCopied(true)}>
            <button className="text-blue-400 text-sm">Copy</button>
          </CopyToClipboard>

          <button
            onClick={() => setShowQR(true)}
            className="text-blue-400 text-sm"
          >
            QR
          </button>
        </div>

        {copied && <p className="text-green-400 text-xs">Copied!</p>}
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setShowSend(true)}
          className="flex-1 bg-blue-600 py-2 rounded text-white"
        >
          Send
        </button>

        <button
          onClick={() => setShowHistory(true)}
          className="flex-1 bg-slate-700 py-2 rounded text-white"
        >
          History
        </button>
      </div>

      <button
        onClick={disconnectWallet}
        className="w-full bg-red-500/20 text-red-400 py-2 rounded"
      >
        Disconnect
      </button>
    </div>
  )}

  {/* QR MODAL */}
  {showQR && (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center"
      onClick={() => setShowQR(false)}
    >
      <div
        className="bg-white p-6 rounded"
        onClick={(e) => e.stopPropagation()}
      >
        <QRCodeSVG value={publicKey} size={200} />
      </div>
    </div>
  )}

  {/* SEND */}
  {showSend && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
      <SendXLM
        publicKey={publicKey}
        onBack={() => setShowSend(false)}
      />
    </div>
  )}

  {/* HISTORY */}
  {showHistory && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
      <History
        publicKey={publicKey}
        onBack={() => setShowHistory(false)}
      />
    </div>
  )}
</div>
);
}

export default App;
