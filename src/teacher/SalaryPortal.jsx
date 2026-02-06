import React from "react";
import styles from "./SalaryPortal.module.css";

export default function SalaryPortal() {
  return (
    <div className={styles.contentWrapper}>
      <h2 style={{ marginBottom: "25px" }}>Salary & Payments</h2>
      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderTop: "5px solid #27ae60" }}>
          <p style={{ color: "#718096" }}>Cleared Salary</p>
          <h2 style={{ fontSize: "32px", color: "#27ae60" }}>Rs. 55,000</h2>
          <span style={{ fontSize: "12px", background: "#e2fff3", color: "#27ae60", padding: "4px 10px", borderRadius: "20px" }}>Paid - Jan 2026</span>
        </div>
        <div className={styles.statCard} style={{ borderTop: "5px solid #e74c3c" }}>
          <p style={{ color: "#718096" }}>Pending Salary</p>
          <h2 style={{ fontSize: "32px", color: "#e74c3c" }}>Rs. 5,000</h2>
          <span style={{ fontSize: "12px", background: "#fff3e6", color: "#ffa500", padding: "4px 10px", borderRadius: "20px" }}>Due in 5 Days</span>
        </div>
      </div>
    </div>
  );
}