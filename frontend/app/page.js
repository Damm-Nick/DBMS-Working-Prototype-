// app/page.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode.toString());
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`}>
      {/* Navigation */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${darkMode ? 'bg-gray-900/80 border-gray-700' : 'bg-white/80 border-gray-200'} shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <h1 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'}`}>
                SportEvent
              </h1>
            </div>
            <div className="flex items-center space-x-8">
              <Link href="/players" className={`font-semibold transition-all duration-200 hover:scale-105 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}>
                Players
              </Link>
              <Link href="/events" className={`font-semibold transition-all duration-200 hover:scale-105 ${darkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-700 hover:text-indigo-600'}`}>
                Events
              </Link>
              <Link href="/matches" className={`font-semibold transition-all duration-200 hover:scale-105 ${darkMode ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'}`}>
                Matches
              </Link>
              <Link href="/teams" className={`font-semibold transition-all duration-200 hover:scale-105 ${darkMode ? 'text-gray-300 hover:text-pink-400' : 'text-gray-700 hover:text-pink-600'}`}>
                Teams
              </Link>
              
              <button
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300 shadow-lg shadow-yellow-400/50' 
                    : 'bg-gray-800 text-yellow-400 hover:bg-gray-700 shadow-lg'
                }`}
              >
                {darkMode ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-full border border-blue-600/30 backdrop-blur-sm">
            <span className={`text-sm font-semibold ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
              All Sports Management in one place 
            </span>
          </div>
          
          <h1 className={`text-6xl md:text-7xl font-black mb-6 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Sports Event
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Registration & Scheduling
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Manage tournaments, track players, schedule matches, and view live statistics with our premium platform
          </p>
          
          <div className="flex justify-center gap-6 flex-wrap">
            <Link 
              href="/players"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              <span className="flex items-center gap-2">
                View Players
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link 
              href="/events"
              className={`px-8 py-4 rounded-2xl font-bold text-lg border-2 transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                darkMode 
                  ? 'bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm' 
                  : 'bg-white border-indigo-600 text-indigo-600 hover:bg-indigo-50 shadow-xl'
              }`}
            >
              Browse Events
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20">
          <div className={`rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:-translate-y-2 ${
            darkMode 
              ? 'bg-gradient-to-br from-blue-900/50 to-blue-800/30 border border-blue-700/50 backdrop-blur-sm' 
              : 'bg-white shadow-2xl hover:shadow-blue-500/20'
          }`}>
            <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-3">
              30+
            </div>
            <div className={`font-semibold text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Active Players
            </div>
          </div>
          
          <div className={`rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:-translate-y-2 ${
            darkMode 
              ? 'bg-gradient-to-br from-indigo-900/50 to-indigo-800/30 border border-indigo-700/50 backdrop-blur-sm' 
              : 'bg-white shadow-2xl hover:shadow-indigo-500/20'
          }`}>
            <div className="text-5xl font-black bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent mb-3">
              10+
            </div>
            <div className={`font-semibold text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Live Events
            </div>
          </div>
          
          <div className={`rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:-translate-y-2 ${
            darkMode 
              ? 'bg-gradient-to-br from-purple-900/50 to-purple-800/30 border border-purple-700/50 backdrop-blur-sm' 
              : 'bg-white shadow-2xl hover:shadow-purple-500/20'
          }`}>
            <div className="text-5xl font-black bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent mb-3">
              12+
            </div>
            <div className={`font-semibold text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Scheduled Matches
            </div>
          </div>
          
          <div className={`rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:-translate-y-2 ${
            darkMode 
              ? 'bg-gradient-to-br from-pink-900/50 to-pink-800/30 border border-pink-700/50 backdrop-blur-sm' 
              : 'bg-white shadow-2xl hover:shadow-pink-500/20'
          }`}>
            <div className="text-5xl font-black bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text text-transparent mb-3">
              8+
            </div>
            <div className={`font-semibold text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Registered Teams
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">SportEvent?</span>
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Everything you need to manage sports events professionally
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-3xl ${
              darkMode 
                ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/30 border border-gray-700/50 backdrop-blur-sm' 
                : 'bg-white shadow-xl hover:shadow-2xl'
            } transition-all duration-300 hover:-translate-y-2`}>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Player Management
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Track player profiles, statistics, and performance across all events with detailed analytics
              </p>
            </div>

            <div className={`p-8 rounded-3xl ${
              darkMode 
                ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/30 border border-gray-700/50 backdrop-blur-sm' 
                : 'bg-white shadow-xl hover:shadow-2xl'
            } transition-all duration-300 hover:-translate-y-2`}>
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Event Scheduling
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Create and manage tournaments with automated bracket generation and match scheduling
              </p>
            </div>

            <div className={`p-8 rounded-3xl ${
              darkMode 
                ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/30 border border-gray-700/50 backdrop-blur-sm' 
                : 'bg-white shadow-xl hover:shadow-2xl'
            } transition-all duration-300 hover:-translate-y-2`}>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Live Statistics
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Real-time leaderboards, match scores, and comprehensive performance analytics
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}