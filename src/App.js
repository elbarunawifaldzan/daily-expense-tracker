import React from "react";
import { TransactionsList } from "./component/TransactionsList";
import { AddTransactions } from "./component/AddTransactions";
import { GlobalProvider } from "./context/GlobalState";
import Navbar from "./component/Navbar";
import MoneyReports from "./component/LaporanKeuangan";

import "./App.css";
const App = () => {
  return (
    <GlobalProvider>
      <Navbar />
      <div className="container">
        <MoneyReports />
        <TransactionsList />
        <AddTransactions />
      </div>
    </GlobalProvider>
  );
};

export default App;
