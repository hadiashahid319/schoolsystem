import { useState } from "react";
import styles from "./TransportFees.module.css";

export default function TransportFees() {
  const [fees] = useState([
    {
      id: 1,
      regNo: "TF-101",
      name: "Ali Khan",
      route: "Route A",
      total: 12000,
      paid: 8000,
    },
    {
      id: 2,
      regNo: "TF-102",
      name: "Ayesha Noor",
      route: "Route B",
      total: 15000,
      paid: 15000,
    },
    {
      id: 3,
      regNo: "TF-103",
      name: "Usman Ali",
      route: "Route C",
      total: 10000,
      paid: 4000,
    },
  ]);

  return (
    <div className={styles.container}>
      <h2>Transport Fees</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Reg No</th>
            <th>Student Name</th>
            <th>Route</th>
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
                <td>{f.route}</td>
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
