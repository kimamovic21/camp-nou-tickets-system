"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { format } from "date-fns";
import { toast } from "sonner";

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  status: string;
  createdAt: string;
}

export default function AdminMatchesPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    awayTeam: "",
    competition: "LEAGUE",
    date: "",
    startTime: "",
    stadiumCapacity: 105000,
  });

  useEffect(() => {
    if (!session || (session.user as any)?.role !== "ADMIN") {
      router.push("/");
      return;
    }

    const fetchMatches = async () => {
      try {
        const response = await axios.get("/api/matches?status=UPCOMING");
        setMatches(response.data);
      } catch (error) {
        console.error("Failed to fetch matches", error);
        toast.error("Failed to load matches");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [session, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await axios.post("/api/admin/matches", {
        awayTeam: formData.awayTeam,
        competition: formData.competition,
        date: `${formData.date}T${formData.startTime}:00`,
      });

      if (response.status === 201) {
        toast.success("Match created successfully!", {
          description: `Barcelona vs ${formData.awayTeam} on ${format(new Date(`${formData.date}T${formData.startTime}`), "MMMM d, yyyy")}`,
        });
        setFormData({ awayTeam: "", competition: "LEAGUE", date: "", startTime: "", stadiumCapacity: 105000 });
        setShowForm(false);
        
        const matchesResponse = await axios.get("/api/matches?status=UPCOMING");
        setMatches(matchesResponse.data);
      }
    } catch (error: any) {
      toast.error("Failed to create match", {
        description: error.response?.data?.error || "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!session || (session.user as any)?.role !== "ADMIN") {
    return <div className="text-center py-12">Redirecting...</div>;
  }

  if (loading) {
    return <div className="text-center py-12">Loading matches...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-2">Manage Matches</h1>
            <p className="text-gray-600 dark:text-gray-400">Barcelona vs Opponent - Create upcoming matches</p>
          </div>
          <Link
            href="/admin"
            className="bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-all transform hover:scale-105"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Create Match Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden mb-8 border border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-white">
            <h2 className="text-2xl font-bold">Create New Match</h2>
            <p className="text-blue-100 text-sm mt-1">Barcelona vs Opponent with automatic stadium sections</p>
          </div>

          <div className="p-8">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <span>+</span> Create New Match
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Barcelona always home team */}
                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Home Team
                  </label>
                  <div className="text-xl font-bold text-blue-700 dark:text-blue-400">🔵 Barcelona</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Away Team <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="awayTeam"
                      value={formData.awayTeam}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                      placeholder="e.g., Real Madrid, Atletico Madrid"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Competition <span className="text-red-600">*</span>
                    </label>
                    <select
                      name="competition"
                      value={formData.competition}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                    >
                      <option value="LEAGUE">La Liga</option>
                      <option value="CHAMPIONS_LEAGUE">Champions League</option>
                      <option value="CUP">Copa del Rey</option>
                      <option value="SUPERCUP">Supercup</option>
                      <option value="OTHERS">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Stadium Capacity <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="number"
                      name="stadiumCapacity"
                      value={formData.stadiumCapacity}
                      onChange={handleInputChange}
                      disabled
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all opacity-75 cursor-not-allowed"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Fixed at 105,000 seats: South 15K + North 15K + West 37.5K + East 37.5K
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Start Time <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="time"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-lg font-semibold shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {submitting ? "Creating..." : "Create Match"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Matches List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
            <h2 className="text-2xl font-bold">Upcoming Matches</h2>
            <p className="text-red-100 text-sm mt-1">{matches.length} match{matches.length !== 1 ? "es" : ""}</p>
          </div>

          <div className="p-8">
            {matches.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏟️</div>
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">No upcoming matches yet</p>
                <p className="text-gray-500 dark:text-gray-500 mt-2">Create one to get started!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {matches.map((match, index) => (
                  <div
                    key={match.id}
                    className="p-6 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-600 dark:hover:border-blue-500 transition-all hover:shadow-lg group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          <span className="text-blue-600">🔴 {match.homeTeam}</span> <span className="text-gray-400 dark:text-gray-500 mx-2">vs</span> <span className="text-orange-600">{match.awayTeam}</span>
                        </h3>
                        <div className="flex items-center gap-4 mt-3 text-sm">
                          <span className="flex items-center gap-2">
                            <span className="text-gray-500 dark:text-gray-400">📅</span>
                            <span className="text-gray-900 dark:text-gray-100 font-medium">
                              {format(new Date(match.date), "EEEE, MMMM d, yyyy")}
                            </span>
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="text-gray-500 dark:text-gray-400">🕐</span>
                            <span className="text-gray-900 dark:text-gray-100 font-medium">
                              {format(new Date(match.date), "h:mm a")}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Link
                          href={`/admin/matches/${match.id}`}
                          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg font-semibold shadow-md transition-all transform hover:scale-105"
                        >
                          Edit Sections
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
