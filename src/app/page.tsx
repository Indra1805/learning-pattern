"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 shadow-sm bg-white">
        <h1 className="text-2xl font-bold">Learning Pattern</h1>
        <nav className="space-x-6 hidden md:block">
          <Link href="#">Home</Link>
          <Link href="#courses">Courses</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <button className="bg-black text-white px-4 py-2 rounded-xl">Enroll Now</button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Upgrade Your Skills <br /> Build Your Future 🚀
        </motion.h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          Learn industry-demand technologies like Full Stack Development,
          Python, React, and more with real-world projects.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-2xl">
            Explore Courses
          </button>
          <button className="border px-6 py-3 rounded-2xl">
            Get Started
          </button>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-10">
          Popular Courses
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Full Stack Development",
            "Python + Django",
            "UI/UX Design",
          ].map((course, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h4 className="text-xl font-semibold">{course}</h4>
              <p className="mt-2 text-gray-600">
                Learn from basics to advanced with real-world projects.
              </p>
              <button className="mt-4 text-blue-600 font-medium">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black text-white px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            "Industry Experts",
            "Real Projects",
            "Placement Support",
          ].map((feature, index) => (
            <div key={index}>
              <h4 className="text-xl font-semibold">{feature}</h4>
              <p className="mt-2 text-gray-300">
                Get practical exposure and career guidance.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 text-center">
        <h3 className="text-3xl md:text-4xl font-bold">
          Start Your Learning Journey Today
        </h3>
        <button className="mt-6 bg-black text-white px-8 py-3 rounded-2xl">
          Join Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 py-8 text-center">
        <p>© 2026 Learning Pattern. All rights reserved.</p>
      </footer>
    </main>
  );
}
