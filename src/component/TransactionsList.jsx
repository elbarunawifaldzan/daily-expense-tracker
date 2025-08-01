import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { Transaction } from "./Transaction";

const TransactionsList = () => {
  const { transactions } = useContext(GlobalContext);
  return (
    <div className="money-reports-container">
      <h2 className="header">Transaksi</h2>
      <ul className="list">
        {transactions.map((transaction) => (
          <Transaction key={transaction.id} transaction={transaction} />
        ))}
      </ul>
    </div>
  );
};

export { TransactionsList };
