// app/matches/[id]/page.js
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { matchAPI } from '@/lib/api';

export default function MatchDetailPage() {
  const params = useParams();
  const [match, setMatch] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatchData();
  }, [params.id]);

  const fetchMatchData = async () => {
    try {
      setLoading(true);
      const [matchRes, participantsRes, logsRes] = await Promise.all([
        matchAPI.getOne(params.id),
        matchAPI.getParticipants(params.id).catch(() => ({ data: { data: [] } })),
        matchAPI.getLogs(params.id).catch(() => ({ data: { data: [] } }))
      ]);
      
      setMatch(matchRes.data.data);
      setParticipants(participantsRes.data.data);
      setLogs(logsRes.data.data);
    } catch (error) {
      console.error('Error fetching match data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Match Not Found</h2>
          <Link href="/matches" className="text-blue-600 hover:underline">
            ← Back to Matches
          </Link>
        </div>
      </div>
    );
  }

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
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/matches" className="text-blue-600 hover:underline mb-8 inline-flex items-center font-medium">
          ← Back to Matches
        </Link>

        {/* Match Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl p-12 mb-8 text-white">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-extrabold mb-2">{match.round_name}</h1>
              <p className="text-blue-100 text-lg">{match.event_name}</p>
            </div>
            <span className={`px-4 py-2 rounded-xl font-semibold border-2 ${getStatusColor(match.match_status)} bg-white`}>
              {match.match_status}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-blue-100 text-sm">Date</p>
              <p className="text-xl font-bold">{new Date(match.match_date).toLocaleDateString()}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-blue-100 text-sm">Time</p>
              <p className="text-xl font-bold">{match.match_time}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-blue-100 text-sm">Venue</p>
              <p className="text-xl font-bold">{match.venue_name || 'TBD'}</p>
            </div>
          </div>
        </div>

        {/* Participants */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-gray-100">
          <h2 className="section-title">Participants</h2>
          {participants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {participants.map((participant) => (
                <div key={participant.participant_id} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      {participant.first_name ? (
                        <h3 className="text-2xl font-bold text-gray-900">
                          {participant.first_name} {participant.last_name}
                        </h3>
                      ) : (
                        <h3 className="text-2xl font-bold text-gray-900">
                          {participant.team_name}
                        </h3>
                      )}
                      {participant.email && (
                        <p className="text-gray-500 text-sm mt-1">{participant.email}</p>
                      )}
                    </div>
                    {participant.result && (
                      <span className={`px-4 py-2 rounded-xl font-bold text-lg ${
                        participant.result === 'Win' ? 'bg-green-100 text-green-700 border-2 border-green-300' :
                        participant.result === 'Loss' ? 'bg-red-100 text-red-700 border-2 border-red-300' :
                        'bg-gray-100 text-gray-700 border-2 border-gray-300'
                      }`}>
                        {participant.result}
                      </span>
                    )}
                  </div>
                  {participant.score !== null && (
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <p className="text-sm text-gray-600 mb-1">Score</p>
                      <p className="text-4xl font-extrabold text-blue-600">{participant.score}</p>
                    </div>
                  )}
                  {participant.performance_notes && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-sm text-gray-700">{participant.performance_notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-lg">No participants assigned yet</p>
            </div>
          )}
        </div>

        {/* Match Logs */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h2 className="section-title">Match Timeline</h2>
          {logs.length > 0 ? (
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-indigo-600"></div>
              <div className="space-y-6">
                {logs.map((log) => (
                  <div key={log.log_id} className="relative pl-16">
                    <div className="absolute left-6 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md"></div>
                    <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-4 border border-blue-100 hover:shadow-md transition-all duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-semibold">
                          {log.event_type}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(log.log_time).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium">{log.description}</p>
                      {log.first_name && (
                        <p className="text-sm text-gray-500 mt-2">
                          By: {log.first_name} {log.last_name}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <div className="text-4xl mb-4">📝</div>
              <p className="text-gray-500 text-lg">No match logs available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}