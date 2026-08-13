import React from 'react'
import profile from '../assets/Isu.jpg'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 z-10">
        
        {/* Left Content Column */}
        <motion.div
          className="flex-1 text-center md:text-left space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-sky-400 text-xs font-medium backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Opportunities
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Isuri Liyanage
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-xl font-normal leading-relaxed">
            A passionate Software Developer crafting modern, high-performance web and mobile applications with clean architecture.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold shadow-lg shadow-sky-500/20 hover:shadow-sky-500/35 hover:-translate-y-0.5 transition-all duration-200"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-semibold hover:text-white hover:bg-slate-800/80 hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-md"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>

        {/* Right Avatar Column */}
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          {/* Outer Glowing Gradient Ring */}
          <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500 shadow-2xl shadow-sky-500/25">
            {/* Avatar Frame */}
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden bg-slate-950 border-4 border-slate-950">
              <img
                src={profile}
                alt="Isuri Liyanage avatar"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}