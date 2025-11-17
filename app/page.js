/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PortfolioPage() {
  // Mirror current HTML class into state (no toggle on mount)
  const [theme, setTheme] = useState("light");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    const c = document.documentElement.classList;
    if (next === "dark") c.add("dark");
    else c.remove("dark");
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // Icons
  const IconMenu = () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
    </svg>
  );
  const IconSun = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.48 0l1.79-1.8 1.41 1.41-1.8 1.79-1.4-1.4zM12 4v-3h0v3zm0 19v-3h0v3zM4 12H1v0h3v0zm19 0h-3v0h3v0zM6.76 19.16l-1.42 1.42-1.79-1.8 1.41-1.41 1.8 1.79zM19.16 17.24l1.4 1.4-1.79 1.8-1.41-1.41 1.8-1.79zM12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  );
  const IconMoon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12.01 2a9.99 9.99 0 00-9.46 12.9A10 10 0 1012.01 2zm0 18a8 8 0 01-7.75-6.21 10 10 0 0011.96-11.96A8 8 0 0112.01 20z" />
    </svg>
  );
  const IconStar = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.25l-7.19-.61L12 2 9.19 8.64 2 9.25l5.46 4.72L5.82 21z" />
    </svg>
  );
  const IconDoc = () => (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm1 7h5l-5-5v5z" />
    </svg>
  );
  const IconHeadset = () => (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M12 1a9 9 0 00-9 9v6a3 3 0 003 3h2v-7H6V10a6 6 0 1112 0v2h-2v7h2a3 3 0 003-3v-6a9 9 0 00-9-9z" />
    </svg>
  );
  const IconCode = () => (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M8.59 16.59L4 12l4.59-4.59L7.17 6l-6 6 6 6 1.42-1.41zM16.83 18l6-6-6-6-1.41 1.41L20 12l-4.58 4.59L16.83 18z" />
    </svg>
  );

  const SectionTitle = ({ children }) => (
    <h2 className="text-3xl font-bold tracking-tight text-center text-gray-900 dark:text-white">{children}</h2>
  );

  return (
    <div className="bg-app text-app">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 dark:border-gray-700/50 bg-[var(--background)]/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <svg className="h-6 w-6 text-[color:var(--color-primary)]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
              />
            </svg>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Yonathan Efur</h1>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Portfolio", "#portfolio"],
              ["Services", "#services"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="transition-colors hover:text-[color:var(--color-primary)]">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => window.open("/resume.pdf", "_blank")}
              className="hidden sm:inline-flex items-center justify-center rounded-lg h-10 px-4 text-sm font-bold bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)]/20 transition-colors"
            >
              Download Resume
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
              aria-label="Toggle dark mode"
              aria-pressed={theme === "dark"}
              title="Toggle theme"
            >
              {theme === "dark" ? <IconSun /> : <IconMoon />}
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              <IconMenu />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-gray-200/60 dark:border-gray-700/60 bg-white/90 dark:bg-[#0e171c]/90 backdrop-blur-sm">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-3 text-sm font-medium">
              {[
                ["About", "#about"],
                ["Skills", "#skills"],
                ["Portfolio", "#portfolio"],
                ["Services", "#services"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 rounded hover:text-[color:var(--color-primary)] hover:bg-gray-100/70 dark:hover:bg-gray-800/70"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* MAIN */}
      <main className="flex-grow">
        {/* Hero */}
        <section id="hero" className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6  lg:text-left pt-20">
              <h1 className="text-4xl font-extrabold tracking-tighter text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                Yonathan Efur
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 md:text-xl">
                Technical Product Documentation Expert
              </p>
              <div className="flex justify-center gap-4 lg:justify-start">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-[color:var(--color-primary)] px-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="w-full aspect-square max-w-md mx-auto lg:max-w-none rounded-xl shadow-2xl overflow-hidden">
              {/* Local portrait at /public/yonathan.png */}
              <Image
                alt="Yonathan portrait"
                src="/yonathan.png"
                width={900}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 lg:py-24 bg-[color:var(--color-background-light)] dark:bg-gray-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle>About Me</SectionTitle>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300 text-center">
              I am a seasoned technical product documentation expert with a focus on AI integration and technical
              support. My expertise lies in creating clear, concise, and user-friendly documentation that bridges the
              gap between complex technology and end-users. I’m passionate about helping businesses communicate their
              products effectively, ensuring seamless experiences and stronger customer satisfaction.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle>Core Skills</SectionTitle>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              {[
                "AI Integration",
                "Technical Support",
                "Documentation",
                "User Experience",
                "Product Management",
                "Communication",
              ].map((s) => (
                <div
                  key={s}
                  className="rounded-full bg-[color:var(--color-primary)]/10 px-4 py-2 text-sm font-medium text-[color:var(--color-primary)] dark:bg-[color:var(--color-primary)]/20"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-20 lg:py-24 bg-[color:var(--color-background-light)] dark:bg-gray-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle>Portfolio / Case Studies</SectionTitle>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "AI-Powered Chatbot Documentation",
                  desc:
                    "Developed comprehensive documentation for an AI-powered chatbot: user guides, FAQs, and troubleshooting.",
                  img:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDntMSzbycbIDqLytL7BTS2K2E7pb48HT1JBvTKD-CZVs9_lw8Ov9OGFiCdnp1fH4gdwzpGxsCAYv6pey332W53Pqa1XpRpZQhoN9tjhNtxs93GBTCH7alJp5hbmeckgGKK7YEyiiy_DD0OG3puGyrI2KDNcUQZx93d4-qUSsITThxohm93gKHnCu0yZZ6Zvj0PkyEDJSe5QqULfyuKXPY3YaGKG4hxVsvru0h61WpKq492LefjnXrFPuX_hdeHp6fRbqXimFc2YWZR",
                },
                {
                  title: "Technical Support Knowledge Base",
                  desc:
                    "Built a robust knowledge base that reduced ticket volume and improved first-response accuracy.",
                  img:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCadWwlg7CF-SvBMMqsT5tP4dI3a-ILFFD7y8qjh9VM0zeAE_HZoZp50ndSWO8x9IiuPr1wNK0umOGjmh6nflY5ShMa2LpwiPahtH0El3rBaRFUAzQFm0rLn6SIfM0-OxShN00RD8Jn8uwRIGC6OYf1ZMVS5rrfJBUjEjLVnpWXs8anh_T9Lg-PMDc37MsaHZiOlJWdLD1CgtdjZJxLiA9EYNFq5E0iewgYMg819xpG1wppgYDeL1A6PX2j_eUb8kq_wp4FLXbxY8tE",
                },
                {
                  title: "API Documentation for AI Platform",
                  desc:
                    "Authored developer-centric API docs enabling faster integrations and fewer support escalations.",
                  img:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCEookkVxOrKP08UVzSrHCqBYh0j0RshwLWOCAvLYCj1fUZjnnfxRUATYkaDj9aWblsfBUCZIq9KIEVuOF0X1qBmd6LxIrbVJyODchA9P14aOVT4wmZD5gEfx1aItDbLBxUzX6mcEfU779Dml_T2BFLCWuuxbC4U5NPneB9noMc58l97mM19F_6w6GQaN5VAFzT0Onh5zrMr-Nz4eJcTtp_LOPei0-F1eo87OClHx_G7yuESE7vPSbhMau7t5YSQRKz6woZD7yF7g9M",
                },
              ].map((p) => (
                <article
                  key={p.title}
                  className="flex flex-col overflow-hidden rounded-xl shadow-lg bg-white dark:bg-[var(--color-background-dark)]"
                >
                  <img
                    alt={p.title}
                    src={p.img}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{p.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle>Services Offered</SectionTitle>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: <IconDoc />, title: "Technical Documentation", desc: "User manuals, developer guides, FAQs, SOPs." },
                { icon: <IconHeadset />, title: "Technical Support Content", desc: "Knowledge bases, runbooks, troubleshooting flows." },
                { icon: <IconCode />, title: "API Documentation", desc: "Clear, complete, testable API docs for devs." },
              ].map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col items-center text-center p-8 bg-[color:var(--color-background-light)] dark:bg-gray-900/50 rounded-xl shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--color-primary)]/10 dark:bg-[color:var(--color-primary)]/20 text-[color:var(--color-primary)]">
                    {s.icon}
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 lg:py-24 bg-[color:var(--color-background-light)] dark:bg-gray-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle>Testimonials</SectionTitle>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {[
                {
                  name: "Sarah Chen",
                  date: "2023-08-15",
                  quote:
                    "Yonathan’s technical documentation is exceptional. It’s clear and concise, even for complex AI concepts. It significantly improved our user experience.",
                  avatar:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuC5DDkl3A_lm9M1yNSI3moVjWNBToBnA-9_iLQktipBmgjbUXdU5Pgw-skjyBmUcyD4vlltTu5JLa5BhH6ibixdSvsx4EnK38bU2Z2JA91SuTMaNuhUiwrXX8vAMMh6mjBJ_A-ReqoxwEPIY9xpZaxq0_Oegzzt-3xmEXP88SipY1vPxyJtWbCQG7YJGGgBoOdesWXF2TYIPoUrQHaZu1V5bhN4rk-_H6b7T660jlEhUBG6kh86oqJfTgIHy-2QutogADajIlPVJC6d",
                },
                {
                  name: "David Lee",
                  date: "2023-07-20",
                  quote:
                    "Yonathan created a comprehensive support knowledge base that reduced inquiries and boosted customer satisfaction.",
                  avatar:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDxqL0lEKOFp5Klps2CwC8Tp7dBHQY7bbBfJOTGy1mdrzEzP12TB2pan67ApEsKMK7K5Jv1VCint0KmXXe1OouwV2VcTDgN8OJtF_RDchEVq8KH2C9q0-67dP8A9sNCRpANp7zOYS1cssVyiiPyjWg7SeQo9y9-2a6crQ37m3AwpfB4mOSdyUHHtMw0d2XuxCXutSyQHprjhg9byZ6RnFcErs1ROsswQdS2toPZgVm1fb8thXwN_vr_y8_oi6Xe9oJ-d7o-fBYNhGK7",
                },
              ].map((t) => (
                <figure key={t.name} className="bg-white dark:bg-[var(--color-background-dark)] p-6 rounded-xl shadow-lg">
                  <div className="flex items-center gap-4">
                    <img
                      alt={t.name}
                      src={t.avatar}
                      width="48"
                      height="48"
                      className="h-12 w-12 rounded-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{t.date}</p>
                    </figcaption>
                  </div>
                  <div className="flex mt-4 text-yellow-400" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar key={i} />
                    ))}
                  </div>
                  <p className="mt-4 text-gray-600 dark:text-gray-300">“{t.quote}”</p>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <SectionTitle>Contact Me</SectionTitle>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                Have a project in mind or want to learn more? Let’s connect.
              </p>
            </div>

            <form
              className="mt-12 max-w-xl mx-auto grid grid-cols-1 gap-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! I will get back to you.");
              }}
            >
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your Name"
                  type="text"
                  className="block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 px-4 text-gray-900 dark:text-white shadow-sm focus:border-[color:var(--color-primary)] focus:ring-[color:var(--color-primary)]"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your Email"
                  type="email"
                  className="block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 px-4 text-gray-900 dark:text-white shadow-sm focus:border-[color:var(--color-primary)] focus:ring-[color:var(--color-primary)]"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  className="block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 px-4 text-gray-900 dark:text-white shadow-sm focus:border-[color:var(--color-primary)] focus:ring-[color:var(--color-primary)]"
                  required
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-[color:var(--color-primary)] px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-[color:var(--color-primary)]/90 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)] focus:ring-offset-2 dark:focus:ring-offset-[var(--color-background-dark)]"
                >
                  Send Message
                </button>
              </div>
            </form>

            <div className="mt-12 text-center">
              <p className="text-base text-gray-600 dark:text-gray-300">Connect with me on social media:</p>
              <div className="mt-4 flex justify-center gap-6">
                <a aria-label="LinkedIn" className="text-gray-400 hover:text-[color:var(--color-primary)] transition-colors" href="#">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.5-1 1.7-2.1 3.5-2.1 3.7 0 4.4 2.4 4.4 5.4V24h-4v-7.2c0-1.7 0-3.9-2.4-3.9s-2.8 1.8-2.8 3.8V24h-4V8.5z" />
                  </svg>
                </a>
                <a aria-label="Twitter / X" className="text-gray-400 hover:text-[color:var(--color-primary)] transition-colors" href="#">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69A4.28 4.28 0 0021.86 4c-.83.5-1.75.86-2.72 1.06A4.25 4.25 0 0015.5 4a4.25 4.25 0 00-4.25 4.25c0 .33.04.66.1.97A12.06 12.06 0 013 5.15a4.25 4.25 0 001.32 5.67c-.66-.02-1.28-.2-1.82-.5v.05a4.26 4.26 0 003.41 4.17c-.32.09-.66.13-1 .13-.25 0-.49-.02-.72-.07a4.26 4.26 0 003.97 2.95A8.53 8.53 0 012 20.41 12.06 12.06 0 008.29 22c7.55 0 11.68-6.26 11.68-11.68v-.53c.8-.57 1.5-1.3 2.05-2.12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[color:var(--color-background-light)] dark:bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} Yonathan Efur. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
