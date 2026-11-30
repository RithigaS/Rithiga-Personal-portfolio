"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { motion } from "framer-motion";

const ROLES = [
  "Full Stack Developer",
  "Generative AI Engineer",
  "AWS Cloud Engineer",
  "Software Engineer",
];

/**
 * Animated Typing Hook
 * Cycles through an array of strings with a typewriter + erase effect.
 */
function useTypingEffect(words: string[], speed = 80, eraseSpeed = 50, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isErasing, setIsErasing] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];

    if (!isErasing && charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }

    if (!isErasing && charIndex === current.length) {
      const t = setTimeout(() => setIsErasing(true), pause);
      return () => clearTimeout(t);
    }

    if (isErasing && charIndex > 0) {
      const t = setTimeout(() => setCharIndex((c) => c - 1), eraseSpeed);
      return () => clearTimeout(t);
    }

    if (isErasing && charIndex === 0) {
      setIsErasing(false);
      setWordIndex((w) => (w + 1) % words.length);
    }
  }, [charIndex, isErasing, wordIndex, words, speed, eraseSpeed, pause]);

  useEffect(() => {
    setDisplayed(words[wordIndex].slice(0, charIndex));
  }, [charIndex, wordIndex, words]);

  return displayed;
}

/**
 * Floating Particles Background
 * Creates a premium, dynamic feel with moving glowing orbs.
 */
const Particles = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate random particles only on the client side
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 10 + 2,
      duration: Math.random() * 20 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/20 blur-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export function Hero() {
  const typedRole = useTypingEffect(ROLES);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background"
    >
      {/* 1. Dynamic Background Elements */}
      <Particles />
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/40 dark:bg-primary/20 rounded-full blur-[120px] animate-blob mix-blend-multiply filter opacity-50 dark:opacity-70" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/60 dark:bg-secondary/30 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply filter opacity-50 dark:opacity-70" />

      {/* Main Content Container */}
      <div className="container px-6 mx-auto relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Content (Left Side) */}
          <div className="flex justify-center items-center relative order-1 lg:order-1 mb-10 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
            >
              {/* Decorative blobs behind image */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-2xl animate-pulse" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-xl -translate-y-1/2 translate-x-1/2" />

              {/* Image Container with Border/Shape */}
              <div className="relative w-full h-full rounded-[2rem] -rotate-3 overflow-hidden border-4 border-white/50 dark:border-white/10 shadow-2xl group">
                <Image
                  src="/profile.jpg"
                  alt="Rithiga Sadhasivam"
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 256px"
                  loading="eager"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                {/* Glass overlay highlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating elements near image */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-6 bg-card/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-primary/10"
              >
                <span className="text-2xl">✨</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -top-6 -left-6 bg-card/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-primary/10"
              >
                <span className="text-2xl">💻</span>
              </motion.div>

              {/* Cloud/AI badge */}
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-1/2 -right-14 bg-card/80 backdrop-blur-md px-3 py-2 rounded-xl shadow-lg border border-primary/10 hidden lg:flex items-center gap-2"
              >
                <span className="text-lg">☁️</span>
                <span className="text-xs font-semibold text-primary">AWS</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content (Right Side) */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 md:gap-8 max-w-4xl mx-auto lg:mx-0 order-2 lg:order-2">
            {/* Animated Entrance Wrapper */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-4"
            >
              {/* Greeting */}
              <p className="text-foreground/60 font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4">
                Hello, I am
              </p>

              {/* 2. Gradient Glow & 3. Animated Gradient Text */}
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-xl opacity-50 rounded-full animate-text-gradient" />
                <h1 className="relative text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground via-primary to-foreground animate-text-gradient bg-[length:200%_auto]">
                    Rithiga Sadhasivam
                  </span>
                </h1>
                <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Junior Software Engineer building full stack, AI, and AWS cloud applications.
                </p>
              </div>
            </motion.div>

            {/* Animated Typing Role */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="flex items-center gap-2 text-xl md:text-2xl font-semibold text-primary min-h-[2rem]"
              aria-label="Animated role title"
            >
              <span>{typedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="text-base md:text-lg text-muted-foreground max-w-[560px] leading-relaxed font-light"
            >
              Building{" "}
              <span className="text-foreground font-medium">scalable web applications</span>,{" "}
              <span className="text-foreground font-medium">AI-powered solutions</span>, and{" "}
              <span className="text-foreground font-medium">cloud-native systems</span>.
            </motion.p>

            {/* Specialty Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {[
                { label: "Full Stack", emoji: "⚡" },
                { label: "Generative AI", emoji: "🤖" },
                { label: "AWS Cloud", emoji: "☁️" },
              ].map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary"
                >
                  <span>{badge.emoji}</span>
                  {badge.label}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2"
            >
              <Link
                href="/#projects"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-1"
              >
                View Work
              </Link>
              <Link
                href="/resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border bg-background/50 backdrop-blur-sm hover:bg-secondary/50 transition-all font-semibold text-foreground hover:-translate-y-1"
              >
                <Download className="w-4 h-4" />
                Resume
              </Link>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-8 mt-4 text-muted-foreground"
            >
              {[
                {
                  icon: Github,
                  href: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME || ""
                    }`,
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: `https://linkedin.com/in/${process.env.NEXT_PUBLIC_LINKEDIN_USERNAME || ""
                    }`,
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: `mailto:${process.env.NEXT_PUBLIC_EMAIL || ""}`,
                  label: "Email",
                },
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  aria-label={social.label}
                  className="hover:text-primary hover:scale-110 transition-all duration-300 p-2 hover:bg-secondary/20 rounded-full"
                >
                  <social.icon className="w-6 h-6" />
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
