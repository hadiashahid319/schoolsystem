import React from "react";
import styles from "./AddTask.module.css";
import { FaCloudUploadAlt, FaListUl, FaCalendarPlus, FaLayerGroup } from "react-icons/fa";

export default function AddTask() {
  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <div className={styles.header}>
          <div className={styles.iconCircle}><FaListUl /></div>
          <div>
            <h2>Assign New Task</h2>
            <p>Fill in the details to send homework to your class.</p>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.gridContainer}>
          {/* Target Class Section */}
          <div className={styles.formGroup}>
            <label><FaLayerGroup className={styles.labelIcon} /> Target Class</label>
            <select className={styles.input}>
              <option disabled selected>Choose a class...</option>
              <option>Class 9th (Science)</option>
              <option>Class 10th (Arts)</option>
              <option>Class 12th (Computer Science)</option>
            </select>
          </div>

          {/* Due Date Section */}
          <div className={styles.formGroup}>
            <label><FaCalendarPlus className={styles.labelIcon} /> Submission Deadline</label>
            <input type="date" className={styles.input} />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Task Title</label>
          <input type="text" placeholder="e.g. Physics Chapter 4 Numerical Problems" className={styles.input} />
        </div>

        <div className={styles.formGroup}>
          <label>Task Priority</label>
          <div className={styles.priorityGroup}>
            <label className={styles.priorityBtn}><input type="radio" name="p" /> Low</label>
            <label className={styles.priorityBtn}><input type="radio" name="p" /> Medium</label>
            <label className={styles.priorityBtn}><input type="radio" name="p" defaultChecked /> High</label>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Instructions & Details</label>
          <textarea className={styles.textarea} rows="4" placeholder="Mention steps or important notes for students..."></textarea>
        </div>

        {/* Fancy Upload Zone */}
        <div className={styles.uploadZone}>
          <input type="file" id="fileUpload" hidden />
          <label htmlFor="fileUpload" className={styles.uploadLabel}>
            <FaCloudUploadAlt className={styles.uploadIcon} />
            <div>
              <p className={styles.primaryText}>Click to upload reference file</p>
              <p className={styles.secondaryText}>Supports: PDF, DOC, PNG, JPG (Max 10MB)</p>
            </div>
          </label>
        </div>

        <button className={styles.btnPrimary}>Assign Task to Class</button>
      </div>
    </div>
  );
}