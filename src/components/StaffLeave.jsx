import { useState, useEffect } from "react";
import styles from "./StaffLeave.module.css";

export default function StaffLeave() {
  const [leaves, setLeaves] = useState([]);

  // Sample initial data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("staffLeaves"));
    if (saved && saved.length) {
      setLeaves(saved);
    } else {
      const defaultData = [
        {
          id: 1,
          staffId: "S-101",
          name: "Ali Khan",
          startDate: "2026-01-10",
          endDate: "2026-01-12",
          duration: 3,
          subject: "Medical",
          salaryDeducted: true,
          status: "Approved",
        },
        {
          id: 2,
          staffId: "S-102",
          name: "Ayesha Noor",
          startDate: "2026-01-15",
          endDate: "2026-01-16",
          duration: 2,
          subject: "Personal",
          salaryDeducted: false,
          status: "Pending",
        },
        {
          id: 3,
          staffId: "S-103",
          name: "Usman Ali",
          startDate: "2026-01-20",
          endDate: "2026-01-22",
          duration: 3,
          subject: "Conference",
          salaryDeducted: false,
          status: "Approved",
        },
      ];
      setLeaves(defaultData);
      localStorage.setItem("staffLeaves", JSON.stringify(defaultData));
    }
  }, []);

  return (
    <div className={styles.container}>
      <h2>Staff Leave Records</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Staff Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Duration (days)</th>
            <th>Reason / Subject</th>
            <th>Salary Deduction</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.staffId}</td>
              <td>{leave.name}</td>
              <td>{leave.startDate}</td>
              <td>{leave.endDate}</td>
              <td>{leave.duration}</td>
              <td>{leave.subject}</td>
              <td>{leave.salaryDeducted ? "Yes" : "No"}</td>
              <td>
                <span
                  className={
                    leave.status === "Approved"
                      ? styles.approved
                      : styles.pending
                  }
                >
                  {leave.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
