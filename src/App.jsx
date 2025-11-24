import { useState } from "react";
import Questions from "./components/Questions";

function App() {
  const quizQuestions = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Transfer Machine Language",
        "Hyperlink Transfer Mark Language",
        "Home Tool Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "Which of the following is NOT a JavaScript data type?",
      options: ["String", "Number", "Character", "Boolean"],
      answer: "Character",
    },
    {
      question: "What keyword is used to declare a constant in JavaScript?",
      options: ["var", "let", "constant", "const"],
      answer: "const",
    },
  ];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  function handleNextQuestion(isCorrect) {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setCurrentQuestionIndex((prev) => prev + 1);
  }
  const currentQuestion = quizQuestions[currentQuestionIndex];
  if (!currentQuestion) {
    return (
      <h2>
        You scored {score} out of {quizQuestions.length}
      </h2>
    );
  }
  return (
    <div>
      <Questions
        question={currentQuestion.question}
        options={currentQuestion.options}
        answer={currentQuestion.answer}
        onNext={handleNextQuestion}
      />
    </div>
  );
}

export default App;
