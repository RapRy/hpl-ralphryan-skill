const Question = ({
  questions,
  currentQ,
  currentAnswer,
  handleSelectAnswer,
}) => {
  return (
    <div
      key={currentQ}
      className={"fade-slide-in opacity-0 translate-y-[20px]"}
    >
      <h2 className="text-xl font-bold text-black">
        {questions[currentQ].question}
      </h2>
      <ul className="flex flex-col gap-3 py-6 md:grid md:grid-cols-2 md:gap-4 md:py-10">
        {questions[currentQ].options.map((opt, optKey) => (
          <li
            key={optKey}
            onClick={() => handleSelectAnswer(opt)}
            className={`rounded-xl px-4 py-3 border-2 text-center border-gray-600 font-bold cursor-pointer hover:text-white hover:border-transparent ${
              currentAnswer === opt
                ? "bg-indigo-700 text-white border-transparent"
                : "text-gray-800 hover:bg-indigo-600"
            }`}
          >
            {opt}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;
