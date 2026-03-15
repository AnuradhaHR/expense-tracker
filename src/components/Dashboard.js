import React from "react";
import "./Dashboard.css";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { FaTrash } from "react-icons/fa";

const COLORS = ["#4F46E5", "#38BDF8"];

function Dashboard({ transactions, deleteTransaction }) {

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const balance = income - expense;

  const data = [
    { name: "Expense", value: expense },
    { name: "Balance", value: balance }
  ];

  return (

    <div className="dashboard-container">

      {/* SUMMARY CARDS */}

      <div className="cards">

        <div className="card">
          <p>Total Income</p>
          <h2 className="income">{income}</h2>
        </div>

        <div className="card">
          <p>Total Expense</p>
          <h2 className="expense">{expense}</h2>
        </div>

        <div className="card">
          <p>Current Balance</p>
          <h2 className="balance">{balance}</h2>
        </div>

      </div>

      {/* CHART */}

      <div className="chart-box">

        <h3>Expense Overview</h3>

        <div className="chart-content">

          <ResponsiveContainer width={250} height={250}>
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={100}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="chart-info">
            <p className="spent">Amount spent {expense}</p>
            <p className="balance-text">Balance amount {balance}</p>
          </div>

        </div>

      </div>

      {/* TRANSACTION TABLE */}

      <div className="table-box">

        <h3>Recent Transactions</h3>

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

            {transactions.map((t) => (

              <tr key={t.id}>

                <td>{t.title}</td>
                <td>{t.category}</td>
                <td>{t.date}</td>
                <td>{t.amount}</td>

                <td>
                  <FaTrash
                    className="delete-icon"
                    onClick={() => deleteTransaction(t.id)}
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