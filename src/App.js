import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddTransaction from "./components/AddTransaction";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

function App() {

  const [transactions, setTransactions] = useState([]);

  // ADD TRANSACTION
  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  // DELETE TRANSACTION
  const deleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(
      (t) => t.id !== id
    );
    setTransactions(updatedTransactions);
  };

  return (
    <Router>

      <Navbar />

      <div className="main-layout">

        <Sidebar />

        <div className="page-content">

          <Routes>

            <Route
              path="/"
              element={
                <Dashboard
                  transactions={transactions}
                  deleteTransaction={deleteTransaction}
                />
              }
            />

            <Route
              path="/add"
              element={
                <AddTransaction
                  addTransaction={addTransaction}
                />
              }
            />

            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />

          </Routes>

        </div>

      </div>

    </Router>
  );
}

export default App;