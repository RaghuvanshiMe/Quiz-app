import PropTypes from 'prop-types';

const Question = ({ question, selectedAnswer, onAnswerSelect }) => {
  if (!question) {
    return <div className="question-loading">Loading question...</div>;
  }

  const handleOptionClick = (option) => {
    onAnswerSelect(option);
  };

  return (
    <div className="question-container">
      <div className="question-header">
        <span className="question-category">{question.category}</span>
        <span className="question-difficulty">{question.difficulty}</span>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-container">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            className={`option-btn ${
              selectedAnswer === option ? 'selected' : ''
            }`}
            disabled={selectedAnswer !== null}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <div className="selection-feedback">
          <p>You selected: <strong>{selectedAnswer}</strong></p>
        </div>
      )}
    </div>
  );
};

Question.propTypes = {
  question: PropTypes.shape({
    id: PropTypes.number.isRequired,
    question: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
    correctAnswer: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    difficulty: PropTypes.string.isRequired,
  }),
  selectedAnswer: PropTypes.string,
  onAnswerSelect: PropTypes.func.isRequired,
};

export default Question;
