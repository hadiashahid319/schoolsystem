import React from "react";
import styles from "./Homework.module.css";

// Sample Data: Yeh data aap baad mein backend se bhi la sakte hain
const homeworkData = [
  { 
    id: 1, 
    subject: "Mathematics", 
    topic: "Algebraic Equations", 
    description: "Solve exercises 4.1 to 4.5 from the textbook. Show all steps clearly.",
    dueDate: "Feb 10, 2026", 
    teacher: "Sir Ahmed"
  },
  { 
    id: 2, 
    subject: "Physics", 
    topic: "Laws of Motion", 
    description: "Complete the numerical problems on page 45. Draw diagrams where necessary.",
    dueDate: "Feb 12, 2026", 
    teacher: "Ms. Sara"
  },
  { 
    id: 3, 
    subject: "English", 
    topic: "Letter Writing", 
    description: "Write a letter to the principal requesting for a 3-day sick leave.",
    dueDate: "Feb 15, 2026", 
    teacher: "Ms. Hina"
  },
];

export default function Homework() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Assigned Homework</h2>
      <p className={styles.subtitle}>Check your daily tasks and deadlines</p>
      <div className={styles.divider}></div>

      <div className={styles.list}>
        {homeworkData.map((item) => (
          <div key={item.id} className={styles.hwCard}>
            <div className={styles.cardHeader}>
              <h3 className={styles.subject}>{item.subject}</h3>
              <span className={styles.dateBadge}>Due: {item.dueDate}</span>
            </div>
            
            <div className={styles.body}>
              <h4 className={styles.topicTitle}>{item.topic}</h4>
              <p className={styles.description}>{item.description}</p>
            </div>

            <div className={styles.footer}>
              <span className={styles.teacherName}>
                <strong>Teacher:</strong> {item.teacher}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}