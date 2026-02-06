import { useState } from "react";
import styles from "./StudentFee.module.css";

export default function StudentFee() {
  // Sample students data with Registration No
  const initialStudents = [
    { regNo: "ST001", name: "Ali Khan", father: "Ahmed Khan", total: 5000, paid: 3000 },
    { regNo: "ST002", name: "Sara Ahmed", father: "Raza Ahmed", total: 6000, paid: 6000 },
    { regNo: "ST003", name: "Hadia Shahid", father: "Shahid Ali", total: 4500, paid: 2000 },
    { regNo: "ST004", name: "Bilal Mustafa", father: "Mustafa Khan", total: 5500, paid: 5000 },
  ];

  const [students, setStudents] = useState(initialStudents);

  const handleAddFee = (index) => {
    const remaining = students[index].total - students[index].paid;
    if (remaining <= 0) {
      alert("All fee already paid!");
      return;
    }
    const addAmount = Number(prompt(`Enter remaining fee to pay (Max ${remaining})`));
    if (isNaN(addAmount) || addAmount <= 0 || addAmount > remaining) {
      alert("Invalid amount!");
      return;
    }
    const updated = [...students];
    updated[index].paid += addAmount;
    setStudents(updated);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Student Fee Management</h1>

      {/* Table Headings */}
      <div className={styles.listHeader}>
        <span>Reg No</span>
        <span>Student Name</span>
        <span>Father Name</span>
        <span>Total Fee</span>
        <span>Paid</span>
        <span>Pending</span>
        <span>Action</span>
      </div>

      <div className={styles.listContainer}>
        {students.map((student, index) => {
          const pending = student.total - student.paid;
          return (
            <div key={index} className={styles.listItem}>
              <span>{student.regNo}</span>
              <span>{student.name}</span>
              <span>{student.father}</span>
              <span>{student.total}</span>
              <span>{student.paid}</span>
              <span>{pending}</span>
              <button
                className={styles.button}
                onClick={() => handleAddFee(index)}
              >
                Add Fee
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
