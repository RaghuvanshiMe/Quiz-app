import { useLocation, useNavigate } from 'react-router-dom';

import './Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions, userAnswers, score } = location.state || {};

  if (!questions || !userAnswers) {
    return (
      <div className="results-container">
        <div className="error">
          <h2>No quiz data found</h2>
          <p>Please start a new quiz.</p>
          <button onClick={() => navigate('/')} className="restart-btn">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (percentage >= 80) return "Excellent! 🎉";
    if (percentage >= 60) return "Good job! 👍";
    if (percentage >= 40) return "Not bad! 🤔";
    return "Keep practicing! 💪";
  };

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>Quiz Results</h1>
        <div className="score-summary">
          <div className="score-circle">
            <span className="score-number">{score}</span>
            <span className="score-total">/{totalQuestions}</span>
          </div>
          <div className="score-details">
            <h2>{getScoreMessage()}</h2>
            <p className="percentage">{percentage}% correct</p>
          </div>
        </div>
      </div>

      <div className="answers-summary">
        <h3>Answer Summary</h3>
        <div className="answers-list">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div key={question.id} className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="question-info">
                  <span className="question-number">Q{index + 1}</span>
                  <span className="question-category">{question.category}</span>
                </div>

                <div className="question-text-summary">
                  <p dangerouslySetInnerHTML={{ __html: question.question }} />
                </div>

                <div className="answer-details">
                  <div className="user-answer">
                    <span className="answer-label">Your answer:</span>
                    <span className={`answer-text ${isCorrect ? 'correct-text' : 'incorrect-text'}`}>
                      {userAnswer || 'Not answered'}
                    </span>
                  </div>

                  {!isCorrect && (
                    <div className="correct-answer">
                      <span className="answer-label">Correct answer:</span>
                      <span className="answer-text correct-text">
                        {question.correctAnswer}
                      </span>
                    </div>
                  )}
                </div>

                <div className="result-icon">
                  {isCorrect ? '✅' : '❌'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="results-actions">
        <button onClick={handleRestart} className="restart-btn">
          Take Quiz Again
        </button>
      </div>
    </div>
  );
};

export default Results;
