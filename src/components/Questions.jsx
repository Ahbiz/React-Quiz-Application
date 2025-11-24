import { useState } from "react";
import styles from "./Questions.module.css";

export default function Questions({ question, options, answer, onNext }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(0);

  function handleClick(index) {
    setSelectedIndex(index);
  }

  function handleSubmit() {
    const selectedAnswer = options[selectedIndex];

    const correct = selectedAnswer === answer;
    setIsCorrect(correct);
    setIsSubmitted(true);
  }
  function handleNextQuestion() {
    onNext(isCorrect);
    setSelectedIndex(null);
    setIsSubmitted(false);
  }

  return (
    <div className={styles.container}>
      <h3>{question}</h3>
      <div>
        {options.map((option, index) => {
          let btnClass = styles.btn;
          if (isSubmitted) {
            if (option === answer) {
              btnClass = `${styles.btn} ${styles.correct}`;
            } else if (index === selectedIndex) {
              btnClass = `${styles.btn} ${styles.incorrect}`;
            }
          } else if (selectedIndex === index) {
            btnClass = `${styles.btn} ${styles.active}`;
          }

          return (
            <div key={index}>
              <button
                onClick={() => handleClick(index)}
                className={btnClass}
                disabled={isSubmitted}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            </div>
          );
        })}
      </div>

      {!isSubmitted ? (
        <button
          disabled={selectedIndex === null}
          onClick={handleSubmit}
          className={styles.submit}
        >
          Submit Answer
        </button>
      ) : (
        <button onClick={handleNextQuestion} className={styles.next}>
          Next Question
        </button>
      )}
    </div>
  );
}
