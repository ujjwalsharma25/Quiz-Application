import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import ResultScreen from './ResultScreen';

const QUIZ_DATA = [
  {
    question: "Which hook is used to manage state in a React functional component?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctAnswer: "useState"
  },
  {
    question: "What is the correct command to create a new React app using Vite?",
    options: ["npm create vite@latest", "npm git vite", "create-react-app", "npm install vite"],
    correctAnswer: "npm create vite@latest"
  },
  {
    question: "What is the purpose of a dependency array in useEffect?",
    options: ["To style the component", "To trigger re-renders manually", "To control when the effect runs", "To store local data"],
    correctAnswer: "To control when the effect runs"
  },
  {
    question: "Which of the following is used to pass data down to child components?",
    options: ["State", "Props", "Keys", "Modules"],
    correctAnswer: "Props"
  }
];

export default function QuizContainer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(15);
  const [isQuizOver, setIsQuizOver] = useState(false);

  useEffect(() => {
    if (isQuizOver) return;

    if (timer === 0) {
      handleNextQuestion(false);
      return;
    }

    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timer, isQuizOver]);

  const handleNextQuestion = (isCorrect) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < QUIZ_DATA.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setTimer(15);
    } else {
      setIsQuizOver(true);
    }
  };

  const handleAnswerSelection = (selectedOption) => {
    const isCorrect = selectedOption === QUIZ_DATA[currentIndex].correctAnswer;
    handleNextQuestion(isCorrect);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setTimer(15);
    setIsQuizOver(false);
  };

  return (
    <>
      {isQuizOver ? (
        <ResultScreen 
          score={score} 
          totalQuestions={QUIZ_DATA.length} 
          onRestart={handleRestart} 
        />
      ) : (
        <QuestionCard 
          data={QUIZ_DATA[currentIndex]}
          currentQuestion={currentIndex}
          totalQuestions={QUIZ_DATA.length}
          onAnswer={handleAnswerSelection}
          timer={timer}
        />
      )}
    </>
  );
}