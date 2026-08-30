"use client";

import React, { useState } from "react";
import BackgroundAnalysis from "@/components/BackgroundAnalysis";
import TechnicalAssessment from "@/components/TechnicalAssessment";
import CourseLibrary from "@/components/CourseLibrary";
import PracticeQuestions from "@/components/PracticeQuestions";
import AIChatAssistant from "@/components/AIChatAssistant";
import TranslationTool from "@/components/TranslationTool";
import PersonalNotepad from "@/components/PersonalNotepad";

export default function Home() {
  const [stage, setStage] = useState<"onboarding" | "assessment" | "algorithm_learning" | "dashboard">("onboarding");
  const [userData, setUserData] = useState<any>(null);
  const [streak, setStreak] = useState(12); // Mock streak

  const handleBackgroundComplete = (data: any) => {
    setUserData(data);
    if (data.programmingExperience === "Experienced" || data.programmingExperience === "Intermediate") {
      setStage("assessment");
    } else {
      setStage("algorithm_learning");
    }
  };

  const handleAssessmentComplete = (score: number) => {
    if (score >= 75) {
      setStage("dashboard");
    } else {
      setStage("algorithm_learning");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 p-4 font-sans">
      {/* Header with Gamification Streak */}
      <header className="max-w-6xl mx-auto flex justify-between items-center py-4 mb-8">
        <h1 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">AdaptiveLearn</h1>
        <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm border dark:border-gray-700">
          <span className="text-xl">🔥</span>
          <span className="font-bold text-gray-800 dark:text-gray-200">{streak} Day Streak</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto pb-32">
        {stage === "onboarding" && (
          <BackgroundAnalysis onComplete={handleBackgroundComplete} />
        )}
        
        {stage === "assessment" && (
          <TechnicalAssessment onComplete={handleAssessmentComplete} />
        )}

        {stage === "algorithm_learning" && (
          <div className="max-w-2xl mx-auto p-8 bg-white shadow-xl rounded-xl dark:bg-gray-800 text-center">
            <h2 className="text-3xl font-bold mb-4">Algorithm Fundamentals</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Based on your background, we're starting with the essentials. Here you will learn foundational algorithms tailored to your existing knowledge.</p>
            <div className="p-4 bg-blue-50 dark:bg-gray-700 border border-blue-200 dark:border-gray-600 rounded-lg mb-6 text-left">
              <h3 className="font-bold mb-2">Module 1: Introduction to Time Complexity</h3>
              <p className="text-sm">Connecting concepts from your {userData?.currentLevelOfStudy || 'studies'} to computer science fundamentals...</p>
            </div>
            <button 
              onClick={() => setStage("dashboard")}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition"
            >
              Complete Algorithm Assessment (Mock &gt; 75%)
            </button>
          </div>
        )}

        {stage === "dashboard" && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-2">Welcome to your personalized learning path!</h2>
              <p>Your content is customized based on your preferences. Enjoy your learning.</p>
            </div>
            
            <CourseLibrary />
            <PracticeQuestions />
          </div>
        )}
      </main>

      {/* Floating Global Widgets */}
      <AIChatAssistant />
      <TranslationTool />
      <PersonalNotepad />
    </div>
  );
}
