import React from 'react';

export default function QuestionCard({ data, currentQuestion, totalQuestions, onAnswer, timer }) {
  const isTimeLow = timer <= 5;
  const progressWidth = `${(timer / 15) * 100}%`;

  return (
    <div className="qc-card">
      <div className="qc-timer-row">
        <span className="qc-timer-label">QUESTION {currentQuestion + 1} OF {totalQuestions}</span>
        <span className={`qc-timer-value ${isTimeLow ? 'qc-timer-low' : ''}`}>
          {timer}s
        </span>
      </div>
      
      <div className="qc-timer-track">
        <div 
          className="qc-timer-fill" 
          style={{ width: progressWidth }}
        />
      </div>
      
      <h2 className="qc-question">{data.question}</h2>
      
      <div className="qc-options">
        {data.options.map((option, index) => (
          <button 
            key={index} 
            className="qc-option"
            onClick={() => onAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}