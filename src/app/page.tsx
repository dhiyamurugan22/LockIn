"use client";

import React, { useState } from "react";
import BackgroundAnalysis from "@/components/BackgroundAnalysis";
import TechnicalAssessment from "@/components/TechnicalAssessment";
import CourseLibrary from "@/components/CourseLibrary";
import PracticeQuestions from "@/components/PracticeQuestions";
import AIChatAssistant from "@/components/AIChatAssistant";
import TranslationTool from "@/components/TranslationTool";
import PersonalNotepad from "@/components/PersonalNotepad";
import TemplateSwitcher from "@/components/TemplateSwitcher";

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
    <div className="min-h-screen theme-bg transition-colors duration-200 p-4 font-[family-name:var(--font-outfit)]">
      {/* Header with Gamification Streak */}
      <header className="max-w-6xl mx-auto flex justify-between items-center py-4 mb-8">
        <h1 className="text-3xl font-extrabold theme-text tracking-tight">AdaptiveLearn</h1>
        <div className="flex items-center space-x-4">
          <TemplateSwitcher />
          <div className="flex items-center space-x-2 theme-card px-4 py-2 shadow-sm">
            <span className="text-xl">🔥</span>
            <span className="font-bold theme-text">{streak} Day Streak</span>
          </div>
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
          <div className="max-w-2xl mx-auto p-8 theme-card text-center">
            <h2 className="text-3xl font-bold theme-text mb-4">Algorithm Fundamentals</h2>
            <p className="theme-text-muted mb-6">Based on your background, we're starting with the essentials. Here you will learn foundational algorithms tailored to your existing knowledge.</p>
            <div className="p-4 theme-bg border theme-border rounded-lg mb-6 text-left">
              <h3 className="font-bold mb-2">Module 1: Introduction to Time Complexity</h3>
              <p className="text-sm">Connecting concepts from your {userData?.currentLevelOfStudy || 'studies'} to computer science fundamentals...</p>
            </div>
            <button 
              onClick={() => setStage("dashboard")}
              className="theme-button px-6 py-3 rounded-lg font-bold"
            >
              Complete Algorithm Assessment (Mock &gt; 75%)
            </button>
          </div>
        )}

        {stage === "dashboard" && (
          <div className="space-y-8 animate-fade-in">
            <div className="theme-card p-6 border-l-4 border-[var(--accent)]">
              <h2 className="text-2xl font-bold theme-text mb-2">Welcome to your personalized learning path!</h2>
              <p className="theme-text-muted">Your content is customized based on your preferences. Enjoy your learning.</p>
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
