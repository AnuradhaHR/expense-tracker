import React, { useState } from "react";
import "./Dashboard.css";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { FaTrash } from "react-icons/fa";

function Dashboard() {

  const [transactions, setTransactions] = useState([
    { id: 1, title: "Groceries", category: "Food", date: "2026-01-10", amount: 1500, type: "expense" },
    { id: 2, title: "Salary", category: "Income", date: "2026-01-02", amount: 25000, type: "income" },
    { id: 3, title: "Electric Bill", category: "Utilities", date: "2026-01-11", amount: 800, type: "expense" },
    { id: 4, title: "Movie Night", category: "Entertainment", date: "2026-01-20", amount: 600, type: "expense" }
  ]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  // CALCULATIONS
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const balance = income - expense;

  // ADD TRANSACTION
  const addTransaction = () => {

    if (!title || !amount) return;

    const newTransaction = {
      id: Date.now(),
      title,
      category: type === "income" ? "Income" : "Expense",
      date: new Date().toISOString().split("T")[0],
      amount: Number(amount),
      type
    };

    setTransactions([...transactions, newTransaction]);

    setTitle("");
    setAmount("");
  };

  // DELETE TRANSACTION
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const chartData = [
    { name: "Expense", value: expense },
    { name: "Balance", value: balance }
  ];

  const COLORS = ["#4F46E5", "#38BDF8"];

  return (
    <div className="dashboard-container">

      {/* ADD TRANSACTION */}
      <div style={{marginBottom:"20px"}}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
        />

        <select onChange={(e)=>setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button onClick={addTransaction}>Add</button>
      </div>


      {/* SUMMARY CARDS */}
      <div className="cards">

        <div className="card">
          <p>Total Income</p>
          <h2 className="income">₹{income}</h2>
        </div>

        <div className="card">
          <p>Total Expense</p>
          <h2 className="expense">₹{expense}</h2>
        </div>

        <div className="card">
          <p>Current Balance</p>
          <h2 className="balance">₹{balance}</h2>
        </div>

      </div>


      {/* CHART */}
      <div className="chart-box">

        <h3>Expense Overview</h3>

        <div className="chart-content">

          <ResponsiveContainer width={250} height={250}>
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={70}
                outerRadius={100}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div>
            <p className="spent">Amount spent ₹{expense}</p>
            <p className="balance-text">Balance amount ₹{balance}</p>
          </div>

        </div>

      </div>


      {/* TABLE */}
      <div className="table-box">

        <h3>Recent Transaction</h3>

        <table>

          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {transactions.map((t)=>(
              <tr key={t.id}>
                <td>{t.title}</td>
                <td>{t.category}</td>
                <td>{t.date}</td>
                <td>{t.amount}</td>

                <td>
                  <FaTrash
                    style={{color:"red",cursor:"pointer"}}
                    onClick={()=>deleteTransaction(t.id)}
                  />
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;