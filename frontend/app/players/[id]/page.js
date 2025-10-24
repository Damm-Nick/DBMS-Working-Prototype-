// app/players/[id]/page.js
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { playerAPI } from '@/lib/api';

export default function PlayerDetailPage() {
  const params = useParams();
  const [player, setPlayer] = useState(null);
  const [stats, setStats] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlayerData();
  }, [params.id]);

  const fetchPlayerData = async () => {
    try {
      setLoading(true);
      const [playerRes, statsRes, matchesRes] = await Promise.all([
        playerAPI.getOne(params.id),
        playerAPI.getStats(params.id).catch(() => ({ data: { data: null } })),
        playerAPI.getMatches(params.id).catch(() => ({ data: { data: [] } }))
      ]);
      
      setPlayer(playerRes.data.data);
      setStats(statsRes.data.data);
      setMatches(matchesRes.data.data);
    } catch (error) {
      console.error('Error fetching player data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Player Not Found</h2>
          <Link href="/players" className="text-blue-600 hover:underline">
            ← Back to Players
          </Link>
        </div>
      </div>
    );
  }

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/players" className="text-blue-600 hover:underline mb-6 inline-block">
          ← Back to Players
        </Link>

        {/* Player Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="flex items-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
              {player.first_name[0]}{player.last_name[0]}
            </div>
            <div className="ml-6">
              <h1 className="text-3xl font-bold text-gray-900">
                {player.first_name} {player.last_name}
              </h1>
              <p className="text-gray-600 mt-1">{player.email}</p>
              <div className="flex gap-3 mt-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  player.skill_level === 'Advanced' ? 'bg-green-100 text-green-700' :
                  player.skill_level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {player.skill_level}
                </span>
                {player.gender && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {player.gender}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Player Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t">
            {player.phone && (
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{player.phone}</p>
              </div>
            )}
            {player.date_of_birth && (
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium">{new Date(player.date_of_birth).toLocaleDateString()}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500">Registered</p>
              <p className="font-medium">{new Date(player.registration_date).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{stats.total_matches || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Matches Played</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{stats.total_wins || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Wins</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-600">{stats.total_matches - stats.total_wins || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Losses</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">
                  {stats.total_matches > 0 ? ((stats.total_wins / stats.total_matches) * 100).toFixed(1) : 0}%
                </div>
                <div className="text-sm text-gray-600 mt-1">Win Rate</div>
              </div>
            </div>
          </div>
        )}

        {/* Match History */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Match History</h2>
          {matches.length > 0 ? (
            <div className="space-y-3">
              {matches.map((match) => (
                <div key={match.match_id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{match.event_name}</p>
                      <p className="text-sm text-gray-600">{match.round_name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-2xl">{match.score}</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        match.result === 'Win' ? 'bg-green-100 text-green-700' :
                        match.result === 'Loss' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {match.result}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-500">
                    {new Date(match.match_date).toLocaleDateString()} • {match.venue_name}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No match history available</p>
          )}
        </div>
      </div>
    </div>
  );
}