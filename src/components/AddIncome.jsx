import { useState } from "react";
import styles from "./AddIncome.module.css";

export default function AddIncome() {
  const [date, setDate] = useState("");
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const addIncome = () => {
    if (!date || !source || !amount) return;

    const newIncome = {
      id: Date.now(),
      date,
      source,
      amount,
      description,
    };

    const oldIncome =
      JSON.parse(localStorage.getItem("income")) || [];

    localStorage.setItem(
      "income",
      JSON.stringify([...oldIncome, newIncome])
    );

    setDate("");
    setSource("");
    setAmount("");
    setDescription("");

    alert("Income Added Successfully");
  };

  return (
    <div className={styles.container}>
      <h2>Add Income</h2>

      <input
        type="date"
        className={styles.input}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="text"
        placeholder="Income Source (e.g. Fees, Donation)"
        className={styles.input}
        value={source}
        onChange={(e) => setSource(e.target.value)}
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

      <button onClick={addIncome} className={styles.button}>
        Add Income
      </button>
    </div>
  );
}
