"use client";

import { useState } from "react";

export default function Home() {
  // Вопросы и ответы
  const questions = [
    {
      question: "What is the capital of England?",
      options: ["Paris", "Berlin", "London"],
      correct: "London",
    },
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Layout",
        "Home Tool Markup Language",
      ],
      correct: "Hyper Text Markup Language",
    },
    {
      question: "Which JavaScript framework is used in this project?",
      options: ["React", "Vue", "Angular"],
      correct: "React",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers((prevAnswers) => [...prevAnswers, answer]);
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Digital Smart Learning: Build Yourself
        </h1>
        {showResult ? (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-center">
              Your Results
            </h2>
            <div className="space-y-4">
              {questions.map((q, index) => {
                const isCorrect = answers[index] === q.correct;
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg ${
                      isCorrect
                        ? "bg-green-100 border-l-4 border-green-500"
                        : "bg-red-100 border-l-4 border-red-500"
                    }`}
                  >
                    <p className="font-medium mb-2">
                      {index + 1}. {q.question}
                    </p>
                    <p
                      className={`text-sm ${isCorrect ? "text-green-700" : "text-red-700"}`}
                    >
                      Your Answer: {answers[index]}
                    </p>
                    {!isCorrect && (
                      <p className="text-sm text-gray-700">
                        Correct Answer: {q.correct}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-lg font-medium mb-4">
              Question {currentQuestion + 1} of {questions.length}
            </h2>
            <p className="text-gray-700 mb-4">
              {questions[currentQuestion].question}
            </p>
            <div className="space-y-2">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
