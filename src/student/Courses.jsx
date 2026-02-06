import styles from "./Courses.module.css"
export default function Courses() {
  const subjects = [
    { name: "Mathematics", progress: 85, color: "#4318ff" },
    { name: "Physics", progress: 60, color: "#00d1b2" },
    { name: "Computer Science", progress: 95, color: "#ffb800" }
  ];

  return (
    <div className={styles.contentWrapper}>
      <h2 style={{ marginBottom: '25px' }}>My Learning Path</h2>
      <div className={styles.cards}>
        {subjects.map((sub, i) => (
          <div key={i} className={styles.card} style={{ textAlign: 'left' }}>
            <h3 style={{ marginBottom: '15px' }}>{sub.name}</h3>
            <div style={{ width: '100%', height: '8px', background: '#f0f0f0', borderRadius: '10px' }}>
              <div style={{ width: `${sub.progress}%`, height: '100%', background: sub.color, borderRadius: '10px' }}></div>
            </div>
            <p style={{ fontSize: '12px', marginTop: '10px', color: '#6b7280' }}>Progress: {sub.progress}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}