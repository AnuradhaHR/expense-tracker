import React, { useState } from "react";

function AddTransaction({ addTransaction }) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("Expense");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      title,
      amount,
      category,
      date,
      type
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  return (

    <div>

      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)} />

        <br/><br/>

        <input type="number" placeholder="Amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)} />

        <br/><br/>

        <input type="text" placeholder="Category"
        value={category}
        onChange={(e)=>setCategory(e.target.value)} />

        <br/><br/>

        <input type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)} />

        <br/><br/>

        <select value={type}
        onChange={(e)=>setType(e.target.value)}>

          <option>Expense</option>
          <option>Income</option>

        </select>

        <br/><br/>

        <button type="submit">Add Transaction</button>

      </form>

    </div>
  );
}

export default AddTransaction;