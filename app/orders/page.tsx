"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { format } from "date-fns";
import { toast } from "sonner";

interface OrderItem {
  id: string;
  quantity: number;
  pricePerTicket: number;
  subtotal: number;
  section: {
    id: string;
    name: string;
  };
}

interface Order {
  id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
  match: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    date: string;
  };
  orderItems: OrderItem[];
}

export default function OrdersPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    // Admin users cannot access orders
    if ((session.user as any)?.role === "ADMIN") {
      router.push("/admin");
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await axios.get("/api/orders");
        setOrders(response.data);
        if (response.data.length > 0) {
          toast.success("Orders loaded successfully", {
            description: `You have ${response.data.length} order${response.data.length > 1 ? "s" : ""}`,
          });
        }
      } catch (error) {
        console.error("Failed to fetch orders", error);
        toast.error("Failed to load orders", {
          description: "Please try again later",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, router]);

  if (!session) {
    return <div className="text-center py-12">Redirecting...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-5xl font-bold mb-2 text-gray-900 dark:text-white">My Orders</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Your purchased tickets for Barcelona matches</p>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎫</div>
            <p className="text-gray-600 dark:text-gray-400">Loading your orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl border-2 border-blue-200 dark:border-blue-700">
            <div className="text-6xl mb-4">🎫</div>
            <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-6">
              You haven't purchased any tickets yet.
            </p>
            <a
              href="/"
              className="inline-block bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-all transform hover:scale-105"
            >
              Browse Matches
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow"
              >
                {/* Header with match info */}
                <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 p-6 text-white">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold mb-2">
                        🔵 {order.match.homeTeam} <span className="text-blue-200 mx-2">vs</span> {order.match.awayTeam}
                      </h2>
                      <div className="flex items-center gap-2 text-blue-100">
                        <span>📅</span>
                        <p className="text-base">
                          {format(new Date(order.match.date), "EEEE, MMMM d, yyyy - h:mm a")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-blue-200 text-sm mb-2 font-mono">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                      <p className="text-blue-100 text-sm mb-3">
                        {format(new Date(order.createdAt), "MMM d, yyyy")}
                      </p>
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                        order.status === "COMPLETED" 
                          ? "bg-green-500 text-white" 
                          : order.status === "PENDING"
                          ? "bg-yellow-500 text-white"
                          : "bg-red-500 text-white"
                      }`}>
                        ✓ {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tickets section */}
                <div className="p-8">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                      🎟️ Tickets Purchased
                    </h3>
                    <div className="space-y-3">
                      {order.orderItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                        >
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white text-lg">
                              {item.section.name}
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                              {item.quantity} ticket{item.quantity > 1 ? "s" : ""} @ €{item.pricePerTicket}
                            </p>
                          </div>
                          <p className="font-bold text-blue-700 dark:text-blue-400 text-xl">
                            €{item.subtotal.toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="border-t-2 border-gray-200 dark:border-gray-700 pt-6 flex justify-between items-center bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-4 rounded-lg">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Total Amount:</span>
                    <span className="text-4xl font-bold text-blue-700 dark:text-blue-400">
                      €{order.totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
