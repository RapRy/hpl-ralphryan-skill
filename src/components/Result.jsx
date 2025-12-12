import { StarIcon } from "@heroicons/react/16/solid";

const Result = ({ questions, handleReset, score }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg max-w-md mx-auto flex flex-col gap-4 md:max-w-2xl md:p-7">
      {score > 0 && (
        <div className="mx-auto max-w-fit flex flex-row gap-1 items-center">
          {questions.map((item, key) => (
            <StarIcon
              key={key}
              className={
                key + 1 <= score
                  ? "text-yellow-400 scale-up scale-0 size-9 md:size-12"
                  : "text-gray-300 size-8 md:size-10"
              }
            />
          ))}
        </div>
      )}
      <p className="text-center text-indigo-700 pb-7 font-bold md:pb-9">
        {`Your Score: ${score} out of ${questions.length}`}
      </p>
      <button
        onClick={handleReset}
        className="bg-red-700 rounded-xl text-white px-4 py-3 hover:bg-red-600 md:w-[50%] md:mx-auto"
      >
        Reset
      </button>
    </div>
  );
};

export default Result;
