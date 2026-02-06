import React from "react";
import styles from "./TeacherDashboard.module.css";

export default function Results() {
  return (
    <div className={styles.card}>
      <div style={{ borderLeft: "6px solid #4318ff", paddingLeft: "15px" }}>
        <h2>Upload Exam Results</h2>
        <p style={{ color: "#718096" }}>Select class and subject to enter marks.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", margin: "20px 0" }}>
        <select className={styles.input}><option>Select Class</option><option>10th - A</option></select>
        <select className={styles.input}><option>Select Subject</option><option>Physics</option></select>
      </div>

      <div className={styles.tableResponsive}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8f9fe", color: "#4318ff" }}>
              <th style={{ padding: "12px" }}>Student</th>
              <th>Total Marks</th>
              <th>Obtained</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "12px" }}>Ali Khan</td>
              <td>100</td>
              <td><input type="number" placeholder="85" style={{ width: "60px", padding: "5px" }} /></td>
              <td><span style={{ color: "#27ae60", fontWeight: "bold" }}>A</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <button className={styles.btnPrimary} style={{ marginTop: "20px" }}>Publish Results</button>
    </div>
  );
}