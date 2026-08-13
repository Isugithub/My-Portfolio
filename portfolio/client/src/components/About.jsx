import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Rocket,
} from "lucide-react";

import profile from "../assets/Isu1.jpg";

function Typewriter({ text, speed = 25, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [displayedText, started, text, speed]);

  return (
    <span>
      {displayedText}
      {displayedText.length < text.length && started && (
        <span className="inline-block w-2 text-blue-400 animate-pulse ml-1">|</span>
      )}
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
     // className="bg-[#0F172A] py-24 text-[#F8FAFC]"
     style={{
    background: "var(--bg)",       /* Switches between light and dark background automatically */
    color: "var(--text)",          /* Adapts text color based on theme */
    transition: "background 0.3s ease, color 0.3s ease",
  }}
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-[#3B82F6]">
            About Me
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Get to Know Me
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#9333EA]"></div>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src={profile}
              alt="Profile"
             style={{ width: '200px', height: 'auto' }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mt-6 font-serif text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
              Hi, I'm <span className="text-[#3B82F6]">Isuri Liyanage</span>
            </h3>

            <motion.div
  initial={{ opacity: 0, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="mt-6 space-y-6 rounded-2xl border border-[#1E293B] bg-[#1E293B] p-6 shadow-xl backdrop-blur-sm sm:p-8"
>
  <p className="text-lg font-sans leading-relaxed text-[#F8FAFC] sm:text-xl md:text-2xl">
    <Typewriter
      text="I'm a Software Engineering undergraduate passionate about building modern web applications and exploring Artificial Intelligence. I enjoy creating responsive, user-friendly applications that solve real-world problems."
      speed={20}
      delay={200}
    />
  </p>

  <p className="text-lg font-sans leading-relaxed text-[#F8FAFC] sm:text-xl md:text-2xl">
    <Typewriter
      text="I love learning new technologies and continuously improving my development skills to become a professional Full Stack Software Engineer."
      speed={20}
      delay={4500}
    />
  </p>

  <p className="text-lg font-sans leading-relaxed text-[#F8FAFC] sm:text-xl md:text-2xl">
    <Typewriter
      text="Beyond software development, I create educational content on my YouTube channel, The Code Professor, where I teach university modules and modern tech stack topics."
      speed={20}
      delay={7500}
    />
  </p>
</motion.div>

            {/* Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              <div className="rounded-xl border border-[#1E293B] bg-[#1E293B] p-5">
                <GraduationCap className="mb-3 text-[#3B82F6]" size={28} />
                <h4 className="font-semibold">Education</h4>
                <p className="mt-2 text-sm text-slate-400">
                  BSc (Hons) Software Engineering at NSBM Green University, Sri Lanka
                </p>
              </div>

              <div className="rounded-xl border border-[#9333EA]/40 bg-[#1E293B] p-5 shadow-lg">
  <Code2 className="mb-3 text-[#3B82F6]" size={28} />
  <h4 className="text-lg font-semibold text-[#F8FAFC]">Development</h4>
  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
    <strong className="text-[#3B82F6]">Stack:</strong> React, Node.js, FastAPI, Flutter, & Tailwind CSS
  </p>
  <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
    <strong className="text-[#F8FAFC]">Databases:</strong> MongoDB Atlas, MySQL, Firebase
  </p>
  <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
    <strong className="text-[#F8FAFC]">Version Control:</strong> GitHub
  </p>
</div>

              <div className="rounded-xl border border-[#1E293B] bg-[#1E293B] p-5">
                <BrainCircuit className="mb-3 text-[#3B82F6]" size={28} />
                <h4 className="font-semibold">Interests</h4>
                <p className="mt-2 text-sm text-slate-400">
                  AI, Web Development, Machine Learning , App Development 
                </p>
              </div>

              <div className="rounded-xl border border-[#1E293B] bg-[#1E293B] p-5">
                <Rocket className="mb-3 text-[#3B82F6]" size={28} />
                <h4 className="font-semibold">Goal</h4>
                <p className="mt-2 text-sm text-slate-400">
                  Become a Full Stack Software Engineer or AI Engineer and contribute to innovative projects that make a difference in the tech industry.
                  Become a lecturer and share my knowledge with the next generation of developers.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}