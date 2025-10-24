// app/teams/page.js
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { teamAPI } from '@/lib/api';

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await teamAPI.getAll();
      setTeams(response.data.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              SportEvent
            </Link>
            <div className="flex space-x-8">
              <Link href="/players" className="text-gray-700 hover:text-purple-600 font-medium transition">Players</Link>
              <Link href="/events" className="text-gray-700 hover:text-purple-600 font-medium transition">Events</Link>
              <Link href="/matches" className="text-gray-700 hover:text-purple-600 font-medium transition">Matches</Link>
              <Link href="/teams" className="text-purple-600 font-semibold">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Teams
          </h1>
          <p className="text-xl text-gray-600">Browse all registered teams</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
            <p className="mt-6 text-gray-600 text-lg">Loading teams...</p>
          </div>
        )}

        {/* Teams Grid */}
        {!loading && teams.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team) => (
              <Link 
                key={team.team_id} 
                href={`/teams/${team.team_id}`}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2">
                  {/* Team Header */}
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10 transform rotate-12">
                      <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <div className="relative">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl font-bold mb-4 group-hover:scale-110 transition-transform duration-300">
                        {team.team_name.charAt(0)}
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{team.team_name}</h3>
                      <p className="text-purple-100">Team ID: #{team.team_id}</p>
                    </div>
                  </div>

                  {/* Team Details */}
                  <div className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">Captain ID</span>
                        <span className="font-semibold text-gray-900">#{team.captain_id}</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">Event ID</span>
                        <span className="font-semibold text-gray-900">#{team.event_id}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-sm">Created</span>
                        <span className="font-semibold text-gray-900">
                          {new Date(team.created_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* View Button */}
                    <div className="mt-6">
                      <div className="w-full text-center py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium group-hover:from-purple-700 group-hover:to-pink-700 transition-all duration-300 shadow-md group-hover:shadow-lg">
                        View Team Details →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && teams.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">👥</div>
            <p className="text-gray-500 text-xl">No teams found</p>
          </div>
        )}

        {/* Total Count */}
        {!loading && teams.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg">
              Total <span className="font-bold text-purple-600">{teams.length}</span> teams registered
            </p>
          </div>
        )}
      </div>
    </div>
  );
}