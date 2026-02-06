import { useState } from "react";
import styles from "./AddExpenses.module.css";

export default function AddExpenses() {
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const addExpense = () => {
    if (!date || !category || !amount) return;

    const newExpense = {
      id: Date.now(),
      date,
      category,
      amount,
      description,
    };

    const oldExpenses =
      JSON.parse(localStorage.getItem("expenses")) || [];

    localStorage.setItem(
      "expenses",
      JSON.stringify([...oldExpenses, newExpense])
    );

    setDate("");
    setCategory("");
    setAmount("");
    setDescription("");

    alert("Expense Added Successfully");
  };

  return (
    <div className={styles.container}>
      <h2>Add Expense</h2>

      <input
        type="date"
        className={styles.input}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="text"
        placeholder="Expense Category (e.g. Salary, Electricity)"
        className={styles.input}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        className={styles.input}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <textarea
        placeholder="Description (optional)"
        className={styles.textarea}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addExpense} className={styles.button}>
        Add Expense
      </button>
    </div>
  );
}
