import React from "react";
import styles from "./LandingPage.module.css";
import Sidebar from "./SideBar";

export default function LandingPage() {
  const circularData = [
    { label: "Admission Rate", value: 92 },
    { label: "Staff Attendance", value: 78 },
    { label: "Student Performance", value: 85 },
  ];

  const getCircleColor = (value) => {
    if (value >= 90) return "#4caf50"; // Green
    if (value >= 60) return "#ffeb3b"; // Yellow
    return "#f44336"; // Red
  };

  return (
    <div className={styles.dashboardContainer}>
      <Sidebar />

      <div className={styles.mainContent}>
        <h2 className={styles.heading}>HELLO, ADMIN 👋</h2>

        {/* Circular Rates Row */}
        <div className={styles.circleRow}>
          {circularData.map((item) => (
            <div key={item.label} className={styles.circleCard}>
              <div
                className={styles.circle}
                style={{
                  background: `conic-gradient(${getCircleColor(
                    item.value
                  )} ${item.value * 3.6}deg, #e0e0e0 0deg)`,
                }}
              >
                <span style={{ color: getCircleColor(item.value) }}>
                  {item.value}%
                </span>
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Second Row: Notice Board + Calendar */}
        <div className={styles.twoColumnRow}>
          <div className={styles.noticeBoard}>
            <h3>📌 Notices</h3>
            <div className={styles.notice}>Admissions Open</div>
            <div className={styles.notice}>Parent Meeting – 15 March</div>
            <div className={styles.notice}>Sports Day – 22 March</div>
            <div className={styles.notice}>Exams from 25 March</div>
          </div>

          <div className={styles.calendar}>
            <h3>Calendar</h3>
            <div className={styles.calendarBox}>March 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
}
