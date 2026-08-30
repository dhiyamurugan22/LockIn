"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";

const TemplateSwitcher = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center space-x-2">
      <label className="text-sm font-bold theme-text">Design Theme:</label>
      <select 
        value={theme} 
        onChange={(e) => setTheme(e.target.value as any)}
        className="p-2 border rounded-md font-medium outline-none theme-bg theme-text theme-border transition-all cursor-pointer shadow-sm hover:shadow-md"
      >
        <option value="minimalist">Minimalist Elegance</option>
        <option value="glassmorphism">Glassmorphism</option>
        <option value="neobrutalism">Neo-Brutalism</option>
      </select>
    </div>
  );
};

export default TemplateSwitcher;
