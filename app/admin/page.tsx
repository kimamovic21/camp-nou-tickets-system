"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { format } from "date-fns";

interface StadiumSectionStats {
  id: string;
  name: string;
  category: string;
  totalCapacity: number;
  soldTickets: number;
  availableTickets: number;
  pricePerTicket: number;
  revenue: number;
}

interface MatchStats {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  status: string;
  totalTicketsSold: number;
  totalRevenue: number;
  sections: StadiumSectionStats[];
}

export default function AdminDashboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<MatchStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    if (!session || (session.user as any)?.role !== "ADMIN") {
      router.push("/");
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await axios.get("/api/admin/stats");
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [session, router]);

  const handleUpdateSales = async (sectionId: string) => {
    try {
      await axios.patch("/api/admin/sections", {
        sectionId,
        soldTickets: parseInt(editValue),
      });
      setEditingSection(null);
      // Refresh stats
      const response = await axios.get("/api/admin/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Failed to update sales", error);
      alert("Failed to update sales");
    }
  };

  if (!session || (session.user as any)?.role !== "ADMIN") {
    return <div className="text-center py-12 text-white">Redirecting...</div>;
  }

  if (loading) {
    return <div className="text-center py-12 text-white">Loading dashboard...</div>;
  }

  const totalRevenue = stats.reduce((sum, match) => sum + match.totalRevenue, 0);
  const totalTicketsSold = stats.reduce((sum, match) => sum + match.totalTicketsSold, 0);

  return (
    <div className="min-h-screen bg-gray-950 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          <Link
            href="/admin/matches"
            className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800"
          >
            Manage Matches
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white p-6 rounded-lg shadow-lg">
            <p className="text-blue-100 text-sm font-medium">Total Revenue</p>
            <p className="text-4xl font-bold">€{totalRevenue.toFixed(2)}</p>
          </div>

          <div className="bg-gradient-to-br from-red-600 to-red-800 text-white p-6 rounded-lg shadow-lg">
            <p className="text-red-100 text-sm font-medium">Tickets Sold</p>
            <p className="text-4xl font-bold">{totalTicketsSold}</p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-red-600 text-white p-6 rounded-lg shadow-lg">
            <p className="text-blue-100 text-sm font-medium">Total Matches</p>
            <p className="text-4xl font-bold">{stats.length}</p>
          </div>
        </div>

        {/* Matches Table */}
        <div className="space-y-6">
          {stats.map((match) => (
            <div
              key={match.id}
              className="bg-gray-900 dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden border border-gray-700"
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      {match.homeTeam} vs {match.awayTeam}
                    </h2>
                    <p className="text-blue-100">
                      {format(new Date(match.date), "EEEE, MMMM d, yyyy")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg mb-2">
                      Revenue: <span className="font-bold">€{match.totalRevenue.toFixed(2)}</span>
                    </p>
                    <p className="text-sm">
                      Tickets Sold: <span className="font-bold">{match.totalTicketsSold}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-900 dark:bg-gray-900 overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-gray-800 dark:bg-gray-800">
                    <tr>
                      <th className="text-left p-3 font-semibold text-white border-b border-gray-700">Section</th>
                      <th className="text-left p-3 font-semibold text-white border-b border-gray-700">Category</th>
                      <th className="text-center p-3 font-semibold text-white border-b border-gray-700">Capacity</th>
                      <th className="text-center p-3 font-semibold text-white border-b border-gray-700">Sold</th>
                      <th className="text-center p-3 font-semibold text-white border-b border-gray-700">Available</th>
                      <th className="text-right p-3 font-semibold text-white border-b border-gray-700">Price</th>
                      <th className="text-right p-3 font-semibold text-white border-b border-gray-700">Revenue</th>
                      <th className="text-center p-3 font-semibold text-white border-b border-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {match.sections.map((section) => (
                      <tr key={section.id} className="border-b border-gray-700 hover:bg-gray-800 transition-colors">
                        <td className="p-3 text-white">{section.name}</td>
                        <td className="p-3 text-white">{section.category}</td>
                        <td className="text-center p-3 text-white font-medium">{section.totalCapacity}</td>
                        <td className="text-center p-3 font-semibold text-blue-400">
                          {editingSection === section.id ? (
                            <input
                              type="number"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="w-20 px-2 py-1 border border-blue-500 rounded bg-gray-700 text-white"
                              min="0"
                              max={section.totalCapacity}
                            />
                          ) : (
                            section.soldTickets
                          )}
                        </td>
                        <td className="text-center p-3 text-white font-medium">{section.availableTickets}</td>
                        <td className="text-right p-3 text-white">€{section.pricePerTicket}</td>
                        <td className="text-right p-3 font-bold text-green-400">
                          €{section.revenue.toFixed(2)}
                        </td>
                        <td className="text-center p-3">
                          {editingSection === section.id ? (
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => handleUpdateSales(section.id)}
                                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 font-medium"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingSection(null)}
                                className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700 font-medium"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingSection(section.id);
                                setEditValue(section.soldTickets.toString());
                              }}
                              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 font-medium"
                            >
                              Edit
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
