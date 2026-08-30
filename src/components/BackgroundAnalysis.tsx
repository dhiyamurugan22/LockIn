"use client";

import React, { useState } from "react";

const BackgroundAnalysis = ({ onComplete }: { onComplete: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    educationQualification: "",
    currentLevelOfStudy: "",
    previouslyStudiedStream: "",
    currentFieldOfStudy: "",
    academicBackground: "",
    technicalBackground: "",
    programmingExperience: "",
    algorithmKnowledge: "",
    preferredLanguage: "",
    otherInfo: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-6">Personal Background Analysis</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Education Qualification */}
        <div>
          <label className="block mb-1 font-semibold">Educational Qualification</label>
          <select name="educationQualification" value={formData.educationQualification} onChange={handleChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600">
            <option value="">Select...</option>
            <option value="High School">High School</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="None of the Above">None of the Above</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Current Level of Study */}
        <div>
          <label className="block mb-1 font-semibold">Current Level of Study</label>
          <input type="text" name="currentLevelOfStudy" value={formData.currentLevelOfStudy} onChange={handleChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600" placeholder="e.g., Year 2, Junior, etc." />
        </div>

        {/* Programming Experience */}
        <div>
          <label className="block mb-1 font-semibold">Programming Experience</label>
          <select name="programmingExperience" value={formData.programmingExperience} onChange={handleChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600">
            <option value="">Select...</option>
            <option value="Beginner">Beginner (No or little experience)</option>
            <option value="Intermediate">Intermediate (Some experience)</option>
            <option value="Experienced">Experienced (Confident in programming)</option>
            <option value="None of the Above">None of the Above</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Algorithm Knowledge */}
        <div>
          <label className="block mb-1 font-semibold">Algorithm Knowledge</label>
          <select name="algorithmKnowledge" value={formData.algorithmKnowledge} onChange={handleChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600">
            <option value="">Select...</option>
            <option value="None">None</option>
            <option value="Basic">Basic Concepts</option>
            <option value="Advanced">Advanced (Data Structures, Graph theory, etc.)</option>
            <option value="None of the Above">None of the Above</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">Complete Analysis</button>
      </form>
    </div>
  );
};

export default BackgroundAnalysis;
