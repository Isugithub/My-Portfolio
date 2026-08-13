import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Terminal,
  Layers,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Layout,
    skills: [
      { name: "React", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "FastAPI", level: 80 },
      { name: "Java EE", level: 75 },
    ],
  },
  {
    title: "Database Systems",
    icon: Database,
    skills: [
      { name: "MongoDB Atlas", level: 88 },
      { name: "MySQL", level: 85 },
      { name: "PL/SQL", level: 80 },
      { name: "Firebase", level: 82 },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: 90 },
     
      { name: "AI Integration", level: 82 },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden px-4 py-24 sm:px-6 lg:px-8 transition-colors duration-300"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Background Ambient Glows */}
      <div
        className="pointer-events-none absolute -right-32 top-20 -z-10 h-72 w-72 rounded-full blur-3xl"
        style={{
          background: "var(--accent-soft, rgba(56,189,248,0.12))",
          opacity: 0.7,
        }}
      />
      <div className="pointer-events-none absolute -left-32 bottom-20 -z-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="mx-auto w-full max-w-6xl">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.3em]"
            style={{ color: "var(--accent)" }}
          >
            Expertise
          </p>

          <h2
            className="text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ color: "var(--text)" }}
          >
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-2">
            <span
              className="h-1 w-8 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            <span
              className="h-1 w-16 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent), var(--accent-purple))",
              }}
            />
            <span
              className="h-1 w-8 rounded-full"
              style={{ background: "var(--accent-purple)" }}
            />
          </div>

          <p
            className="mt-6 text-base leading-7 sm:text-lg"
            style={{ color: "var(--muted)" }}
          >
            A breakdown of my technical stack, core capabilities, and tools I use
            to build modern web and desktop applications.
          </p>
        </motion.div>

        {/* SKILLS CATEGORIES GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="group relative flex flex-col overflow-hidden rounded-3xl border p-6 sm:p-8"
                style={{
                  background: "var(--glass)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                }}
              >
                {/* Subtle Hover Ambient Glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--accent)" }}
                />

                {/* Category Header */}
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                    style={{
                      background: "var(--accent-soft)",
                      borderColor: "var(--border)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3
                    className="text-xl font-bold"
                    style={{ color: "var(--text)" }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills Progress Bars */}
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                        <span style={{ color: "var(--text)" }}>{skill.name}</span>
                        <span style={{ color: "var(--muted)" }}>
                          {skill.level}%
                        </span>
                      </div>
                      {/* Bar Track */}
                      <div
                        className="h-2 w-full overflow-hidden rounded-full"
                        style={{ background: "var(--bg-secondary)" }}
                      >
                        {/* Animated Fill Bar */}
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background:
                              "linear-gradient(90deg, var(--accent), var(--accent-purple))",
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hover Border Effect */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    borderColor: "rgba(56, 189, 248, 0.25)",
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}