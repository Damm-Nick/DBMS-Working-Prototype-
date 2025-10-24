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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              SportEvent
            </Link>
            <div className="flex space-x-8">
              <Link href="/players" className="text-blue-600 font-semibold">Players</Link>
              <Link href="/events" className="text-gray-700 hover:text-blue-600">Events</Link>
              <Link href="/matches" className="text-gray-700 hover:text-blue-600">Matches</Link>
              <Link href="/teams" className="text-gray-700 hover:text-blue-600">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Players</h1>
          <p className="text-gray-600">Browse all registered players</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search players..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Skill Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading players...</p>
          </div>
        )}

        {/* Players Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlayers.map((player) => (
              <Link 
                key={player.player_id} 
                href={`/players/${player.player_id}`}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition border border-gray-200"
              >
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                    {player.first_name[0]}{player.last_name[0]}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {player.first_name} {player.last_name}
                    </h3>
                    <p className="text-sm text-gray-500">{player.email}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    player.skill_level === 'Advanced' ? 'bg-green-100 text-green-700' :
                    player.skill_level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {player.skill_level}
                  </span>
                  <span className="text-sm text-gray-500">{player.gender}</span>
                </div>
                {player.phone && (
                  <p className="text-sm text-gray-600 mt-3">📞 {player.phone}</p>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredPlayers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">No players found</p>
          </div>
        )}

        {/* Total Count */}
        {!loading && filteredPlayers.length > 0 && (
          <div className="mt-6 text-center text-gray-600">
            Showing {filteredPlayers.length} of {players.length} players
          </div>
        )}
      </div>
    </div>
  );
}