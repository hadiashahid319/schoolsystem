import { useState } from "react";
import styles from "./StaffAttendance.module.css";

export default function StaffAttendance() {
  const staffList = [
    "Ali Khan",
    "Sara Ahmed",
    "Ahmed Raza",
    "Hadia Shahid",
    "Bilal Mustafa",
    "Fatima Zahra",
    "Usman Ali"
  ];

  const [attendance, setAttendance] = useState(
    staffList.reduce((acc, name) => {
      acc[name] = false;
      return acc;
    }, {})
  );

  // Manual date state (default today)
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const handleCheckboxChange = (name) => {
    setAttendance({ ...attendance, [name]: !attendance[name] });
  };

  const handleAddAttendance = () => {
    console.log(`Attendance for ${date}:`, attendance);
    alert(`Attendance for ${date} added successfully!`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Staff Attendance</h1>

        {/* Manual Date Input */}
        <div className={styles.dateContainer}>
          <label htmlFor="attendanceDate" className={styles.dateLabel}>
            Date:
          </label>
          <input
            type="date"
            id="attendanceDate"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={styles.dateInput}
          />
        </div>

        {/* Table headings */}
        <div className={styles.listHeader}>
          <span>Name</span>
          <span>Attendance</span>
        </div>

        <div className={styles.listContainer}>
          {staffList.map((name) => (
            <div key={name} className={styles.listItem}>
              <span className={styles.name}>{name}</span>
              <input
                type="checkbox"
                checked={attendance[name]}
                onChange={() => handleCheckboxChange(name)}
                className={styles.checkbox}
              />
            </div>
          ))}
        </div>

        <div className={styles.buttonContainer}>
          <button className={styles.button} onClick={handleAddAttendance}>
            Add Attendance
          </button>
        </div>
      </div>
    </div>
  );
}
