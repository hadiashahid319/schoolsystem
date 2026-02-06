import styles from "./Grades.module.css"
export default function Grades() {
  return (
    <div className={styles.contentWrapper}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Academic Performance</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <div style={{ fontSize: '40px', fontWeight: '800', color: '#4318ff' }}>A+</div>
          <h3>Mathematics</h3>
          <p>Top 2% of Class</p>
        </div>
        <div className={styles.card}>
          <div style={{ fontSize: '40px', fontWeight: '800', color: '#27ae60' }}>B</div>
          <h3>Physics</h3>
          <p>Good Progress</p>
        </div>
      </div>
    </div>
  );
}