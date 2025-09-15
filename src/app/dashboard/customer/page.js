"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomerDashboard() {
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    // Fetch customer orders & subscriptions from backend
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-blue-200 to-purple-300 p-6">
      <motion.div className="max-w-6xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-gray-800 mb-6">🌱 Welcome, Customer!</h1>
        {/* Orders */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>
          {/* Map orders here */}
        </section>
        {/* Subscriptions */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Your Subscriptions</h2>
          {/* Map subscriptions here */}
        </section>
      </motion.div>
    </div>
  );
}