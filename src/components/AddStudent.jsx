import styles from "./AddStudent.module.css";

export default function AddStudent() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add Student</h2>
      <div className={styles.divider}></div>

      <form className={styles.form}>
        {/* Name */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label>First Name</label>
            <input type="text" placeholder="Ali" />
          </div>
          <div className={styles.field}>
            <label>Last Name</label>
            <input type="text" placeholder="Khan" />
          </div>
        </div>

        {/* Email */}
        <div className={styles.field}>
          <label>Email Address</label>
          <input type="email" placeholder="alikhan@student.com" />
        </div>

        {/* Class */}
        <div className={styles.field}>
          <label>Class</label>
          <input type="text" placeholder="10th Grade" />
        </div>

        {/* Previous School */}
        <div className={styles.field}>
          <label>Previous School</label>
          <input type="text" placeholder="Sunrise Public School" />
        </div>

        {/* Address */}
        <div className={styles.field}>
          <label>Address</label>
          <textarea
            placeholder="House #123, Street 5, Gulberg, Lahore"
            rows="3"
          ></textarea>
        </div>

        {/* Parent Info */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Father's Name</label>
            <input type="text" placeholder="Ahmed Khan" />
          </div>
          <div className={styles.field}>
            <label>Mother's Name</label>
            <input type="text" placeholder="Sara Khan" />
          </div>
        </div>

        {/* Siblings */}
        <div className={styles.field}>
          <label>Siblings</label>
          <input type="text" placeholder="2 Brothers, 1 Sister" />
        </div>

        {/* Score */}
        <div className={styles.field}>
          <label>Score</label>
          <input type="number" placeholder="85" />
        </div>

        {/* Gender */}
        <div className={styles.card}>
          <p className={styles.cardTitle}>Gender</p>
          <div className={styles.centerRow}>
            <label className={styles.checkbox}>
              <input type="checkbox" />
              <span></span>
              Male
            </label>
            <label className={styles.checkbox}>
              <input type="checkbox" />
              <span></span>
              Female
            </label>
          </div>
        </div>

        {/* Upload Photo */}
        <div className={styles.field}>
          <label>Upload Photo / Documents</label>
          <input type="file" className={styles.file} />
        </div>

        <button className={styles.button}>Add Student</button>
      </form>
    </div>
  );
}
