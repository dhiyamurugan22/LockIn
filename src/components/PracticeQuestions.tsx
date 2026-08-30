"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

const PracticeQuestions = () => {
  const { data: session } = useSession();
  const [questions, setQuestions] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Track selected answers and their reveal state
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [revealed, setRevealed] = useState<{ [key: string]: boolean }>({});

  const [filterCourse, setFilterCourse] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  useEffect(() => {
    if (session) {
      fetchQuestions();
    } else {
      setIsLoading(false);
    }
  }, [session]);

  const fetchQuestions = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/practice");
      if (res.ok) {
        const data = await res.json();
        // Parse options from JSON string
        const parsed = data.map((q: any) => ({
          ...q,
          options: JSON.parse(q.options)
        }));
        setQuestions(parsed);
      }
    } catch (e) {
      console.error(e);
    }
    setIsLoading(false);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/practice/generate", { method: "POST" });
      if (res.ok) {
        await fetchQuestions();
      } else {
        alert("Failed to generate questions. Make sure you have completed onboarding.");
      }
    } catch (e) {
      console.error(e);
    }
    setIsGenerating(false);
  };

  const handleSelect = (qId: string, option: string) => {
    if (revealed[qId]) return; // prevent changing after reveal
    setAnswers({ ...answers, [qId]: option });
  };

  const checkAnswer = (qId: string) => {
    if (!answers[qId]) return;
    setRevealed({ ...revealed, [qId]: true });
  };

  const filtered = questions.filter(q => {
    return (filterCourse === "All" || q.courseSubject === filterCourse) &&
           (filterDifficulty === "All" || q.difficulty === filterDifficulty);
  });

  const subjects = Array.from(new Set(questions.map(q => q.courseSubject)));

  if (isLoading) return <div className="p-6 text-center">Loading practice questions...</div>;

  return (
    <div className="theme-card p-6 border theme-border mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold theme-text">Independent Practice</h3>
        {questions.length > 0 && (
          <button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="theme-button text-sm px-4 py-2 rounded-lg font-bold disabled:opacity-50"
          >
            {isGenerating ? "Generating..." : "Generate More"}
          </button>
        )}
      </div>
      
      {questions.length === 0 ? (
        <div className="text-center p-12 border-2 border-dashed theme-border rounded-xl theme-bg">
          <div className="text-5xl mb-4">💻</div>
          <h4 className="text-xl font-bold theme-text mb-2">No Practice Questions Yet</h4>
          <p className="theme-text-muted mb-6 max-w-md mx-auto">
            Test your knowledge! We will generate personalized multiple-choice questions tailored to your skill level.
          </p>
          <button 
            onClick={handleGenerate} 
            disabled={isGenerating || !session}
            className="theme-button px-8 py-3 rounded-lg font-bold disabled:opacity-50"
          >
            {isGenerating ? "AI is generating your questions..." : "Generate Practice Test"}
          </button>
          {!session && <p className="text-sm mt-4 text-red-500">You must be signed in to generate a test.</p>}
        </div>
      ) : (
        <>
          <div className="flex space-x-4 mb-6">
            <select 
              value={filterCourse} 
              onChange={(e) => setFilterCourse(e.target.value)}
              className="p-2 border rounded-md outline-none theme-bg theme-text theme-border text-sm flex-1"
            >
              <option value="All">All Subjects</option>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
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

          <div className="space-y-6">
            {filtered.map((q, index) => {
              const isRevealed = revealed[q.id];
              const isCorrect = answers[q.id] === q.correctAnswer;

              return (
                <div key={q.id} className="theme-bg border theme-border p-6 rounded-xl shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">{q.difficulty} • {q.courseSubject}</span>
                    <span className="text-sm theme-text-muted">Question {index + 1}</span>
                  </div>
                  <h4 className="text-lg font-bold theme-text mb-4">{q.question}</h4>
                  
                  <div className="space-y-2 mb-4">
                    {q.options.map((opt: string, i: number) => {
                      const isSelected = answers[q.id] === opt;
                      let optionClass = "p-3 border theme-border rounded-lg text-left cursor-pointer transition-colors ";
                      
                      if (!isRevealed) {
                        optionClass += isSelected ? "border-[var(--accent)] bg-[var(--accent)] bg-opacity-10" : "hover:border-[var(--accent)]";
                      } else {
                        if (opt === q.correctAnswer) {
                          optionClass += "border-green-500 bg-green-500 bg-opacity-10 font-bold";
                        } else if (isSelected) {
                          optionClass += "border-red-500 bg-red-500 bg-opacity-10";
                        } else {
                          optionClass += "opacity-50";
                        }
                      }

                      return (
                        <div key={i} onClick={() => handleSelect(q.id, opt)} className={optionClass}>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  {!isRevealed ? (
                    <button 
                      onClick={() => checkAnswer(q.id)}
                      disabled={!answers[q.id]}
                      className="theme-button px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className={`p-4 rounded-lg border ${isCorrect ? 'border-green-500 bg-green-500 bg-opacity-5' : 'border-red-500 bg-red-500 bg-opacity-5'}`}>
                      <div className="font-bold flex items-center mb-1">
                        <span className="mr-2 text-xl">{isCorrect ? '✅' : '❌'}</span>
                        <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                          {isCorrect ? 'Correct!' : 'Incorrect.'}
                        </span>
                      </div>
                      <p className="theme-text text-sm mt-2">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default PracticeQuestions;
