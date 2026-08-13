
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Clock3,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "isulakshani57@gmail.com",
    href: "mailto:isulakshani57@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Sri Lanka",
  },
  {
    icon: Clock3,
    label: "Availability",
    value: "Open to opportunities",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Isugithub",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/isuri-liyanage-252b26233/",
    icon: FaLinkedinIn,
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardItem = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted:", formData);

    // Backend connection will be added later.
  };

  return (
    <section
      id="contact"
      className="
        relative
        isolate
        w-full
        overflow-hidden
        px-6
        py-24
        sm:py-32
      "
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* =========================
          BACKGROUND EFFECTS
      ========================== */}

      <div
        className="
          pointer-events-none
          absolute
          -left-32
          top-20
          -z-10
          h-72
          w-72
          rounded-full
          bg-cyan-400/10
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-10
          -z-10
          h-80
          w-80
          rounded-full
          bg-purple-500/10
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -z-10
          h-96
          w-96
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-500/5
          blur-3xl
        "
      />

      {/* =========================
          MAIN CONTAINER
      ========================== */}

      <div className="mx-auto w-full max-w-6xl">

        {/* =========================
            SECTION HEADER
        ========================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
            "
            style={{
              color: "var(--accent)",
            }}
          >
            Contact
          </p>

          <h2
            className="
              mt-4
              text-4xl
              font-bold
              tracking-tight
              sm:text-5xl
              lg:text-6xl
            "
          >
            Let's{" "}
            <span className="gradient-text">
              Work Together
            </span>
          </h2>

          <motion.div
            initial={{
              width: 0,
              opacity: 0,
            }}
            whileInView={{
              width: 80,
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
            className="
              mx-auto
              mt-6
              h-1
              rounded-full
            "
            style={{
              background:
                "linear-gradient(90deg, var(--accent), var(--accent-purple))",
            }}
          />

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-base
              leading-7
              sm:text-lg
            "
            style={{
              color: "var(--muted)",
            }}
          >
            Have a project idea, internship opportunity, or
            simply want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        {/* =========================
            CONTENT GRID
        ========================== */}

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">

          {/* =========================
              LEFT SIDE
          ========================== */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mx-auto w-full max-w-xl"
          >
            <p
              className="
                mb-3
                text-sm
                font-semibold
                uppercase
                tracking-widest
              "
              style={{
                color: "var(--accent)",
              }}
            >
              Get in Touch
            </p>

            <h3 className="text-3xl font-bold sm:text-4xl">
              Let's start a conversation.
            </h3>

            <p
              className="
                mt-5
                max-w-lg
                text-base
                leading-8
              "
              style={{
                color: "var(--muted)",
              }}
            >
              I'm always interested in discussing new
              projects, software engineering opportunities,
              creative ideas, and collaborations.
            </p>

            {/* Contact Cards */}

            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="mt-10 space-y-4"
            >
              {contactItems.map((item) => {
                const Icon = item.icon;

                const content = (
                  <motion.div
                    variants={cardItem}
                    whileHover={{
                      y: -5,
                      transition: {
                        duration: 0.2,
                      },
                    }}
                    className="
                      glass-card
                      group
                      flex
                      items-center
                      gap-4
                      rounded-2xl
                      p-5
                    "
                    style={{
                      background: "var(--glass)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        transition-all
                        duration-300
                        group-hover:scale-110
                      "
                      style={{
                        background:
                          "var(--accent-soft, rgba(56, 189, 248, 0.12))",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{
                          color: "var(--muted)",
                        }}
                      >
                        {item.label}
                      </p>

                      <p
                        className="
                          mt-1
                          truncate
                          text-sm
                          font-semibold
                          sm:text-base
                        "
                      >
                        {item.value}
                      </p>
                    </div>

                    {item.href && (
                      <ArrowUpRight
                        size={18}
                        className="
                          shrink-0
                          opacity-0
                          transition-all
                          duration-300
                          group-hover:translate-x-1
                          group-hover:-translate-y-1
                          group-hover:opacity-100
                        "
                        style={{
                          color: "var(--accent)",
                        }}
                      />
                    )}
                  </motion.div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>
                    {content}
                  </div>
                );
              })}
            </motion.div>

            {/* Social Links */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="mt-10"
            >
              <p
                className="mb-4 text-sm font-medium"
                style={{
                  color: "var(--muted)",
                }}
              >
                Find me online
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit my ${social.name} profile`}
                      whileHover={{
                        y: -5,
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        border
                        transition-all
                        duration-300
                      "
                      style={{
                        background: "var(--accent-blue)",
                        borderColor: "var(--border)",
                        color: "#ffffff",
                      }}
                    >
                      <Icon size={21} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* =========================
              RIGHT SIDE - FORM
          ========================== */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mx-auto w-full max-w-xl"
          >
            <div
              className="
                rounded-3xl
                border
                p-6
                shadow-2xl
                backdrop-blur-2xl
                sm:p-8
              "
              style={{
                background: "var(--glass)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold">
                  Send me a message
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{
                    color: "var(--muted)",
                  }}
                >
                  Fill out the form and I'll get back to
                  you as soon as possible.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Name + Email */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="
                        w-full
                        rounded-xl
                        border
                        px-4
                        py-3
                        text-sm
                        outline-none
                        transition-all
                        duration-300
                      "
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--border)",
                        color: "var(--text)",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="
                        w-full
                        rounded-xl
                        border
                        px-4
                        py-3
                        text-sm
                        outline-none
                        transition-all
                        duration-300
                      "
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--border)",
                        color: "var(--text)",
                      }}
                    />
                  </div>

                </div>

                {/* Subject */}

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                    className="
                      w-full
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition-all
                      duration-300
                    "
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  />
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={6}
                    required
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition-all
                      duration-300
                    "
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  />
                </div>

                {/* Submit */}

                <motion.button
                  type="submit"
                  whileHover={{
                    y: -2,
                    scale: 1.01,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="
                    modern-button
                    w-full
                    cursor-pointer
                    rounded-xl
                  "
                >
                  <Send size={18} />

                  <span>
                    Send Message
                  </span>
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

