// app/events/[id]/page.js
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { eventAPI } from '@/lib/api';

export default function EventDetailPage() {
  const params = useParams();
  const [event, setEvent] = useState(null);
  const [summary, setSummary] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchEventData();
  }, [params.id]);

  const fetchEventData = async () => {
    try {
      setLoading(true);
      const [eventRes, summaryRes, participantsRes, leaderboardRes] = await Promise.all([
        eventAPI.getOne(params.id),
        eventAPI.getSummary(params.id).catch(() => ({ data: { data: null } })),
        eventAPI.getParticipants(params.id).catch(() => ({ data: { data: [] } })),
        eventAPI.getLeaderboard(params.id).catch(() => ({ data: { data: [] } }))
      ]);
      
      setEvent(eventRes.data.data);
      setSummary(summaryRes.data.data);
      setParticipants(participantsRes.data.data);
      setLeaderboard(leaderboardRes.data.data);
    } catch (error) {
      console.error('Error fetching event data:', error);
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

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h2>
          <Link href="/events" className="text-blue-600 hover:underline">
            ← Back to Events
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
              <Link href="/players" className="text-gray-700 hover:text-blue-600">Players</Link>
              <Link href="/events" className="text-blue-600 font-semibold">Events</Link>
              <Link href="/matches" className="text-gray-700 hover:text-blue-600">Matches</Link>
              <Link href="/teams" className="text-gray-700 hover:text-blue-600">Teams</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/events" className="text-blue-600 hover:underline mb-6 inline-block">
          ← Back to Events
        </Link>

        {/* Event Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-sm p-8 mb-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">{event.event_name}</h1>
              <p className="text-blue-100 text-lg">{event.sport_type} • {event.event_type}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium bg-white ${
              event.event_status === 'Upcoming' ? 'text-blue-700' :
              event.event_status === 'Ongoing' ? 'text-green-700' :
              event.event_status === 'Completed' ? 'text-gray-700' :
              'text-red-700'
            }`}>
              {event.event_status}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 font-medium border-b-2 transition ${
                  activeTab === 'overview' 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('participants')}
                className={`py-4 font-medium border-b-2 transition ${
                  activeTab === 'participants' 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Participants ({participants.length})
              </button>
              <button
                onClick={() => setActiveTab('leaderboard')}
                className={`py-4 font-medium border-b-2 transition ${
                  activeTab === 'leaderboard' 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Leaderboard
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Event Details</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Format:</span>
                        <span className="font-medium">{event.format}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Start Date:</span>
                        <span className="font-medium">{new Date(event.start_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">End Date:</span>
                        <span className="font-medium">{new Date(event.end_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Registration Deadline:</span>
                        <span className="font-medium">{new Date(event.registration_deadline).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Event Type:</span>
                        <span className="font-medium">{event.is_team_based ? 'Team-based' : 'Individual'}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Participation</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-500">Participants</span>
                          <span className="font-medium">{event.current_participants}/{event.max_participants}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-blue-600 h-3 rounded-full transition-all"
                            style={{ width: `${(event.current_participants / event.max_participants) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      {summary && (
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <div className="text-2xl font-bold text-blue-600">{summary.total_matches || 0}</div>
                            <div className="text-sm text-gray-600">Total Matches</div>
                          </div>
                          <div className="bg-green-50 p-4 rounded-lg text-center">
                            <div className="text-2xl font-bold text-green-600">{summary.completed_matches || 0}</div>
                            <div className="text-sm text-gray-600">Completed</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Participants Tab */}
            {activeTab === 'participants' && (
              <div>
                {participants.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {participants.map((participant, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        {participant.player_id ? (
                          <div>
                            <p className="font-semibold">{participant.first_name} {participant.last_name}</p>
                            <p className="text-sm text-gray-500">{participant.email}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-semibold">{participant.team_name}</p>
                            <p className="text-sm text-gray-500">Team</p>
                          </div>
                        )}
                        <div className="mt-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            participant.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                            participant.status === 'Waitlisted' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {participant.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">No participants yet</p>
                )}
              </div>
            )}

            {/* Leaderboard Tab */}
            {activeTab === 'leaderboard' && (
              <div>
                {leaderboard.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Rank</th>
                          <th className="text-left py-3 px-4">Player</th>
                          <th className="text-center py-3 px-4">Played</th>
                          <th className="text-center py-3 px-4">Won</th>
                          <th className="text-center py-3 px-4">Lost</th>
                          <th className="text-center py-3 px-4">Win %</th>
                          <th className="text-center py-3 px-4">Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leaderboard.map((player) => (
                          <tr key={player.player_id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <span className="font-bold text-blue-600">#{player.event_rank}</span>
                            </td>
                            <td className="py-3 px-4">{player.player_name}</td>
                            <td className="text-center py-3 px-4">{player.matches_played}</td>
                            <td className="text-center py-3 px-4 text-green-600 font-medium">{player.matches_won}</td>
                            <td className="text-center py-3 px-4 text-red-600">{player.matches_lost}</td>
                            <td className="text-center py-3 px-4 font-medium">{player.win_percentage}%</td>
                            <td className="text-center py-3 px-4">{player.total_score}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">No leaderboard data available</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}