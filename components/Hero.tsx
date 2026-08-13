import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-16 px-6 py-20 lg:flex-row">
        {/* Left Side */}
        <div className="hero-reveal max-w-2xl">
          <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            👋 Hello, I'm
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">
            Isuri
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Liyanage
            </span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-slate-300 md:text-3xl">
            Software Engineering Undergraduate
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            I build modern, scalable web applications using React, Next.js,
            Node.js, Spring Boot, MongoDB, and AI technologies.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-800"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-10 flex gap-5">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 transition hover:border-blue-500 hover:bg-slate-900"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 transition hover:border-blue-500 hover:bg-slate-900"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:your@email.com"
              className="rounded-full border border-slate-700 p-3 transition hover:border-blue-500 hover:bg-slate-900"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative">
          <div className="hero-float relative">
            <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-30" />

            <Image
              src="/images/Isu.jpg"
              alt="Profile"
              width={384}
              height={384}
              priority
              sizes="(max-width: 768px) 20rem, 24rem"
              quality={80}
              className="relative h-80 w-80 rounded-full border-4 border-blue-500 object-cover shadow-2xl md:h-96 md:w-96"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-bounce absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center text-slate-400">
          <span className="text-sm">Scroll</span>

          <div className="mt-2 h-10 w-6 rounded-full border border-slate-500 p-1">
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}