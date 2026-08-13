import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Code } from "lucide-react";

// Local GitHub SVG Component (Prevents lucide-react import runtime crashes)
const GithubIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    title: "Event Registration System",
    description:
      "User can add events and search their detail through AI chatbot. Admin can manage events and users. It is a full-stack application with AI integration.",
    technologies: ["React", "Node.js", "MongoDB Atlas", "Groq", "Express"],
    github: "https://github.com/Isugithub/CodeAlpha_event-registration-system.git",
    demo: "#",
    featured: true,
  },
  {
    title: "URL-Shortener",
    description:
      "A web-based URL shortening application that generates short links and provides an efficient way to manage long URLs.",
    technologies: ["HTML",  "JavaScript"],
    github: "https://github.com/Isugithub/CodeAlpha_url-shorten.git",
    demo: "#",
  },
  {
    title: "Identify_Hands_Sign",
    description:
      "A full-stack application for identifying hand signs, utilizing computer vision and machine learning techniques.",
    technologies: ["Python", "OpenCV"],
    github: "https://github.com/Isugithub/Identify_Hands_Sign.git",
    demo: "#",
  },
  {
    title: "Equation-Calculator",
    description:
      "A responsive calculator application with a clean interface and modern user experience, built using a full-stack architecture.",
    technologies: ["Python3.13+","FastAPI", "SymPy", "Uvicorn (ASGI server)", "Pydantic (request validation)"],
    github: "https://github.com/amila0101/Equation-Calculator.git",
    demo: "#",
  },
  {
    title: "Play-Song-Lyrics-With-Java",
    description:
      "A Java-based application for playing songs and displaying their lyrics.",
    technologies: ["Java"],
    github: "https://github.com/Isugithub/Play-Song-Lyrics-With-Java.git",
    demo: "#",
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
    y: 40,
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

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden px-4 py-24 sm:px-6 lg:px-8 transition-colors duration-300"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full blur-3xl"
        style={{
          background: "var(--accent-soft, rgba(56,189,248,0.12))",
          opacity: 0.7,
        }}
      />

      <div className="pointer-events-none absolute -right-32 bottom-20 -z-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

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
            Projects
          </p>

          <h2
            className="text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ color: "var(--text)" }}
          >
            Things I've <span className="gradient-text">Built</span>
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
            A selection of projects I've worked on while exploring software
            engineering, web development, and emerging technologies.
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.25 },
              }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 ${
                project.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
              style={{
                background: "var(--glass)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
              }}
            >
              {/* Card Glow */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--accent)" }}
              />

              {/* Project Icon Header */}
              <div className="relative mb-6 flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    background: "var(--accent-soft)",
                    borderColor: "var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <Code size={21} />
                </div>

                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--muted)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Featured Label */}
              {project.featured && (
                <span
                  className="mb-4 w-fit rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{
                    background: "var(--accent-soft)",
                    borderColor: "var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  Featured Project
                </span>
              )}

              {/* Project Content */}
              <div className="relative flex flex-1 flex-col">
                <h3
                  className="text-xl font-bold transition-colors duration-300 group-hover:text-[var(--accent)]"
                  style={{ color: "var(--text)" }}
                >
                  {project.title}
                </h3>

                <p
                  className="mt-4 flex-1 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300"
                      style={{
                        background: "var(--bg-secondary)",
                        borderColor: "var(--border)",
                        color: "var(--muted)",
                      }}
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-7 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text)",
                      background: "var(--bg-secondary)",
                    }}
                  >
                    <GithubIcon size={17} />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo of ${project.title}`}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
                      color: "#ffffff",
                      boxShadow: "0 10px 30px rgba(37, 99, 235, 0.18)",
                    }}
                  >
                    Live Demo
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>

              {/* Hover Border */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  borderColor: "rgba(56, 189, 248, 0.25)",
                }}
              />
            </motion.article>
          ))}
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Want to see more of my work?
          </p>

          <a
            href="https://github.com/Isugithub"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
            style={{
              borderColor: "var(--border)",
              background: "var(--glass)",
              color: "var(--text)",
              boxShadow: "var(--shadow)",
            }}
          >
            <GithubIcon size={18} />
            View GitHub Profile
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}