import React, { useState } from "react";
import styles from "./CreateQuiz.module.css";
import { FaPlus, FaRegClock, FaTrashAlt, FaCheckCircle, FaRocket } from "react-icons/fa";

export default function CreateQuiz() {
  const [questions, setQuestions] = useState([{ id: 1 }]);

  const addQuestion = () => {
    setQuestions([...questions, { id: questions.length + 1 }]);
  };

  return (
    <div className={styles.container}>
      {/* Header Section */}
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h1>Digital Quiz Builder</h1>
          <p>Create engaging assessments for your students</p>
        </div>
        <div className={styles.timerBadge}>
          <FaRegClock />
          <input type="number" defaultValue="20" className={styles.timerInput} />
          <span>mins</span>
        </div>
      </div>

      {/* Questions List */}
      <div className={styles.questionsWrapper}>
        {questions.map((q, index) => (
          <div key={q.id} className={styles.questionCard}>
            <div className={styles.cardHeader}>
              <span className={styles.qNumber}>Question {index + 1}</span>
              <button className={styles.deleteBtn}><FaTrashAlt /></button>
            </div>

            <input 
              type="text" 
              className={styles.mainInput} 
              placeholder="What is the capital of France?" 
            />

            <div className={styles.optionsGrid}>
              <div className={styles.optionInputGroup}>
                <span className={styles.label}>A</span>
                <input type="text" placeholder="Option A" />
              </div>
              <div className={styles.optionInputGroup}>
                <span className={styles.label}>B</span>
                <input type="text" placeholder="Option B" />
              </div>
              <div className={styles.optionInputGroup}>
                <span className={styles.label}>C</span>
                <input type="text" placeholder="Option C" />
              </div>
              <div className={styles.optionInputGroup}>
                <span className={styles.label}>D</span>
                <input type="text" placeholder="Option D" />
              </div>
            </div>

            <div className={styles.cardFooter}>
               <div className={styles.correctSelect}>
                  <FaCheckCircle className={styles.checkIcon} />
                  <select>
                    <option>Select Correct Answer</option>
                    <option>Option A</option>
                    <option>Option B</option>
                    <option>Option C</option>
                    <option>Option D</option>
                  </select>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button onClick={addQuestion} className={styles.addBtn}>
          <FaPlus /> Add New Question
        </button>
        <button className={styles.publishBtn}>
          <FaRocket /> Publish Quiz
        </button>
      </div>
    </div>
  );
}