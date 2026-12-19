"use client";

import { useEffect, useState, Suspense } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { StadiumMap } from "@/components/stadium-map";
import { PaymentForm } from "@/components/payment-form";
import { format } from "date-fns";
import { toast } from "sonner";

interface Section {
  id: string;
  name: string;
  pricePerTicket: number;
  soldTickets: number;
  totalCapacity: number;
}

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  startTime: string;
  stadiumSections: Section[];
}

interface CartItem {
  sectionId: string;
  quantity: number;
  section: Section;
}

function MatchDetailContent() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
  const matchId = params.id as string;
  const isAdmin = (session?.user as any)?.role === "ADMIN";

  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSections, setSelectedSections] = useState<Set<string>>(new Set());
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [paymentStep, setPaymentStep] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    const fetchMatch = async () => {
      try {
        const response = await axios.get(`/api/matches/${matchId}`);
        setMatch(response.data);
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

  const handleSectionSelect = (sectionId: string) => {
    const newSelected = new Set(selectedSections);
    if (newSelected.has(sectionId)) {
      newSelected.delete(sectionId);
      setQuantities((prev) => {
        const updated = { ...prev };
        delete updated[sectionId];
        return updated;
      });
    } else {
      newSelected.add(sectionId);
      setQuantities((prev) => ({ ...prev, [sectionId]: 1 }));
    }
    setSelectedSections(newSelected);
  };

  const handleQuantityChange = (sectionId: string, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [sectionId]: Math.max(1, quantity),
    }));
  };

  const calculateTotal = () => {
    if (!match) return 0;
    return match.stadiumSections.reduce((total, section) => {
      if (selectedSections.has(section.id)) {
        const quantity = quantities[section.id] || 1;
        return total + section.pricePerTicket * quantity;
      }
      return total;
    }, 0);
  };

  const getTotalTickets = () => {
    return Array.from(selectedSections).reduce(
      (sum, sectionId) => sum + (quantities[sectionId] || 1),
      0
    );
  };

  const handleProceedToPayment = () => {
    if (selectedSections.size === 0) {
      toast.error("Please select at least one section");
      return;
    }

    const totalTickets = getTotalTickets();
    if (totalTickets > 4) {
      toast.error("Maximum 4 tickets allowed per purchase", {
        description: `You selected ${totalTickets} tickets. Please reduce to 4 or fewer.`,
      });
      return;
    }

    setPaymentStep(true);
  };

  const handlePayment = async (paymentData: any) => {
    setSubmitting(true);
    try {
      const orderItems = Array.from(selectedSections).map((sectionId) => ({
        sectionId,
        quantity: quantities[sectionId] || 1,
      }));

      const response = await axios.post("/api/orders", {
        matchId,
        items: orderItems,
        ...paymentData,
      });

      if (response.status === 201) {
        toast.success("Order placed successfully! 🎉", {
          description: `You have purchased tickets for Barcelona vs ${match?.awayTeam}. Total: €${calculateTotal().toFixed(2)}`,
        });
        setTimeout(() => {
          router.push("/orders");
        }, 1500);
      }
    } catch (error: any) {
      toast.error("Failed to place order", {
        description: error.response?.data?.error || "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!session) {
    return <div className="text-center py-12">Redirecting...</div>;
  }

  if (loading || !match) {
    return <div className="text-center py-12">Loading match details...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          {match.homeTeam} vs {match.awayTeam}
        </h1>
        <p className="text-gray-600 text-lg">
          {format(new Date(match.date), "EEEE, MMMM d, yyyy - h:mm a")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stadium Map */}
        <div className="lg:col-span-2">
          <StadiumMap
            sections={match.stadiumSections}
            selectedSections={selectedSections}
            onSectionSelect={handleSectionSelect}
          />
        </div>

        {/* Cart and Payment - Only for non-admin users */}
        <div>
          {isAdmin ? (
            // Admin view - See Details
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-6 rounded-lg shadow-lg sticky top-20 border-2 border-blue-600 text-white">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">ℹ️</span>
                <h2 className="text-2xl font-bold">Match Details</h2>
              </div>

              <div className="space-y-5">
                <div className="bg-blue-800/50 p-4 rounded-lg">
                  <p className="text-blue-100 text-sm font-medium mb-1">Home Team</p>
                  <p className="text-2xl font-bold text-white">{match?.homeTeam}</p>
                </div>

                <div className="bg-blue-800/50 p-4 rounded-lg">
                  <p className="text-blue-100 text-sm font-medium mb-1">Away Team</p>
                  <p className="text-2xl font-bold text-white">{match?.awayTeam}</p>
                </div>

                <div className="bg-blue-800/50 p-4 rounded-lg">
                  <p className="text-blue-100 text-sm font-medium mb-1">Date & Time</p>
                  <p className="text-lg font-semibold text-white">
                    {match && format(new Date(match.date), "MMM d, yyyy - h:mm a")}
                  </p>
                </div>

                <div className="bg-blue-800/50 p-4 rounded-lg">
                  <p className="text-blue-100 text-sm font-medium mb-2">Stadium Sections</p>
                  <div className="space-y-2">
                    {match?.stadiumSections.map((section) => (
                      <div key={section.id} className="flex justify-between items-center bg-blue-900/40 p-2 rounded">
                        <span className="font-medium text-blue-100">{section.name}</span>
                        <div className="flex gap-3">
                          <span className="text-blue-200">€{section.pricePerTicket}</span>
                          <span className="text-green-300 font-semibold">
                            {section.totalCapacity - section.soldTickets}/{section.totalCapacity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-blue-600 pt-4 mt-4">
                  <p className="text-blue-100 text-xs text-center mb-3">
                    👨‍💼 Admin View - Ticket sales management only
                  </p>
                  <Link
                    href="/admin/matches"
                    className="block text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                  >
                    ← Back to Admin Panel
                  </Link>
                </div>
              </div>
            </div>
          ) : !paymentStep ? (
            // Regular user - Select Tickets
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg sticky top-20 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Select Tickets</h2>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {match?.stadiumSections.map((section) => (
                  <div
                    key={section.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedSections.has(section.id)
                        ? "border-blue-700 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-600"
                        : "border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
                    }`}
                    onClick={() => handleSectionSelect(section.id)}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-base">
                        {section.name}
                      </h3>
                      <span className="text-blue-700 dark:text-blue-400 font-bold text-lg">
                        €{section.pricePerTicket}
                      </span>
                    </div>

                    {selectedSections.has(section.id) && (
                      <div className="flex items-center gap-3 mt-3 bg-blue-100 dark:bg-blue-900/50 p-3 rounded">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Qty:
                        </label>
                        <div className="flex items-center border-2 border-blue-700 rounded-lg">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const current = quantities[section.id] || 1;
                              if (current > 1) {
                                handleQuantityChange(section.id, current - 1);
                              }
                            }}
                            className="px-3 py-2 text-blue-700 dark:text-blue-400 font-bold hover:bg-blue-200 dark:hover:bg-blue-800"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            max={
                              section.totalCapacity - section.soldTickets
                            }
                            value={quantities[section.id] || 1}
                            onChange={(e) =>
                              handleQuantityChange(
                                section.id,
                                parseInt(e.target.value) || 1
                              )
                            }
                            onClick={(e) => e.stopPropagation()}
                            className="w-14 px-2 py-2 border-0 text-center font-bold text-lg text-gray-900 dark:text-white bg-transparent focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const current = quantities[section.id] || 1;
                              const max = section.totalCapacity - section.soldTickets;
                              if (current < max) {
                                handleQuantityChange(section.id, current + 1);
                              }
                            }}
                            className="px-3 py-2 text-blue-700 dark:text-blue-400 font-bold hover:bg-blue-200 dark:hover:bg-blue-800"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 font-medium">
                      📍 Available: <span className="font-bold text-green-600 dark:text-green-400">{section.totalCapacity - section.soldTickets}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg mb-4">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    📋 Tickets Selected: <span className="text-blue-700 dark:text-blue-400">{getTotalTickets()}/4</span>
                  </div>
                  <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all" 
                      style={{ width: `${Math.min((getTotalTickets() / 4) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between mb-4">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Total:</span>
                  <span className="text-3xl font-bold text-blue-700 dark:text-blue-400">
                    €{calculateTotal().toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleProceedToPayment}
                  disabled={selectedSections.size === 0 || getTotalTickets() > 4}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-lg font-semibold shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {getTotalTickets() > 4 ? "Reduce to 4 or fewer tickets" : "Proceed to Payment"}
                </button>
              </div>
            </div>
          ) : (
            <PaymentForm
              totalPrice={calculateTotal()}
              onSubmit={handlePayment}
              loading={submitting}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function MatchDetailPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <MatchDetailContent />
    </Suspense>
  );
}
