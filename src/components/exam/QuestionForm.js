import { h } from 'preact';

const QuestionForm = ({ question, index, onAnswer }) => {
  const handleChange = (e) => {
    onAnswer(index, parseInt(e.target.value, 10));
  };

  return (
    <div class="question-block">
      <h3>{index + 1}. {question.question}</h3>
      <div class="options">
        {question.options.map((option, optIndex) => (
          <label key={optIndex} class="option-label">
            <input
              type="radio"
              name={`question-${index}`}
              value={optIndex}
              onChange={handleChange}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};

export default QuestionForm;
