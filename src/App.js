import { useState } from "react";
import Question from "./components/Question";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = [
    {
      question:
        "What hook is used for managing state in functional components?",
      options: ["useEffect", "useState", "useMemo", "useCallback"],
      answer: "useState",
    },
    {
      question: "What prop is required when rendering lists in React?",
      options: ["className", "id", "ref", "key"],
      answer: "key",
    },
  ];

  const handleSelectAnswer = (answer) => setCurrentAnswer(answer);

  const handleNext = () => {
    if (currentAnswer === questions[currentQ].answer) {
      setScore((state) => state + 1);
    }

    if (currentQ + 1 < questions.length) {
      setCurrentQ((state) => state + 1);
      setCurrentAnswer("");
    } else {
      setDone(true);
    }
  };

  const handleReset = () => {
    setDone(false);
    setCurrentQ(0);
    setScore(0);
    setCurrentAnswer("");
  };

  return (
    <div className="py-4 px-5 bg-indigo-700 min-h-screen">
      <h1 className="text-white text-5xl font-bold pb-10 text-center">
        Quiz App
      </h1>
      {!done ? (
        <div className="bg-white rounded-2xl p-5 shadow-lg max-w-md mx-auto flex flex-col gap-4 md:max-w-2xl md:p-7">
          <span className="text-sm text-gray-700 font-medium">{`Question ${
            currentQ + 1
          } of ${questions.length}`}</span>
          <Question
            questions={questions}
            currentAnswer={currentAnswer}
            currentQ={currentQ}
            handleSelectAnswer={handleSelectAnswer}
          />
          <div className="w-full md:flex md:flex-row-reverse">
            <button
              onClick={handleNext}
              disabled={currentAnswer === ""}
              className={`bg-gray-800 rounded-xl text-white px-4 py-3 w-full md:w-[50%] ${
                currentAnswer === ""
                  ? "bg-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-600"
              }`}
            >
              {currentQ + 1 === questions.length ? "Submit" : "Next Question"}
            </button>
          </div>
        </div>
      ) : (
        <Result questions={questions} score={score} handleReset={handleReset} />
      )}
    </div>
  );
}

export default App;
