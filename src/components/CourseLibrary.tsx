"use client";

import React, { useState } from "react";

// The initial mock courses array is empty to satisfy the Empty State requirement
const courses: any[] = [];

const CourseLibrary = () => {
  const [selectedStyle, setSelectedStyle] = useState("Level 2");

  return (
    <div className="max-w-4xl mx-auto p-6 theme-card mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold theme-text">Course Library</h2>
        <div className="flex items-center space-x-2">
          <label className="text-sm font-semibold theme-text">Teaching Style:</label>
          <select 
            value={selectedStyle} 
            onChange={(e) => setSelectedStyle(e.target.value)}
            className="p-2 border rounded-md outline-none theme-bg theme-text theme-border text-sm"
          >
            <option value="Level 1">Level 1 - Easy & Patient</option>
            <option value="Level 2">Level 2 - Moderate</option>
            <option value="Level 3">Level 3 - Advanced</option>
          </select>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-6xl mb-4 opacity-50">📚</div>
          <h3 className="text-xl font-bold theme-text mb-2">No Courses Enrolled</h3>
          <p className="theme-text-muted mb-6 max-w-md">You haven't unlocked or enrolled in any advanced programming courses yet. Complete your algorithm fundamentals to unlock the library.</p>
          <button className="theme-button px-6 py-3">Explore Catalog</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Courses mapping logic here later */}
        </div>
      )}
    </div>
  );
};

export default CourseLibrary;
