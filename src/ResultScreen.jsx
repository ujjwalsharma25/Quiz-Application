import React from 'react';

export default function ResultScreen({ score, totalQuestions, onRestart }) {
  const percentage = (score / totalQuestions) * 100;
  const message = percentage >= 75 ? "Excellent job!" : percentage >= 50 ? "Good effort!" : "Keep practicing!";

  return (
    <div className="qc-card qc-result">
      <span className="qc-result-label">Quiz Completed</span>
      
      <div className="qc-score">
        {score}<span className="qc-score-total">/{totalQuestions}</span>
      </div>
      
      <p className="qc-result-message">{message}</p>
      
      <button className="qc-restart" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}