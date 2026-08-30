"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

const CourseLibrary = () => {
  const { data: session } = useSession();
  const [courses, setCourses] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (session) {
      fetchCourses();
    } else {
      setIsLoading(false);
    }
  }, [session]);

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/courses");
      if (res.ok) setCourses(await res.json());
    } catch (e) {
      console.error(e);
    }
    setIsLoading(false);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/courses/generate", { method: "POST" });
      if (res.ok) {
        await fetchCourses();
      } else {
        alert("Failed to generate course. Make sure you have completed onboarding.");
      }
    } catch (e) {
      console.error(e);
    }
    setIsGenerating(false);
  };

  if (isLoading) return <div className="p-6 text-center">Loading courses...</div>;

  return (
    <div className="theme-card p-6 border theme-border">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold theme-text">Your Learning Path</h3>
      </div>
      
      {courses.length === 0 ? (
        <div className="text-center p-12 border-2 border-dashed theme-border rounded-xl theme-bg">
          <div className="text-5xl mb-4">🧠</div>
          <h4 className="text-xl font-bold theme-text mb-2">No Courses Generated Yet</h4>
          <p className="theme-text-muted mb-6 max-w-md mx-auto">
            Ready to learn? We will use your background analysis to instantly write a custom programming course tailored just for you.
          </p>
          <button 
            onClick={handleGenerate} 
            disabled={isGenerating || !session}
            className="theme-button px-8 py-3 rounded-lg font-bold disabled:opacity-50"
          >
            {isGenerating ? "AI is generating your custom syllabus..." : "Generate My Custom Curriculum"}
          </button>
          {!session && <p className="text-sm mt-4 text-red-500">You must be signed in to generate a course.</p>}
        </div>
      ) : (
        <div className="space-y-6">
          {courses.map(course => (
            <div key={course.id} className="theme-bg border theme-border p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">{course.difficulty}</span>
                  <h4 className="text-xl font-bold theme-text">{course.title}</h4>
                  <p className="theme-text-muted text-sm mt-1">{course.description}</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <h5 className="font-bold theme-text text-sm uppercase tracking-wide">Modules</h5>
                {course.modules.map((mod: any, index: number) => (
                  <div key={mod.id} className="flex items-center justify-between p-3 border theme-border rounded-lg theme-card hover:border-[var(--accent)] transition-colors cursor-pointer group">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[var(--bg-base)] flex items-center justify-center font-bold text-sm theme-text group-hover:text-[var(--accent)] border theme-border">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-bold theme-text">{mod.title}</div>
                        <div className="text-xs theme-text-muted line-clamp-1">{mod.summary}</div>
                      </div>
                    </div>
                    <button className="theme-button text-xs px-3 py-1 rounded">Start</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseLibrary;
