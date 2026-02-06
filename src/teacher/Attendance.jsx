import React, { useState } from "react";
import styles from "./Attendance.module.css";
import { FaUserCheck, FaUserTimes, FaCalendarAlt, FaSearch } from "react-icons/fa";

const initialStudents = [
  { id: 1, name: "Ali Ahmed", roll: "101", status: "Present", img: "A" },
  { id: 2, name: "Sara Khan", roll: "102", status: "Absent", img: "S" },
  { id: 3, name: "Zainab Bibi", roll: "103", status: "Present", img: "Z" },
];

export default function Attendance() {
  const [data, setData] = useState(initialStudents);

  return (
    <div className={styles.container}>
      {/* 1. Top Summary Cards */}
      <div className={styles.summaryGrid}>
        <div className={styles.sumCard}>
          <div className={`${styles.iconBox} ${styles.blue}`}><FaUserCheck /></div>
          <div><h3>15</h3><p>Present Today</p></div>
        </div>
        <div className={styles.sumCard}>
          <div className={`${styles.iconBox} ${styles.red}`}><FaUserTimes /></div>
          <div><h3>02</h3><p>Absent Today</p></div>
        </div>
        <div className={styles.sumCard}>
          <div className={`${styles.iconBox} ${styles.purple}`}><FaCalendarAlt /></div>
          <div><h3>92%</h3><p>Avg. Attendance</p></div>
        </div>
      </div>

      {/* 2. Main Attendance Table Card */}
      <div className={styles.tableCard}>
        <div className={styles.cardHeader}>
          <div className={styles.headerTitle}>
            <h2>Mark Attendance</h2>
            <span>Class 10-A | Mathematics</span>
          </div>
          <div className={styles.headerActions}>
            <div className={styles.searchBar}>
              <FaSearch />
              <input type="text" placeholder="Search student..." />
            </div>
            <input type="date" className={styles.dateInput} defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Student info</th>
                <th>Roll Number</th>
                <th>Status</th>
                <th>Quick Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className={styles.studentInfo}>
                      <div className={styles.avatar}>{s.img}</div>
                      <span>{s.name}</span>
                    </div>
                  </td>
                  <td><span className={styles.rollBadge}>{s.roll}</span></td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[s.status.toLowerCase()]}`}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button className={styles.pBtn}>P</button>
                      <button className={styles.aBtn}>A</button>
                      <button className={styles.lBtn}>L</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className={styles.footer}>
          <button className={styles.btnPrimary}>Submit Attendance</button>
        </div>
      </div>
    </div>
  );
}