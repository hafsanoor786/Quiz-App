function Results({ questionBank, userAnswers, restartQuiz }) {
  const getScore = () => {
    let finalScore = 0;
    userAnswers.forEach((answer, index) => {
      if (answer === questionBank[index].answer) {
        finalScore += 1;
      }
    });
    return finalScore;
  };

  const score = getScore();

  return (
    <div>
      <h2>Quiz Completed</h2>
      <p>
        Your Score: <strong>{score}</strong> out of {questionBank.length}
      </p>
      
      <button className="restart-button" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Results;