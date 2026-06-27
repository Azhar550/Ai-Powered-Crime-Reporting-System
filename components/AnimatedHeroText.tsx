"use client";

import { useState, useEffect } from "react";

const lines = [
  "Report Incident.",
  "Report Crime.",
  "Protect Identity."
];

const colors = [
  "from-orange-400 via-orange-500 to-orange-600",
  "from-red-400 to-red-500",
  "from-sky-400 to-blue-500"
];

export default function AnimatedHeroText() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [cycleCount, setCycleCount] = useState(0);

  useEffect(() => {
    if (currentLineIndex < lines.length) {
      const currentLine = lines[currentLineIndex];
      if (currentCharIndex < currentLine.length) {
        const timer = setTimeout(() => {
          setDisplayedLines(prev => {
            const newLines = [...prev];
            if (!newLines[currentLineIndex]) newLines[currentLineIndex] = "";
            newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
            return newLines;
          });
          setCurrentCharIndex(prev => prev + 1);
        }, 100); // Typing speed
        return () => clearTimeout(timer);
      } else {
        // Line completed, move to next line
        const timer = setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, 500); // Pause between lines
        return () => clearTimeout(timer);
      }
    } else {
      // All lines completed, restart animation
      const timer = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setIsTyping(true);
        setCycleCount(prev => prev + 1);
      }, 1000); // Pause before restarting - very fast
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, currentCharIndex, cycleCount]);

  return (
    <h1 className="mt-8 text-6xl font-bold tracking-tight text-transparent sm:text-7xl">
      {lines.map((line, index) => (
        <span
          key={`${index}-${cycleCount}`}
          className={`block bg-gradient-to-${index === 0 ? 'b' : index === 1 ? 'b' : 'r'} ${colors[index]} bg-clip-text animate-gradient ${
            displayedLines[index] ? 'opacity-100' : 'opacity-0'
          } transition-opacity duration-500 ${
            !isTyping && index === lines.length - 1 ? 'animate-pulse' : ''
          }`}
          style={{
            animationDelay: `${index * 0.5}s`,
            transform: !isTyping ? `translateY(${Math.sin(Date.now() * 0.001 + index) * 2}px)` : 'none',
            transition: 'transform 0.1s ease-out'
          }}
        >
          {displayedLines[index] || line}
          {isTyping && index === currentLineIndex && <span className="animate-pulse">|</span>}
        </span>
      ))}
    </h1>
  );
}
