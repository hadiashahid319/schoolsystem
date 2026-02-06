import styles from "./Profile.module.css";

export default function Profile() {
  return (
    <div className={styles.contentWrapper}>
      <div className={styles.card} style={{ textAlign: 'left', display: 'flex', gap: '30px', alignItems: 'center' }}>
        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#4318ff', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: '40px' }}>
          AK
        </div>
        <div>
          <h2 style={{ margin: 0, color: '#111827' }}>Ali Khan</h2>
          <p style={{ color: '#6b7280' }}>Roll No: 2024-0892 | 10th Grade</p>
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
            <span style={{ padding: '5px 15px', background: '#eef2ff', color: '#4318ff', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>Active Student</span>
          </div>
        </div>
      </div>
    </div>
  );
}