"use client";

import React, { useState } from "react";

const TranslationTool = () => {
  const [selectedText, setSelectedText] = useState("");
  const [targetLang, setTargetLang] = useState("es");
  const [translatedText, setTranslatedText] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleTranslate = async () => {
    if (!selectedText.trim()) return;
    
    setTranslatedText("Translating...");
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: selectedText, targetLang })
      });
      const data = await res.json();
      
      if (res.ok) {
        setTranslatedText(data.translatedText);
      } else {
        setTranslatedText("Error during translation.");
      }
    } catch (e) {
      setTranslatedText("Error connecting to translation service.");
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="fixed bottom-6 right-28 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition z-50 flex items-center justify-center h-16 w-16"
        title="Translation Tool"
      >
        <span className="text-2xl">A文</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-28 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border dark:border-gray-700 flex flex-col z-50 overflow-hidden">
          <div className="bg-indigo-600 text-white p-4 font-bold flex justify-between items-center">
            <span>Translation Tool</span>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✕</button>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Text to Translate</label>
              <textarea 
                value={selectedText}
                onChange={(e) => setSelectedText(e.target.value)}
                placeholder="Paste or type text here..."
                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 resize-none focus:outline-none"
                rows={3}
              ></textarea>
            </div>
            
            <div className="flex space-x-2">
              <select 
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="flex-1 p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ta">Tamil (Tanglish)</option>
                <option value="hi">Hindi</option>
                <option value="zh">Chinese</option>
              </select>
              <button onClick={handleTranslate} className="bg-indigo-600 text-white px-4 py-2 rounded font-bold hover:bg-indigo-700">Translate</button>
            </div>

            {translatedText && (
              <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded border dark:border-gray-600">
                <p className="text-sm font-semibold mb-1">Translation:</p>
                <p className="text-sm">{translatedText}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default TranslationTool;
