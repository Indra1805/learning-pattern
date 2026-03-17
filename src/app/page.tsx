"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const courses = [
  { title: "Full Stack (Next.js + Django)", tag: "Trending" },
  { title: "Python + Django", tag: "Backend" },
  { title: "React + TypeScript", tag: "Frontend" },
  { title: "UI/UX Design", tag: "Design" },
  { title: "Data Structures & Algorithms", tag: "Core" },
  { title: "DevOps Basics", tag: "Infra" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-tight">Learning Pattern</h1>

          <nav className="hidden md:flex gap-10 text-sm font-medium text-slate-600">
            <Link href="#">Home</Link>
            <Link href="#courses">Courses</Link>
            <Link href="#features">Features</Link>
            <Link href="#contact">Contact</Link>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <button className="hidden md:block bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-5 py-2 rounded-full shadow-md hover:scale-105 transition">
            Enroll Now
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-3">
            <Link href="#">Home</Link>
            <Link href="#courses">Courses</Link>
            <Link href="#features">Features</Link>
            <Link href="#contact">Contact</Link>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-blue-100 to-purple-100 blur-3xl opacity-40" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
          >
            Build Skills That <br /> Shape Your Future
          </motion.h2>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Premium training programs designed with real-world projects,
            mentorship, and guaranteed career support.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">
              Explore Courses
            </button>
            <button className="border border-slate-300 px-8 py-3 rounded-full hover:bg-slate-100 transition">
              Book Demo
            </button>
          </div>

          {/* Floating Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {["5000+ Students", "120+ Placements", "20+ Courses", "10+ Trainers"].map(
              (stat, i) => (
                <div
                  key={i}
                  className="bg-white/70 backdrop-blur-lg border border-white/40 p-4 rounded-2xl shadow-md"
                >
                  <h4 className="text-xl font-semibold">{stat}</h4>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="max-w-7xl mx-auto px-6 py-24">
        <h3 className="text-3xl font-bold text-center mb-14">
          Explore Our Courses
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {courses.map((course, i) => (
            <div
              key={i}
              className="group bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition"
            >
              <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded">
                {course.tag}
              </span>
              <h4 className="mt-4 text-xl font-semibold">
                {course.title}
              </h4>
              <p className="mt-2 text-slate-600">
                Hands-on, industry-oriented training.
              </p>
              <button className="mt-4 text-indigo-600 font-medium group-hover:underline">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          {["Expert Mentors", "Live Projects", "Placement Support"].map(
            (f, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white shadow-sm">
                <h4 className="text-lg font-semibold">{f}</h4>
                <p className="mt-2 text-slate-500">
                  Real industry exposure and career growth.
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h3 className="text-3xl font-bold text-center mb-14">
          Loved by Students
        </h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm"
            >
              <p className="text-slate-600">
                "This training changed my career completely!"
              </p>
              <h5 className="mt-4 font-semibold">Student {i}</h5>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-28 bg-gradient-to-r from-indigo-500 to-blue-500 text-white">
        <h3 className="text-4xl font-bold">
          Start Your Career Journey Today
        </h3>
        <button className="mt-6 bg-white text-indigo-600 px-8 py-3 rounded-full font-medium hover:scale-105 transition">
          Join Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-6 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-bold text-lg">Learning Pattern</h4>
            <p className="text-slate-400 mt-2">
              Premium tech education for future careers.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-1 text-slate-400">
              <li>Home</li>
              <li>Courses</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Courses</h4>
            <ul className="mt-2 space-y-1 text-slate-400">
              <li>Full Stack</li>
              <li>Python</li>
              <li>React</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contact</h4>
            <p className="text-slate-400 mt-2">info@learningpattern.com</p>
          </div>
        </div>
        <p className="text-center text-slate-500 mt-10">
          © 2026 Learning Pattern. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
