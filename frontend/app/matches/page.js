'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { matchAPI } from '@/lib/api';

export default function MatchesPage() {
  const [matches, setMatches] = useState([]);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchMatches();
  }, [statusFilter]);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      const [matchesRes, upcomingRes] = await Promise.all([
        matchAPI.getAll({ match_status: statusFilter }),
        matchAPI.getUpcoming().catch(() => ({ data: { data: [] } }))
      ]);
      setMatches(matchesRes.data.data);
      setUpcomingMatches(upcomingRes.data.data);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Scheduled': return 'bg-blue-600 text-white';
      case 'Ongoing': return 'bg-green-600 text-white animate-pulse';
      case 'Completed': return 'bg-gray-600 text-white';
      case 'Cancelled': return 'bg-red-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <Link href="/" className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SportEvent
              </Link>
            </div>
            <div className="flex space-x-8">
              <Link href="/players" className="text-gray-700 hover:text-blue-600 font-semibold transition-all duration-200 hover:scale-105">Players</Link>
              <Link href="/events" className="text-gray-700 hover:text-indigo-600 font-semibold transition-all duration-200 hover:scale-105">Events</Link>
              <Link href="/matches" className="text-purple-600 font-bold border-b-2 border-purple-600">Matches</Link>
              <Link href="/teams" className="text-gray-700 hover:text-pink-600 font-semibold transition-all duration-200 hover:scale-105">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-5 py-2 bg-purple-100 rounded-full">
            <span className="text-purple-700 font-bold text-sm">  All Match Schedule</span>
          </div>
          <h1 className="text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              Match Schedule
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track all ongoing and upcoming matches in real-time
          </p>
        </div>

        {/* Upcoming Matches Highlight */}
        {upcomingMatches.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              <h2 className="text-3xl font-black text-gray-900">🔥 Next Matches</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingMatches.slice(0, 4).map((match) => (
                <Link 
                  key={match.match_id}
                  href={`/matches/${match.match_id}`}
                  className="group"
                >
                  <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-purple-200 hover:border-purple-400 transform hover:-translate-y-2">
                    <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 p-6 text-white relative overflow-hidden">
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                      <div className="relative">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="text-sm font-bold opacity-90">{match.event_name}</p>
                            <p className="text-xs opacity-75">{match.sport_type}</p>
                          </div>
                          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-bold">
                            {new Date(match.match_datetime).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-xl font-black mb-2">{match.round_name}</h3>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50">
                      <div className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-md mb-4 border-2 border-purple-100">
                        <div className="text-center flex-1">
                          <p className="font-black text-gray-900 text-lg truncate">{match.matchup?.split(' vs ')[0] || 'TBD'}</p>
                          <p className="text-xs text-gray-500 font-semibold mt-1">Home</p>
                        </div>
                        <div className="px-6">
                          <span className="text-purple-600 font-black text-2xl">VS</span>
                        </div>
                        <div className="text-center flex-1">
                          <p className="font-black text-gray-900 text-lg truncate">{match.matchup?.split(' vs ')[1] || 'TBD'}</p>
                          <p className="text-xs text-gray-500 font-semibold mt-1">Away</p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm bg-white rounded-xl p-3 border border-purple-100">
                        <span className="text-gray-600 font-semibold flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {match.venue_name}
                        </span>
                        <span className="text-purple-600 font-bold">
                          🕐 {new Date(match.match_datetime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Filter */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-12 border border-gray-200">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <label className="text-gray-700 font-bold text-lg">Filter Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl text-gray-800 font-semibold focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-400 transition-all duration-200 cursor-pointer hover:border-purple-300 shadow-md"
            >
              <option value=""> All Matches</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Ongoing">Live Now</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled"> Cancelled</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 shadow-lg"></div>
            <p className="mt-6 text-gray-600 text-xl font-semibold">Loading matches...</p>
          </div>
        )}

        {/* All Matches */}
        {!loading && matches.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-12 bg-gradient-to-b from-pink-600 to-red-600 rounded-full"></div>
              <h2 className="text-3xl font-black text-gray-900">All Matches</h2>
            </div>
            <div className="space-y-4">
              {matches.map((match) => (
                <Link 
                  key={match.match_id}
                  href={`/matches/${match.match_id}`}
                  className="group block"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-2 border-gray-100 hover:border-purple-300 transform hover:-translate-y-1">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-2xl font-black text-gray-900 group-hover:text-purple-600 transition-colors">
                            {match.round_name}
                          </h3>
                          <span className={`px-4 py-2 rounded-xl text-sm font-bold shadow-md ${getStatusColor(match.match_status)}`}>
                            {match.match_status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="text-gray-600 font-semibold flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-lg">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {new Date(match.match_date).toLocaleDateString()}
                          </span>
                          {match.venue_id && (
                            <span className="text-gray-600 font-semibold flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-lg">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Venue #{match.venue_id}
                            </span>
                          )}
                          <span className="text-gray-600 font-semibold flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            Event #{match.event_id}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold shadow-lg group-hover:shadow-2xl group-hover:from-purple-700 group-hover:to-pink-700 transition-all duration-300 flex items-center gap-2">
                          View Details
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
          </div>
        )}

        {/* No Results */}
        {!loading && matches.length === 0 && (
          <div className="text-center py-20 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
            <div className="text-8xl mb-6">⚔️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Matches Found</h3>
            <p className="text-gray-600 text-lg">Try adjusting your filters to see more matches</p>
          </div>
        )}

        {/* Total Count */}
        {!loading && matches.length > 0 && (
          <div className="mt-12 text-center">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl border border-gray-200">
              <p className="text-gray-600 text-lg">
                Showing <span className="font-black text-2xl text-purple-600 mx-2">{matches.length}</span> 
                {matches.length === 1 ? 'match' : 'matches'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}