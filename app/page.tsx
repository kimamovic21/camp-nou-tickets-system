"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { format } from "date-fns";

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  status: string;
  stadiumSections: Array<{
    id: string;
    totalCapacity: number;
    soldTickets: number;
  }>;
}

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await axios.get("/api/matches?status=UPCOMING");
        setMatches(response.data);
      } catch (error) {
        console.error("Failed to fetch matches", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (!session) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(/images/camp-nou.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/60 dark:bg-black/70 pointer-events-none"></div>
        <div className="text-center relative z-10">
          <h1 className="text-5xl font-bold text-white mb-4">Camp Nou Tickets</h1>
          <p className="text-2xl text-blue-100 mb-8">
            FC Barcelona Ticket Booking System
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/signin"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 dark:text-white">Upcoming Matches</h1>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-300">Loading matches...</p>
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-300 text-lg">No upcoming matches available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => {
            const totalCapacity = match.stadiumSections.reduce(
              (sum, s) => sum + s.totalCapacity,
              0
            );
            const totalSold = match.stadiumSections.reduce(
              (sum, s) => sum + s.soldTickets,
              0
            );
            const availablePercentage = ((totalCapacity - totalSold) / totalCapacity) * 100;

            return (
              <div
                key={match.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-800 p-6 text-white">
                  <h2 className="text-2xl font-bold mb-2">
                    {match.homeTeam} vs {match.awayTeam}
                  </h2>
                  <p className="text-blue-100">
                    {format(new Date(match.date), "EEEE, MMMM d, yyyy - h:mm a")}
                  </p>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        Available Tickets
                      </span>
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {availablePercentage.toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full transition-all"
                        style={{ width: `${availablePercentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      {totalCapacity - totalSold} / {totalCapacity} tickets available
                    </p>
                  </div>

                  <button
                    onClick={() => 
                      (session.user as any).role === "ADMIN"
                        ? router.push(`/admin/matches/${match.id}`)
                        : router.push(`/matches/${match.id}`)
                    }
                    className="w-full bg-blue-600 dark:bg-blue-700 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
                  >
                    {(session.user as any).role === "ADMIN" ? "See Details" : "Buy Tickets"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
