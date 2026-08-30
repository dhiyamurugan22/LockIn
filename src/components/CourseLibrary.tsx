"use client";

import React, { useState } from "react";

const courses = [
  { id: 1, title: "Python for Beginners", modules: 5, difficulty: "Beginner", completed: 2 },
  { id: 2, title: "Advanced Data Structures in C++", modules: 8, difficulty: "Advanced", completed: 0 },
  { id: 3, title: "Web Development with React", modules: 10, difficulty: "Intermediate", completed: 10 },
  { id: 4, title: "Machine Learning Basics", modules: 6, difficulty: "Intermediate", completed: 0 }
];

const CourseLibrary = () => {
  const [selectedStyle, setSelectedStyle] = useState("Moderate");

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-xl rounded-xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Course Library</h2>
        <div className="flex items-center space-x-2">
          <label className="text-sm font-semibold dark:text-gray-200">Teaching Style:</label>
          <select 
            value={selectedStyle} 
            onChange={(e) => setSelectedStyle(e.target.value)}
            className="p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-sm"
          >
            <option value="Level 1">Level 1 - Easy & Patient</option>
            <option value="Level 2">Level 2 - Moderate</option>
            <option value="Level 3">Level 3 - Advanced</option>
          </select>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-6">Select a course to continue learning at your preferred pace.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map(course => (
          <div key={course.id} className="border dark:border-gray-700 rounded-lg p-5 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg dark:text-white">{course.title}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${course.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' : course.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                {course.difficulty}
              </span>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1 text-gray-600 dark:text-gray-400">
                <span>Progress</span>
                <span>{course.completed} / {course.modules} Modules</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(course.completed / course.modules) * 100}%` }}></div>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition">
              {course.completed === course.modules ? 'Review Course' : course.completed === 0 ? 'Start Course' : 'Continue Learning'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseLibrary;
