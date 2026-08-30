"use client";

import React, { useState } from "react";

const practiceQuestions = [
  { id: 1, course: "Python", difficulty: "Easy", question: "Write a function to reverse a string." },
  { id: 2, course: "Python", difficulty: "Medium", question: "Implement a binary search algorithm." },
  { id: 3, course: "React", difficulty: "Easy", question: "Create a simple counter component." },
  { id: 4, course: "C++", difficulty: "Hard", question: "Implement a red-black tree." }
];

const PracticeQuestions = () => {
  const [filterCourse, setFilterCourse] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  const filtered = practiceQuestions.filter(q => {
    return (filterCourse === "All" || q.course === filterCourse) &&
           (filterDifficulty === "All" || q.difficulty === filterDifficulty);
  });

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-xl rounded-xl mt-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Independent Practice Questions</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">Practice on your own. This does not affect your course progress.</p>
      
      <div className="flex space-x-4 mb-6">
        <select 
          value={filterCourse} 
          onChange={(e) => setFilterCourse(e.target.value)}
          className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 text-sm flex-1"
        >
          <option value="All">All Courses</option>
          <option value="Python">Python</option>
          <option value="React">React</option>
          <option value="C++">C++</option>
        </select>

        <select 
          value={filterDifficulty} 
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 text-sm flex-1"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map(q => (
          <div key={q.id} className="p-4 border dark:border-gray-700 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="flex space-x-2 mb-2">
                <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">{q.course}</span>
                <span className={`text-xs px-2 py-1 rounded ${q.difficulty === 'Easy' ? 'text-green-600' : q.difficulty === 'Medium' ? 'text-yellow-600' : 'text-red-600'}`}>{q.difficulty}</span>
              </div>
              <p className="font-medium dark:text-gray-100">{q.question}</p>
            </div>
            <button className="mt-3 md:mt-0 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded font-semibold transition text-sm">
              Solve
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PracticeQuestions;
