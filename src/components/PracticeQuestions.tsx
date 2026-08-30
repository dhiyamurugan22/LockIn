"use client";

import React, { useState } from "react";

// Empty array for initial production state
const practiceQuestions: any[] = [];

const PracticeQuestions = () => {
  const [filterCourse, setFilterCourse] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  const filtered = practiceQuestions.filter(q => {
    return (filterCourse === "All" || q.course === filterCourse) &&
           (filterDifficulty === "All" || q.difficulty === filterDifficulty);
  });

  return (
    <div className="max-w-4xl mx-auto p-6 theme-card mt-8">
      <h2 className="text-2xl font-bold theme-text mb-4">Independent Practice Questions</h2>
      <p className="theme-text-muted mb-6">Practice on your own. This does not affect your course progress.</p>
      
      <div className="flex space-x-4 mb-6">
        <select 
          value={filterCourse} 
          onChange={(e) => setFilterCourse(e.target.value)}
          className="p-2 border rounded-md outline-none theme-bg theme-text theme-border text-sm flex-1"
        >
          <option value="All">All Courses</option>
          <option value="Python">Python</option>
          <option value="React">React</option>
          <option value="C++">C++</option>
        </select>

        <select 
          value={filterDifficulty} 
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="p-2 border rounded-md outline-none theme-bg theme-text theme-border text-sm flex-1"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed theme-border rounded-lg">
          <div className="text-5xl mb-3 opacity-50">💻</div>
          <h3 className="font-bold theme-text">No Practice Questions Available</h3>
          <p className="text-sm theme-text-muted max-w-sm mt-2">Questions will populate here once you unlock specific learning modules.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Mapping logic here */}
        </div>
      )}
    </div>
  );
};

export default PracticeQuestions;
