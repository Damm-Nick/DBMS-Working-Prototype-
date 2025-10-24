// app/matches/page.js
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
      case 'Scheduled': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Ongoing': return 'bg-green-100 text-green-700 border-green-200';
      case 'Completed': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              SportEvent
            </Link>
            <div className="flex space-x-8">
              <Link href="/players" className="text-gray-700 hover:text-blue-600 font-medium transition">Players</Link>
              <Link href="/events" className="text-gray-700 hover:text-blue-600 font-medium transition">Events</Link>
              <Link href="/matches" className="text-blue-600 font-semibold">Matches</Link>
              <Link href="/teams" className="text-gray-700 hover:text-blue-600 font-medium transition">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Matches
          </h1>
          <p className="text-xl text-gray-600">View all scheduled and completed matches</p>
        </div>

        {/* Upcoming Matches Highlight */}
        {upcomingMatches.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-2 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full mr-3"></span>
              Upcoming Matches
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingMatches.slice(0, 4).map((match) => (
                <div key={match.match_id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                    <p className="text-sm font-medium opacity-90">{match.event_name}</p>
                    <p className="text-xs opacity-75">{match.sport_type}</p>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-gray-900">{match.round_name}</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {new Date(match.match_datetime).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                      <div className="text-center flex-1">
                        <p className="font-semibold text-gray-900 text-lg">{match.matchup?.split(' vs ')[0] || 'TBD'}</p>
                      </div>
                      <div className="px-4">
                        <span className="text-gray-400 font-bold text-xl">VS</span>
                      </div>
                      <div className="text-center flex-1">
                        <p className="font-semibold text-gray-900 text-lg">{match.matchup?.split(' vs ')[1] || 'TBD'}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-between items-center text-sm">
                      <span className="text-gray-500">📍 {match.venue_name}</span>
                      <span className="text-gray-500">🕐 {new Date(match.match_datetime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <label className="text-gray-700 font-medium">Filter by Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">All Matches</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
            <p className="mt-6 text-gray-600 text-lg">Loading matches...</p>
          </div>
        )}

        {/* All Matches */}
        {!loading && matches.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-2 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full mr-3"></span>
              All Matches
            </h2>
            <div className="space-y-4">
              {matches.map((match) => (
                <div key={match.match_id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{match.round_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(match.match_status)}`}>
                          {match.match_status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-1">📅 {new Date(match.match_date).toLocaleDateString()}</p>
                      <p className="text-gray-500 text-sm">Event ID: {match.event_id}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {match.venue_id && (
                        <span className="text-gray-500 text-sm">📍 Venue #{match.venue_id}</span>
                      )}
                      <Link 
                        href={`/matches/${match.match_id}`}
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && matches.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">🏆</div>
            <p className="text-gray-500 text-xl">No matches found</p>
          </div>
        )}

        {/* Total Count */}
        {!loading && matches.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-lg">
              Showing <span className="font-bold text-blue-600">{matches.length}</span> matches
            </p>
          </div>
        )}
      </div>
    </div>
  );
}