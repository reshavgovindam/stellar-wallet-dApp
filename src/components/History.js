import React, { useState, useEffect } from "react";
import { retrievePublicKey } from "./Freighter";
import { Server } from "stellar-sdk";
// ✅ correct server initialization
const server = new Server("https://horizon-testnet.stellar.org");

const History = ({ propPublicKey }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [transactions, setTransactions] = useState([]);

  const fetchTransactionHistory = async () => {
    try {
      setLoading(true);
      setError("");

      let address = propPublicKey;

      if (!address) {
        address = await retrievePublicKey();
      }

      if (!address) {
        throw new Error("No wallet address found");
      }

      const response = await server
        .transactions()
        .forAccount(address)
        .limit(50)
        .order("desc")
        .call();

      const formattedTransactions = response.records.map((tx) => ({
        id: tx.hash,
        date: new Date(tx.created_at).toLocaleString(),
        hash: tx.hash,
        type: tx.source_account ? "transaction" : "unknown",
        memo: tx.memo || "",
      }));

      setTransactions(formattedTransactions);
    } catch (err) {
      console.error(err);
      setError("Failed to load transaction history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactionHistory();
  }, []);

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">Transaction History</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && transactions.length === 0 && (
        <p>No transactions found</p>
      )}

      <ul className="space-y-2">
        {transactions.map((tx) => (
          <li key={tx.id} className="bg-slate-800 p-2 rounded">
            <p>{tx.date}</p>
            <p className="text-xs break-all">{tx.hash}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;