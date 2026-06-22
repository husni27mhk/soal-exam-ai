import { h } from 'preact';
import { useState } from 'preact/hooks';
import QuestionForm from './QuestionForm';

const Exam = ({ questions }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (questionIndex, answer) => {
    setAnswers({
      ...answers,
      [questionIndex]: answer
    });
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach((q, index) => {
      // The property name for correct answer is likely 'answer' or 'correctAnswer'
      // based on the user prompt's "answer property of each question".
      // But mockApi.js/QuestionForm suggest 'correctAnswer'. 
      // I'll check both or assume 'answer' per prompt.
      const correctAnswer = q.answer !== undefined ? q.answer : q.correctAnswer;
      if (answers[index] === correctAnswer) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setSubmitted(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setScore(0);
    setSubmitted(false);
  };

  return (
    <div class="exam-container">
      {!submitted ? (
        <div class="exam-content">
          <h2>Exam Questions</h2>
          {questions.map((q, index) => (
            <QuestionForm
              key={index}
              question={q}
              index={index}
              onAnswer={handleAnswer}
            />
          ))}
          <button class="submit-button" onClick={handleSubmit}>Submit Exam</button>
        </div>
      ) : (
        <div class="result-container">
          <h2>Exam Result</h2>
          <div class="score-summary">
            <p>You got <strong>{score}</strong> out of <strong>{questions.length}</strong> correct.</p>
            <div class="score-percentage">
              {questions.length > 0 ? Math.round((score / questions.length) * 100) : 0}%
            </div>
          </div>
          <div class="actions">
            <button class="restart-button" onClick={handleRestart}>Restart Exam</button>
            <a href="/" class="home-link">Back to Home</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exam;
