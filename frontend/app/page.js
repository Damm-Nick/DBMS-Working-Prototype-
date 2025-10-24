// app/page.js
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">SportEvent</h1>
            </div>
            <div className="flex space-x-8">
              <Link href="/players" className="text-gray-700 hover:text-blue-600 font-medium">
                Players
              </Link>
              <Link href="/events" className="text-gray-700 hover:text-blue-600 font-medium">
                Events
              </Link>
              <Link href="/matches" className="text-gray-700 hover:text-blue-600 font-medium">
                Matches
              </Link>
              <Link href="/teams" className="text-gray-700 hover:text-blue-600 font-medium">
                Teams
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Sports Event Registration & Scheduling
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Manage tournaments, track players, schedule matches, and view live statistics
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              href="/players"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View Players
            </Link>
            <Link 
              href="/events"
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Browse Events
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-blue-600">30+</div>
            <div className="text-gray-600 mt-2">Players</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-green-600">10+</div>
            <div className="text-gray-600 mt-2">Events</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-purple-600">12+</div>
            <div className="text-gray-600 mt-2">Matches</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-orange-600">8+</div>
            <div className="text-gray-600 mt-2">Teams</div>
          </div>
        </div>
      </div>
    </div>
  );
}