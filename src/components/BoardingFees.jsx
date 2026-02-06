import { useState } from "react";
import styles from "./BoardingFees.module.css";

export default function BoardingFees() {
  const [fees] = useState([
    {
      id: 1,
      regNo: "BF-001",
      name: "Ali Khan",
      total: 50000,
      paid: 30000,
    },
    {
      id: 2,
      regNo: "BF-002",
      name: "Ayesha Noor",
      total: 60000,
      paid: 60000,
    },
    {
      id: 3,
      regNo: "BF-003",
      name: "Usman Ali",
      total: 45000,
      paid: 20000,
    },
  ]);

  return (
    <div className={styles.container}>
      <h2>Boarding Fees</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Reg No</th>
            <th>Student Name</th>
            <th>Total Amount</th>
            <th>Paid</th>
            <th>Remaining</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {fees.map((f) => {
            const remaining = f.total - f.paid;

            return (
              <tr key={f.id}>
                <td>{f.regNo}</td>
                <td>{f.name}</td>
                <td>Rs {f.total}</td>
                <td>Rs {f.paid}</td>
                <td>Rs {remaining}</td>
                <td>
                  <span
                    className={
                      remaining === 0
                        ? styles.paid
                        : styles.pending
                    }
                  >
                    {remaining === 0 ? "Paid" : "Pending"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
