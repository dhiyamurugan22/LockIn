"use client";

import React, { useState } from "react";

interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
}

const PersonalNotepad = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState<Partial<Note>>({ title: "", content: "", category: "General" });

  const handleSave = () => {
    if (!currentNote.title || !currentNote.content) return;

    if (currentNote.id) {
      setNotes(notes.map(n => n.id === currentNote.id ? currentNote as Note : n));
    } else {
      setNotes([...notes, { ...currentNote, id: Date.now().toString() } as Note]);
    }
    setCurrentNote({ title: "", content: "", category: "General" });
  };

  const handleEdit = (note: Note) => {
    setCurrentNote(note);
  };

  const handleDelete = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="fixed bottom-6 left-6 bg-yellow-500 text-white p-4 rounded-full shadow-lg hover:bg-yellow-600 transition z-50 flex items-center justify-center h-16 w-16"
        title="Personal Notepad"
      >
        <span className="text-2xl">📝</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 left-6 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border dark:border-gray-700 flex flex-col h-[500px] z-50 overflow-hidden">
          <div className="bg-yellow-500 text-white p-4 font-bold flex justify-between items-center">
            <span>Personal Notepad</span>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✕</button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {/* Note Editor */}
            <div className="bg-yellow-50 dark:bg-gray-700 p-3 rounded-lg border dark:border-gray-600">
              <input 
                type="text" 
                placeholder="Note Title" 
                value={currentNote.title} 
                onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                className="w-full mb-2 p-2 border rounded dark:bg-gray-800 dark:border-gray-600 focus:outline-none"
              />
              <select 
                value={currentNote.category}
                onChange={(e) => setCurrentNote({ ...currentNote, category: e.target.value })}
                className="w-full mb-2 p-2 border rounded dark:bg-gray-800 dark:border-gray-600"
              >
                <option value="General">General</option>
                <option value="Algorithms">Algorithms</option>
                <option value="Syntax">Syntax</option>
                <option value="Ideas">Ideas</option>
              </select>
              <textarea 
                placeholder="Write your notes here..." 
                value={currentNote.content}
                onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                className="w-full h-24 p-2 border rounded dark:bg-gray-800 dark:border-gray-600 focus:outline-none resize-none mb-2"
              ></textarea>
              <button onClick={handleSave} className="w-full bg-yellow-500 text-white p-2 rounded font-bold hover:bg-yellow-600">
                {currentNote.id ? "Update Note" : "Save Note"}
              </button>
            </div>

            {/* Saved Notes */}
            <div className="space-y-3">
              <h3 className="font-bold text-gray-700 dark:text-gray-300">Saved Notes</h3>
              {notes.length === 0 ? (
                <p className="text-sm text-gray-500">No notes saved yet.</p>
              ) : (
                notes.map(note => (
                  <div key={note.id} className="p-3 bg-white dark:bg-gray-900 border dark:border-gray-600 rounded-lg shadow-sm">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold">{note.title}</h4>
                      <div className="flex space-x-2 text-sm">
                        <button onClick={() => handleEdit(note)} className="text-blue-500 hover:underline">Edit</button>
                        <button onClick={() => handleDelete(note.id)} className="text-red-500 hover:underline">Delete</button>
                      </div>
                    </div>
                    <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded inline-block mb-2">{note.category}</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{note.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PersonalNotepad;
