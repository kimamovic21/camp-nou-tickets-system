"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { format } from "date-fns";
import { toast } from "sonner";

interface Section {
  id: string;
  name: string;
  pricePerTicket: number;
  soldTickets: number;
  totalCapacity: number;
  originalCapacity: number;
  category: string;
}

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  startTime: string;
  competition: string;
  stadiumSections: Section[];
}

const competitionLabels: Record<string, string> = {
  LEAGUE: "League",
  CHAMPIONS_LEAGUE: "UCL",
  CUP: "Cup",
  SUPERCUP: "Super Cup",
  OTHERS: "Others",
};

const getCompetitionLabel = (competition: string): string => {
  return competitionLabels[competition] || competition;
};

export function AdminMatchDetail() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
  const matchId = params.id as string;

  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [updatedSections, setUpdatedSections] = useState<Record<string, number>>({});
  const [editData, setEditData] = useState(() => ({
    homeTeam: "",
    awayTeam: "",
    competition: "",
  }));

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    if ((session.user as any)?.role !== "ADMIN") {
      router.push("/");
      return;
    }

    const fetchMatch = async () => {
      try {
        const response = await axios.get(`/api/matches/${matchId}`);
        setMatch(response.data);
        setEditData({
          homeTeam: response.data.homeTeam,
          awayTeam: response.data.awayTeam,
          competition: response.data.competition,
        });
        const initialCapacities: Record<string, number> = {};
        response.data.stadiumSections.forEach((section: Section) => {
          initialCapacities[section.id] = section.totalCapacity;
        });
        setUpdatedSections(initialCapacities);
        toast.success("Match loaded successfully");
      } catch (error) {
        console.error("Failed to fetch match", error);
        toast.error("Failed to load match details");
      } finally {
        setLoading(false);
      }
    };

    fetchMatch();
  }, [matchId, session, router]);

  const handleCapacityChange = (sectionId: string, newCapacity: number) => {
    const section = match?.stadiumSections.find((s) => s.id === sectionId);
    if (!section) return;

    const maxCapacity = section.totalCapacity;
    if (newCapacity > maxCapacity) {
      toast.error(`Capacity Error`, {
        description: `Maximum capacity for this section is ${maxCapacity} tickets.`,
      });
      return;
    }

    if (newCapacity < section.soldTickets) {
      toast.error(`Capacity Error`, {
        description: `Capacity cannot be less than sold tickets (${section.soldTickets}).`,
      });
      return;
    }

    setUpdatedSections((prev) => ({
      ...prev,
      [sectionId]: newCapacity,
    }));
  };

  const handleUpdateCapacities = async () => {
    if (!match) return;

    try {
      await axios.put(`/api/admin/matches/${match.id}`, {
        homeTeam: editData.homeTeam || match.homeTeam,
        awayTeam: editData.awayTeam || match.awayTeam,
        competition: editData.competition || match.competition,
        stadiumSections: Object.entries(updatedSections).map(([sectionId, capacity]) => ({
          id: sectionId,
          totalCapacity: capacity,
        })),
      });

      toast.success("Match updated successfully! ✅");
      setEditing(false);

      const response = await axios.get(`/api/matches/${matchId}`);
      setMatch(response.data);
      setEditData({
        homeTeam: response.data.homeTeam,
        awayTeam: response.data.awayTeam,
        competition: response.data.competition,
      });
    } catch (error: any) {
      toast.error("Failed to update match", {
        description: error.response?.data?.error || "Something went wrong",
      });
    }
  };

  const handleDeleteMatch = async () => {
    if (!match) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete the match "${match.homeTeam} vs ${match.awayTeam}"? All related orders will be deleted as well.`
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`/api/admin/matches/${match.id}/delete`);
      toast.success("Match deleted successfully! ✅");
      router.push("/admin/matches");
    } catch (error: any) {
      toast.error("Failed to delete match", {
        description: error.response?.data?.error || "Something went wrong",
      });
    }
  };

  if (!session) {
    return <div className="text-center py-12">Redirecting...</div>;
  }

  if (loading || !match) {
    return <div className="text-center py-12">Loading match details...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white">
            {match.homeTeam} vs {match.awayTeam}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {format(new Date(match.date), "EEEE, MMMM d, yyyy - h:mm a")}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/matches"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            ← Back
          </Link>
          <button
            onClick={handleDeleteMatch}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {/* Match Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
          <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">Home Team</p>
          {editing ? (
            <input
              type="text"
              value={editData.homeTeam}
              onChange={(e) => setEditData({ ...editData, homeTeam: e.target.value })}
              className="w-full px-3 py-2 border-2 border-blue-500 rounded-lg font-bold text-gray-900 dark:text-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{match.homeTeam}</p>
          )}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
          <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">Away Team</p>
          {editing ? (
            <input
              type="text"
              value={editData.awayTeam}
              onChange={(e) => setEditData({ ...editData, awayTeam: e.target.value })}
              className="w-full px-3 py-2 border-2 border-blue-500 rounded-lg font-bold text-gray-900 dark:text-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{match.awayTeam}</p>
          )}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
          <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">Competition</p>
          {editing ? (
            <select
              value={editData.competition}
              onChange={(e) => setEditData({ ...editData, competition: e.target.value })}
              className="w-full px-3 py-2 border-2 border-blue-500 rounded-lg font-bold text-gray-900 dark:text-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Competition</option>
              <option value="LEAGUE">League</option>
              <option value="CHAMPIONS_LEAGUE">UCL</option>
              <option value="CUP">Cup</option>
              <option value="SUPERCUP">Super Cup</option>
              <option value="OTHERS">Others</option>
            </select>
          ) : (
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{getCompetitionLabel(match.competition)}</p>
          )}
        </div>
      </div>

      {/* Stadium Sections Management */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold dark:text-white">Stadium Sections & Details</h2>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              ✏️ Edit Match
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {match.stadiumSections.map((section) => {
            const maxCapacity = section.totalCapacity;
            const availableTickets = section.totalCapacity - section.soldTickets;
            const soldPercentage = (section.soldTickets / section.totalCapacity) * 100;

            return (
              <div
                key={section.id}
                className="border-2 border-blue-200 dark:border-blue-700 rounded-lg p-6 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent"
              >
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {section.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Category: <span className="font-semibold">{section.category}</span>
                      </p>
                    </div>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      €{section.pricePerTicket}
                    </span>
                  </div>
                </div>

                {/* Capacity Display and Edit */}
                <div className="mb-4 p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Capacity</p>
                  {editing ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max={maxCapacity}
                        value={updatedSections[section.id] || 0}
                        onChange={(e) =>
                          handleCapacityChange(section.id, parseInt(e.target.value) || 0)
                        }
                        className="flex-1 px-3 py-2 border-2 border-blue-500 rounded-lg font-bold text-gray-900 dark:text-white dark:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        (Max: {maxCapacity})
                      </span>
                    </div>
                  ) : (
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {updatedSections[section.id] || section.totalCapacity}
                    </p>
                  )}
                </div>

                {/* Sold Tickets Progress */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Sold Tickets
                    </span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                      {soldPercentage.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all"
                      style={{ width: `${soldPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    {section.soldTickets} / {section.totalCapacity} sold
                  </p>
                </div>

                {/* Available Tickets */}
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-700">
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">
                    📍 Available Tickets
                  </p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {availableTickets}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        {editing && (
          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleUpdateCapacities}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors transform hover:scale-105"
            >
              ✅ Save Changes
            </button>
            <button
              onClick={() => {
                setEditing(false);
                if (match) {
                  setEditData({
                    homeTeam: match.homeTeam,
                    awayTeam: match.awayTeam,
                    competition: match.competition,
                  });
                  const initialCapacities: Record<string, number> = {};
                  match.stadiumSections.forEach((section) => {
                    initialCapacities[section.id] = section.totalCapacity;
                  });
                  setUpdatedSections(initialCapacities);
                }
              }}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              ❌ Cancel
            </button>
          </div>
        )}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-6 rounded-lg border border-green-200 dark:border-green-700">
          <p className="text-green-600 dark:text-green-400 text-sm font-medium mb-2">Total Sold Tickets</p>
          <p className="text-3xl font-bold text-green-700 dark:text-green-400">
            {match.stadiumSections.reduce((sum, s) => sum + s.soldTickets, 0)}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-6 rounded-lg border border-purple-200 dark:border-purple-700">
          <p className="text-purple-600 dark:text-purple-400 text-sm font-medium mb-2">Total Available</p>
          <p className="text-3xl font-bold text-purple-700 dark:text-purple-400">
            {match.stadiumSections.reduce(
              (sum, s) => sum + (s.totalCapacity - s.soldTickets),
              0
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
