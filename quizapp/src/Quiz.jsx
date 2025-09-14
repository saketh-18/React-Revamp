import React, { useState } from "react";

export default function Quiz() {
  const quiz = [
    ["What is the capital of France?", ["Paris", "London", "Berlin", "Madrid"], 0],
    ["Which language runs in a web browser?", ["Python", "C++", "JavaScript", "Java"], 2],
    ["Which planet is known as the Red Planet?", ["Earth", "Mars", "Jupiter", "Venus"], 1],
    ["Who wrote 'Romeo and Juliet'?", ["Shakespeare", "Homer", "Tolstoy", "Dickens"], 0],
    ["Which is the largest ocean on Earth?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
    ["Which gas do plants absorb during photosynthesis?", ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], 1],
    ["In which year did World War II end?", ["1942", "1945", "1948", "1950"], 1],
    ["What is the smallest prime number?", ["0", "1", "2", "3"], 2],
    ["Who painted the Mona Lisa?", ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Michelangelo"], 0],
    ["What is the chemical symbol for gold?", ["Au", "Ag", "Gd", "Go"], 0],
  ];

  const userOptions = new Array(quiz.length).fill(-1);
  const [i, setI] = useState(0);
  const [user, setUser] = useState(userOptions);
  const [score, setScore] = useState(-1);
  const [isSubmit, setIsSubmit] = useState(false);

  const ans = quiz.map((el) => el[2]);

  function prev() {
    if (i > 0) setI(i - 1);
  }

  function next() {
    if (i < quiz.length - 1) setI(i + 1);
  }

  function correct() {
    let s = 0;
    for (let j = 0; j < ans.length; j++) {
      if (ans[j] === user[j]) s++;
    }
    setScore(s);
  }

  return (
    <>
      {/* Header */}
      <div className="w-full text-center text-3xl font-bold py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md rounded-b-2xl">
        QUIZ
      </div>

      {/* Quiz / Result */}
      {isSubmit ? (
        <div className="max-w-lg mx-auto mt-12 p-8 bg-white shadow-xl rounded-2xl text-center">
          <div className="text-2xl font-semibold text-gray-800 mb-4">
            🎉 You've successfully completed the quiz!
          </div>
          <p className="text-lg text-gray-600 mb-6">Click below to see your score:</p>
          <button
            onClick={correct}
            className="m-2 px-6 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium shadow"
          >
            Show Score
          </button>
          <div className="mt-4 text-3xl font-bold text-green-600">
            {score !== -1 ? score + " / " + quiz.length : ""}
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
          {/* Question */}
          <div className="text-xl font-semibold text-gray-800 mb-6 text-center">
            {quiz[i][0]}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {quiz[i][1].map((el, ind) => {
              const selected = user[i] === ind;
              return (
                <div
                  key={ind}
                  onClick={() =>
                    setUser((prev) => {
                      const newUser = [...prev];
                      newUser[i] = ind;
                      return newUser;
                    })
                  }
                  className={`w-full p-3 rounded-lg border cursor-pointer transition 
                    ${
                      selected
                        ? "bg-blue-500 text-white border-blue-600"
                        : "border-gray-300 hover:bg-blue-100"
                    }`}
                >
                  {el}
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prev}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg shadow"
            >
              Prev
            </button>
            <button
              onClick={next}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Submit */}
      {!isSubmit && (
        <div className="w-full text-center mt-10">
          <button
            className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold rounded-xl shadow-lg"
            onClick={() => setIsSubmit(true)}
          >
            Submit
          </button>
        </div>
      )}
    </>
  );
}
