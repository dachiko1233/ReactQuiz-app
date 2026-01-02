import { useQuiz } from '../context/QuizContext';

export default function StartScreen() {
  const { numQuestions, dispatch } = useQuiz();
  return (
    <div>
      <h2>Welcome to The React Quiz!</h2>
      <h3>{numQuestions} questions to test you React mastery</h3>

      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'start' })}
      >
        Let's start
      </button>
    </div>
  );
}
