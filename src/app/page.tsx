// app/page.js
import Link from "next/link";
import { ArrowRight, Leaf, Truck, Sprout, BarChart3, Quote } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-green-200 blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-green-300 blur-3xl opacity-20 animate-pulse"></div>

      {/* ========== HERO SECTION ========== */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto pt-24 pb-16">
        {/* Logo + Name */}
        <div className="flex items-center gap-2 mb-4">
          <Leaf className="w-10 h-10 text-green-600 animate-bounce" />
          <h1 className="text-5xl sm:text-6xl font-extrabold text-green-700 drop-shadow-lg">
            BloomBuddy
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-lg sm:text-xl text-gray-600 mb-6 leading-relaxed">
          Your <span className="font-semibold text-green-700">smart partner</span>{" "}
          for plant care, subscriptions & terrace gardens 🌿
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 mb-10">
          <Link
            href="/register"
            className="group px-6 py-3 rounded-xl bg-green-600 text-white font-medium shadow-lg hover:shadow-2xl hover:bg-green-700 transition transform hover:-translate-y-1"
          >
            Register Now
            <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl border border-green-600 text-green-700 font-medium shadow-md hover:bg-green-50 transition transform hover:-translate-y-1"
          >
            Login
          </Link>
        </div>

        {/* Hero Image */}
        <div className="w-full max-w-2xl">
          <img
            src="/BG.jpeg"
            alt="Plant Care Illustration"
            className="rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Scroll Hint */}
        <div className="absolute bottom-6 animate-bounce text-gray-500">
          ↓ Scroll to explore
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section className="relative z-10 bg-white py-20 px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-700 mb-12">
          Why Choose BloomBuddy?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center bg-green-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Sprout className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              Personalized Plant Care
            </h3>
            <p className="text-gray-600">
              Get expert visits & tailored plant care schedules to keep your
              plants thriving.
            </p>
            <img
              src="/BG.jpeg"
              alt="Plant Care"
              className="mt-6 w-40"
            />
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center bg-green-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Truck className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              Premium Delivery
            </h3>
            <p className="text-gray-600">
              Get plants, fertilizers & supplies delivered right to your home.
            </p>
            <img
              src="https://illustrations.popsy.co/green/delivery.svg"
              alt="Delivery"
              className="mt-6 w-40"
            />
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center bg-green-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <BarChart3 className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              Smart Dashboard
            </h3>
            <p className="text-gray-600">
              Track subscriptions, visits & plant health all in one place.
            </p>
            <img
              src="https://illustrations.popsy.co/green/dashboard.svg"
              alt="Dashboard"
              className="mt-6 w-40"
            />
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section className="relative z-10 bg-green-50 py-20 px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-700 mb-12">
          What Our Users Say 🌟
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Aarav Patel",
              text: "PrakritiMitra completely transformed my terrace garden. The experts really know their stuff!",
            },
            {
              name: "Meera Shah",
              text: "The delivery service is amazing. Plants arrive fresh and well-packed every single time.",
            },
            {
              name: "Rohan Mehta",
              text: "Tracking plant health and visits on the dashboard is super convenient. Highly recommended!",
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center text-center"
            >
              <Quote className="w-10 h-10 text-green-500 mb-4" />
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <h4 className="font-semibold text-green-700">
                {testimonial.name}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* ========== FOOTER SECTION ========== */}
      <footer className="relative z-10 bg-green-700 text-white py-8 px-6 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <h3 className="text-xl font-bold">🌱 BloomBuddy</h3>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="hover:text-green-200">
              Home
            </Link>
            <Link href="/register" className="hover:text-green-200">
              Register
            </Link>
            <Link href="/login" className="hover:text-green-200">
              Login
            </Link>
            <Link href="/about" className="hover:text-green-200">
              About
            </Link>
          </nav>
          <p className="text-sm text-green-200">
            © {new Date().getFullYear()} BloomBuddy. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}