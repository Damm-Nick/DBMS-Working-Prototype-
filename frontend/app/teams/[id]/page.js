'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { teamAPI } from '@/lib/api';

export default function TeamDetailPage() {
  const params = useParams();
  const [team, setTeam] = useState(null);
  const [members, setMembers] = useState([]);
  const [performance, setPerformance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamData();
  }, [params.id]);

  const fetchTeamData = async () => {
    try {
      setLoading(true);
      const [teamRes, membersRes, performanceRes] = await Promise.all([
        teamAPI.getOne(params.id),
        teamAPI.getMembers(params.id).catch(() => ({ data: { data: [] } })),
        teamAPI.getPerformance(params.id).catch(() => ({ data: { data: null } }))
      ]);

      setTeam(teamRes.data.data);
      setMembers(membersRes.data.data);
      setPerformance(performanceRes.data.data);
    } catch (error) {
      console.error('Error fetching team data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Team Not Found</h2>
          <Link href="/teams" className="text-purple-600 hover:underline">
            ← Back to Teams
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/teams" className="text-purple-600 hover:underline mb-8 inline-flex items-center font-medium">
          ← Back to Teams
        </Link>

        {/* Team Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-12 mb-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 transform rotate-12">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
          </div>
          <div className="relative">
            <div className="flex items-center mb-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center text-5xl font-bold mr-6">
                {team.team_name ? team.team_name.charAt(0) : 'T'}
              </div>
              <div>
                <h1 className="text-4xl font-extrabold mb-2">{team.team_name}</h1>
                <p className="text-purple-100 text-lg">{team.event_name}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-purple-100 text-sm">Captain</p>
                <p className="text-2xl font-bold">{team.captain_first_name} {team.captain_last_name}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-purple-100 text-sm">Members</p>
                <p className="text-2xl font-bold">{members.length}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-purple-100 text-sm">Created</p>
                <p className="text-2xl font-bold">{team.created_date ? new Date(team.created_date).toLocaleDateString() : '—'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Statistics */}
        {performance && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <span className="w-2 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full mr-4"></span>
              Team Performance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                <div className="text-4xl font-extrabold text-blue-600">{performance.matches_played || 0}</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">Matches Played</div>
              </div>
              <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                <div className="text-4xl font-extrabold text-green-600">{performance.matches_won || 0}</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">Wins</div>
              </div>
              <div className="text-center bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
                <div className="text-4xl font-extrabold text-red-600">{performance.matches_lost || 0}</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">Losses</div>
              </div>
              <div className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border border-yellow-200">
                <div className="text-4xl font-extrabold text-yellow-600">{performance.matches_drawn || 0}</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">Draws</div>
              </div>
              <div className="text-center bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
                <div className="text-4xl font-extrabold text-purple-600">{performance.win_percentage || 0}%</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">Win Rate</div>
              </div>
            </div>
          </div>
        )}

        {/* Team Members */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="w-2 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full mr-4"></span>
            Team Members
          </h2>
          {members.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((member) => (
                <div key={member.team_member_id} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl font-bold mr-4">
                      {((member.first_name || '')[0] || '') + ((member.last_name || '')[0] || '')}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{member.first_name} {member.last_name}</h3>
                      <p className="text-sm text-gray-500">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    {member.position && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                        {member.position}
                      </span>
                    )}
                    {/* FIXED: restored proper className for joined text */}
                    <span className="text-sm text-gray-500">
                      Joined {member.join_date ? new Date(member.join_date).toLocaleDateString() : '—'}
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      member.skill_level === 'Advanced' ? 'bg-green-100 text-green-700' :
                      member.skill_level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {member.skill_level || 'Unknown'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <div className="text-4xl mb-4">👥</div>
              <p className="text-gray-500 text-lg">No team members yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

