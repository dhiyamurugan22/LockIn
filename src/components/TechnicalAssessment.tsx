"use client";

import React, { useState } from "react";

const questions = [
  {
    id: 1,
    question: "What is the time complexity of a binary search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answer: "O(log n)"
  },
  {
    id: 2,
    question: "Which data structure uses LIFO (Last In First Out)?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack"
  },
  {
    id: 3,
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "None of these"],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 4,
    question: "What is a pointer?",
    options: ["A variable that stores a memory address", "A keyword in Python", "An array", "A function"],
    answer: "A variable that stores a memory address"
  }
];

const TechnicalAssessment = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleSelect = (questionId: number, option: string) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 25; // 4 questions, 25 each
      }
    });
    onComplete(score);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-4">Technical Knowledge Assessment</h2>
      <p className="mb-6 text-gray-600 dark:text-gray-300">Answer the following questions to help us determine your starting point. (75% needed to skip basics)</p>

      <div className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className="p-4 border rounded-lg dark:border-gray-700">
            <h3 className="font-semibold mb-3">{index + 1}. {q.question}</h3>
            <div className="space-y-2">
              {q.options.map((opt) => (
                <label key={opt} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={opt}
                    checked={answers[q.id] === opt}
                    onChange={() => handleSelect(q.id, opt)}
                    className="form-radio text-blue-600"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button onClick={handleSubmit} className="mt-6 w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">
        Submit Assessment
      </button>
    </div>
  );
};

export default TechnicalAssessment;
