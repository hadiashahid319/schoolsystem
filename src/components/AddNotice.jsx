import { useState } from "react";
import styles from "./AddNotice.module.css";

export default function AddNotice() {
  const [date, setDate] = useState("");
  const [event, setEvent] = useState("");
  const [notices, setNotices] = useState([]);

  const addNotice = () => {
    if (!date || !event) return;

    setNotices([
      ...notices,
      { id: Date.now(), date, event }
    ]);

    setDate("");
    setEvent("");
  };

  return (
    <div className={styles.container}>
      <h2>Add Notice</h2>

      {/* Calendar */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className={styles.input}
      />

      {/* Event */}
      <textarea
        placeholder="Enter notice event..."
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        className={styles.textarea}
      />

      <button onClick={addNotice} className={styles.button}>
        Add Notice
      </button>

      {/* Notice List */}
      <div className={styles.noticeList}>
        {notices.map((n) => (
          <div key={n.id} className={styles.notice}>
            <div className={styles.date}>{n.date}</div>
            <div className={styles.event}>{n.event}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
