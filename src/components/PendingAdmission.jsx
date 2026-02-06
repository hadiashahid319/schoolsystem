import { useState, useEffect } from "react";
import styles from "./PendingAdmission.module.css";

export default function PendingAdmission() {
  const [admissions, setAdmissions] = useState([]);

  // Load initial data from localStorage or default
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pendingAdmissions"));
    if (saved && saved.length) {
      setAdmissions(saved);
    } else {
      const defaultData = [
        { id: 1, regNo: "PA-101", name: "Ali Khan", class: "5th Grade", father: "Mr. Khalid Khan" },
        { id: 2, regNo: "PA-102", name: "Ayesha Noor", class: "6th Grade", father: "Mr. Ahmed Noor" },
        { id: 3, regNo: "PA-103", name: "Usman Ali", class: "4th Grade", father: "Mr. Faisal Ali" },
      ];
      setAdmissions(defaultData);
      localStorage.setItem("pendingAdmissions", JSON.stringify(defaultData));
    }
  }, []);

  // Complete admission
  const completeAdmission = (id) => {
    const updated = admissions.filter((adm) => adm.id !== id);
    setAdmissions(updated);
    localStorage.setItem("pendingAdmissions", JSON.stringify(updated));
  };

  return (
    <div className={styles.container}>
      <h2>Pending Admissions</h2>

      {admissions.length === 0 ? (
        <p className={styles.noPending}>No pending admissions!</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Reg No</th>
              <th>Student Name</th>
              <th>Class</th>
              <th>Father Name</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {admissions.map((adm) => (
              <tr key={adm.id}>
                <td>{adm.regNo}</td>
                <td>{adm.name}</td>
                <td>{adm.class}</td>
                <td>{adm.father}</td>
                <td>
                  <span className={styles.pending}>Pending</span>
                </td>
                <td>
                  <button
                    className={styles.completeBtn}
                    onClick={() => completeAdmission(adm.id)}
                  >
                    Complete Admission
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
