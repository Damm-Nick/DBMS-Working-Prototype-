// app/players/page.js
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { playerAPI } from '@/lib/api';

export default function PlayersPage() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');

  useEffect(() => {
    fetchPlayers();
  }, [skillFilter]);

  const fetchPlayers = async () => {
    try {
      setLoading(true);
      const response = await playerAPI.getAll({ skill_level: skillFilter });
      setPlayers(response.data.data);
    } catch (error) {
      console.error('Error fetching players:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlayers = players.filter(player => 
    `${player.first_name} ${player.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    player.email.toLowerCase().includes(search.toLowerCase())
  );

  const getSkillColor = (level) => {
    switch(level) {
      case 'Advanced': return 'from-green-500 to-emerald-500';
      case 'Intermediate': return 'from-yellow-500 to-orange-500';
      case 'Beginner': return 'from-blue-500 to-indigo-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getSkillBadge = (level) => {
    switch(level) {
      case 'Advanced': return 'bg-green-100 text-green-700 border-green-300';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Beginner': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <Link href="/" className="text-2xl font-extrabold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                SportEvent
              </Link>
            </div>
            <div className="flex space-x-8">
              <Link href="/players" className="text-blue-600 font-bold border-b-2 border-blue-600">Players</Link>
              <Link href="/events" className="text-gray-700 hover:text-indigo-600 font-semibold transition-all duration-200 hover:scale-105">Events</Link>
              <Link href="/matches" className="text-gray-700 hover:text-purple-600 font-semibold transition-all duration-200 hover:scale-105">Matches</Link>
              <Link href="/teams" className="text-gray-700 hover:text-pink-600 font-semibold transition-all duration-200 hover:scale-105">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-5 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-700 font-bold text-sm">The Athelete's Directory</span>
          </div>
          <h1 className="text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Player Profiles
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover talented athletes and track their performance
          </p>
        </div>

        {/* Enhanced Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-12 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Search Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Players
              </label>
              <input
                type="text"
                placeholder="🔍 Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-6 py-4 bg-gradient-to-r from-cyan-50 to-blue-50 border-2 border-blue-200 rounded-2xl text-gray-800 font-semibold placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-400 transition-all duration-200 shadow-md"
              />
            </div>

            {/* Skill Level Filter */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Skill Level
              </label>
              <select
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className="w-full px-6 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl text-gray-800 font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-400 transition-all duration-200 cursor-pointer hover:border-indigo-300 shadow-md"
              >
                <option value="" className="text-gray-800 font-semibold">🏆 All Skill Levels</option>
                <option value="Beginner" className="text-gray-800 font-semibold">🔵 Beginner</option>
                <option value="Intermediate" className="text-gray-800 font-semibold">🟡 Intermediate</option>
                <option value="Advanced" className="text-gray-800 font-semibold">🟢 Advanced</option>
              </select>
            </div>
          </div>

          {/* Active Filters Display */}
          {(search || skillFilter) && (
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="text-sm font-semibold text-gray-600">Active Filters:</span>
              {search && (
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl text-sm font-bold flex items-center gap-2 border border-blue-300">
                  Search: "{search}"
                  <button onClick={() => setSearch('')} className="hover:bg-blue-200 rounded-full p-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              )}
              {skillFilter && (
                <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl text-sm font-bold flex items-center gap-2 border border-indigo-300">
                  Skill: {skillFilter}
                  <button onClick={() => setSkillFilter('')} className="hover:bg-indigo-200 rounded-full p-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 shadow-lg"></div>
            <p className="mt-6 text-gray-600 text-xl font-semibold">Loading players...</p>
          </div>
        )}

        {/* Players Grid */}
        {!loading && filteredPlayers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlayers.map((player) => (
              <Link 
                key={player.player_id} 
                href={`/players/${player.player_id}`}
                className="group"
              >
                <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-gray-100 hover:border-blue-300 transform hover:-translate-y-3 hover:scale-[1.02]">
                  {/* Player Header with Gradient */}
                  <div className={`relative bg-gradient-to-br ${getSkillColor(player.skill_level)} p-8 text-white overflow-hidden`}>
                    {/* Animated Background */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -translate-x-1/2 translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                    </div>

                    {/* Avatar */}
                    <div className="relative flex justify-center mb-4">
                      <div className="w-28 h-28 bg-white/30 backdrop-blur-sm rounded-3xl flex items-center justify-center text-5xl font-black shadow-2xl group-hover:scale-110 transition-transform duration-300 border-4 border-white/50">
                        {player.first_name[0]}{player.last_name[0]}
                      </div>
                    </div>

                    {/* Player Name */}
                    <div className="relative text-center">
                      <h3 className="text-2xl font-black mb-1 group-hover:scale-105 transition-transform duration-300">
                        {player.first_name} {player.last_name}
                      </h3>
                      <p className="text-sm opacity-90 font-semibold">{player.email}</p>
                    </div>
                  </div>

                  {/* Player Details */}
                  <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                    {/* Skill Badge */}
                    <div className="flex justify-center mb-6">
                      <span className={`px-6 py-3 rounded-2xl text-sm font-black shadow-lg border-2 ${getSkillBadge(player.skill_level)}`}>
                        {player.skill_level === 'Advanced' && '🏆 '}
                        {player.skill_level === 'Intermediate' && '⭐ '}
                        {player.skill_level === 'Beginner' && '🌟 '}
                        {player.skill_level.toUpperCase()}
                      </span>
                    </div>

                    {/* Info Grid */}
                    <div className="space-y-3">
                      {player.gender && (
                        <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-gray-200">
                          <span className="text-gray-600 font-semibold flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Gender
                          </span>
                          <span className="font-bold text-gray-900">{player.gender}</span>
                        </div>
                      )}

                      {player.phone && (
                        <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-gray-200">
                          <span className="text-gray-600 font-semibold flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Phone
                          </span>
                          <span className="font-bold text-gray-900 text-sm">{player.phone}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-gray-200">
                        <span className="text-gray-600 font-semibold flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Joined
                        </span>
                        <span className="font-bold text-blue-600 text-sm">
                          {new Date(player.registration_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* View Profile Button */}
                    <div className="mt-6">
                      <div className="w-full text-center py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl font-bold text-lg shadow-lg group-hover:shadow-2xl group-hover:from-cyan-700 group-hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                        View Profile
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredPlayers.length === 0 && (
          <div className="text-center py-20 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
            <div className="text-8xl mb-6">👥</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Players Found</h3>
            <p className="text-gray-600 text-lg mb-6">Try adjusting your search or filters</p>
            {(search || skillFilter) && (
              <button
                onClick={() => {
                  setSearch('');
                  setSkillFilter('');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 shadow-lg"
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}

        {/* Total Count */}
        {!loading && filteredPlayers.length > 0 && (
          <div className="mt-12 text-center">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl border border-gray-200">
              <p className="text-gray-600 text-lg">
                Showing <span className="font-black text-2xl text-blue-600 mx-2">{filteredPlayers.length}</span> 
                of <span className="font-black text-2xl text-blue-600 mx-2">{players.length}</span>
                {players.length === 1 ? ' player' : ' players'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}