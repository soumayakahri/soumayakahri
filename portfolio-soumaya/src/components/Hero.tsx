'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Soumaya Kahri";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[index]);
        setIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent mb-4 drop-shadow-lg">
            {displayText}
            <span className="animate-pulse text-purple-300">|</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 mb-6 drop-shadow-md">
            Software Engineering & Information Systems Student
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300">
            View My Work
          </button>
          <button className="px-8 py-3 border-2 border-purple-300 text-purple-200 rounded-full font-semibold hover:bg-purple-800/50 transition-all duration-300 backdrop-blur-sm">
            Get In Touch
          </button>
        </div>

        <div className="mt-16">
          <div className="animate-bounce">
            <svg className="w-6 h-6 mx-auto text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
