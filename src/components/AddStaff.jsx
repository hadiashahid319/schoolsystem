import styles from "./AddStaff.module.css";

export default function AddStaff() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add Staff</h2>
      <div className={styles.divider}></div>

      <form className={styles.form}>
        {/* Name */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label>First Name</label>
            <input type="text" placeholder="John" />
          </div>
          <div className={styles.field}>
            <label>Last Name</label>
            <input type="text" placeholder="Doe" />
          </div>
        </div>

        <div className={styles.field}>
          <label>Email Address</label>
          <input type="email" placeholder="johndoe@example.com" />
        </div>

        <div className={styles.field}>
          <label>Address</label>
          <input type="email" placeholder="house/street/city" />
        </div>

        <div className={styles.field}>
          <label>Qualification</label>
          <input type="text" placeholder="MSc Computer Science" />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Salary</label>
            <input type="number" placeholder="50000" />
          </div>
          <div className={styles.field}>
            <label>Phone No</label>
            <input type="tel" placeholder="+92 300 1234567" />
          </div>
        </div>

        <div className={styles.field}>
          <label>CNIC No</label>
          <input type="text" placeholder="13101-1234567-1" />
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

        {/* Marital Status */}
        <div className={styles.card}>
          <p className={styles.cardTitle}>Marital Status</p>
          <div className={styles.centerRow}>
            <label className={styles.checkbox}>
              <input type="checkbox" />
              <span></span>
              Married
            </label>
            <label className={styles.checkbox}>
              <input type="checkbox" />
              <span></span>
              Unmarried
            </label>
          </div>
        </div>

        <div className={styles.field}>
          <label>Upload CV</label>
          <input type="file" className={styles.file} />
        </div>

        <button className={styles.button}>Add Staff</button>
      </form>
    </div>
  );
}
