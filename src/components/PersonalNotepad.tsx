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
        <div className="fixed bottom-24 left-6 w-80 md:w-96 theme-card flex flex-col h-[500px] z-50 overflow-hidden">
          <div className="bg-yellow-500 text-white p-4 font-bold flex justify-between items-center">
            <span>Personal Notepad</span>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✕</button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {/* Note Editor */}
            <div className="theme-bg p-3 rounded-lg border theme-border">
              <input 
                type="text" 
                placeholder="Note Title" 
                value={currentNote.title} 
                onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                className="w-full mb-2 p-2 border rounded theme-bg theme-text theme-border focus:outline-none"
              />
              <select 
                value={currentNote.category}
                onChange={(e) => setCurrentNote({ ...currentNote, category: e.target.value })}
                className="w-full mb-2 p-2 border rounded theme-bg theme-text theme-border"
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
                className="w-full h-24 p-2 border rounded theme-bg theme-text theme-border focus:outline-none resize-none mb-2"
              ></textarea>
              <button onClick={handleSave} className="w-full bg-yellow-500 text-white p-2 rounded font-bold hover:bg-yellow-600 transition">
                {currentNote.id ? "Update Note" : "Save Note"}
              </button>
            </div>

            {/* Saved Notes */}
            <div className="space-y-3">
              <h3 className="font-bold theme-text">Saved Notes</h3>
              {notes.length === 0 ? (
                <div className="text-center p-6 border-2 border-dashed theme-border rounded-lg opacity-80">
                  <span className="text-3xl mb-2 block">✏️</span>
                  <p className="text-sm theme-text-muted">No notes saved yet. Start typing above!</p>
                </div>
              ) : (
                notes.map(note => (
                  <div key={note.id} className="p-3 theme-bg theme-border border rounded-lg shadow-sm">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold theme-text">{note.title}</h4>
                      <div className="flex space-x-2 text-sm">
                        <button onClick={() => handleEdit(note)} className="text-blue-500 hover:underline">Edit</button>
                        <button onClick={() => handleDelete(note.id)} className="text-red-500 hover:underline">Delete</button>
                      </div>
                    </div>
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded inline-block mb-2">{note.category}</span>
                    <p className="text-sm theme-text-muted whitespace-pre-wrap">{note.content}</p>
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
