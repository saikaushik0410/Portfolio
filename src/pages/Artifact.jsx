import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import TimelineSection from "../components/TimelineSection";
import ReflectionSection from "../components/ReflectionSection";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Artifact() {
  return (
    <div className="bg-gradient-to-b from-indigo-50 to-white min-h-screen">
      <Navbar />

      {/* Hero Header */}
      <section className="relative py-20 text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Link
            to="/"
            className="text-sm flex items-center justify-center gap-2 text-indigo-100 hover:text-white mb-4"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="text-4xl font-bold mb-2">
            Artificial Intelligence & Machine Learning Timeline 🧠
          </h1>
          <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
            A curated exploration of transformative moments that shaped the AI revolution.
          </p>
        </motion.div>
      </section>

      {/* Overview */}
      <motion.section
        className="max-w-5xl mx-auto py-10 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          🤖 Overview
        </h2>
        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
          <p className="text-gray-700 leading-relaxed">
            The story of Artificial Intelligence is one of human curiosity, perseverance, and transformation. 
            From Alan Turing’s early question — “Can machines think?” — to the rise of neural networks and generative AI, 
            this timeline traces key milestones that shaped how machines learn, reason, and create.  
          </p>
          <p className="mt-3 text-gray-700 leading-relaxed">
            Along this journey, AI has experienced remarkable highs and sobering lows — including the “AI Winters” 🥶 of the 1970s and late 1980s, 
            when optimism faded due to limited computing power and unrealistic expectations. Yet, each winter paved the way for 
            a stronger resurgence powered by innovation, data, and deep learning.  
          </p>
          <p className="mt-3 text-gray-700 leading-relaxed">
            Today’s era marks a new renaissance — one where generative AI, automation, and intelligent analytics are transforming industries 
            and redefining human potential.
          </p>
        </div>
      </motion.section>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="hover:scale-[1.01] transition-transform"
      >
        <TimelineSection />
      </motion.div>

      {/* Reflection */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="hover:scale-[1.01] transition-transform"
      >
        <ReflectionSection />
      </motion.div>
    </div>
  );
}
