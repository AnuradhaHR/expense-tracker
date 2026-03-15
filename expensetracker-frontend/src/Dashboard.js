import React, { useState, useEffect } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Step 1: Fetch all expenses from backend
  useEffect(() => {
    fetch("http://localhost:8081/api/expenses")
      .then((response) => response.json())
      .then((data) => setExpenses(data));
  }, []);

  // Step 2: Add a new expense
  const handleAddExpense = async (e) => {
    e.preventDefault(); // prevents page refresh

    const newExpense = {
      title,
      amount: parseFloat(amount),
      category,
    };

    try {
      const response = await fetch("http://localhost:8081/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExpense),
      });

      if (response.ok) {
        const savedExpense = await response.json();
        setExpenses([...expenses, savedExpense]); // add to frontend list
        setTitle(""); // clear input
        setAmount("");
        setCategory("");
      } else {
        alert("Error adding expense");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  // Step 5: Delete an expense
  const handleDeleteExpense = async (id) => {
    try {
      const response = await fetch(`http://localhost:8081/api/expenses/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setExpenses(expenses.filter((expense) => expense.id !== id));
      } else {
        alert("Error deleting expense");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Tracker</h2>

      <form onSubmit={handleAddExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit">Add Expense</button>
      </form>

      <ul>
        {expenses.map((expense) => (
          <li key={expense.id}>
            {expense.title} - ₹{expense.amount} ({expense.category})
            <button onClick={() => handleDeleteExpense(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;