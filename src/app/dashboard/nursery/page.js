"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function NurseryDashboard() {
  const [plants, setPlants] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Fetch nursery plants & orders from backend
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-yellow-200 to-orange-300 p-6">
      <motion.div className="max-w-6xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-gray-800 mb-6">🏡 Welcome, Nursery Owner!</h1>
        {/* Plants */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Your Plants</h2>
          {/* Map plants here */}
        </section>
        {/* Orders */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Orders for Your Plants</h2>
          {/* Map orders here */}
        </section>
      </motion.div>
    </div>
  );
}