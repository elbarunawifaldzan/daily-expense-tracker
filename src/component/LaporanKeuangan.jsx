import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import formatRupiah from "../utils/formatRupiah";

const MoneyReports = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(0);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(0);

  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(0);

  return (
      <div className="money-reports-container">
        <h2 className="header">Laporan Keuangan</h2>
        <div className="balance">
          <div className="info">
            <h1>{formatRupiah(total)}</h1>
            <h4>Total</h4>
          </div>
          <div className="info">
            <h1 className="money plus">{formatRupiah(income)}</h1>
            <h4>Income</h4>
          </div>
          <div className="info">
            <h1 className="money minus">{formatRupiah(expense)}</h1>
            <h4>Expense</h4>
          </div>
        </div>  
      </div>
    );
  };
  
  export default MoneyReports ;
