import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

function ExpenseChart({ income, expense }) {

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];

  const COLORS = ["#16A34A", "#DC2626"];

  return (
    <div className="chart-box">

      <h3>Expense Overview</h3>

      <div className="chart-content">

        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}   /* donut style */
              outerRadius={80}   /* smaller size */
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="chart-info">
          <p className="spent">Income ₹{income}</p>
          <p className="balance-text">Expense ₹{expense}</p>
        </div>

      </div>

    </div>
  );
}

export default ExpenseChart;