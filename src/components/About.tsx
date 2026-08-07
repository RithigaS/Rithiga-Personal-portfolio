"use client";

import { motion } from "framer-motion";
import { Sparkles } from "./Sparkles";
import { useEffect, useRef, useState } from "react";

interface CounterState {
  projects: number;
  aiSystems: number;
  awsServices: number;
}

const COUNTER_TARGETS: CounterState = {
  projects: 18,
  aiSystems: 5,
  awsServices: 10,
};

/**
 * About Component
 * Updated content reflects Rithiga's journey:
 * Full Stack → Generative AI → AWS Cloud.
 * Glass card layout with elegant typography and subtle motion preserved.
 */
export function About() {
  const [counters, setCounters] = useState<CounterState>({
    projects: 0,
    aiSystems: 0,
    awsServices: 0,
  });
  const [countersStarted, setCountersStarted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountersStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!countersStarted) return;

    intervalRef.current = window.setInterval(() => {
      setCounters((prev) => {
        const next = { ...prev };
        const keys: Array<keyof CounterState> = [
          "projects",
          "aiSystems",
          "awsServices",
        ];
        keys.forEach((key) => {
          const target = COUNTER_TARGETS[key];
          const value = prev[key];
          if (value < target) {
            next[key] = Math.min(
              value + Math.max(1, Math.ceil(target / 18)),
              target
            );
          }
        });
        return next;
      });
    }, 40);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [countersStarted]);

  useEffect(() => {
    const finished =
      counters.projects === COUNTER_TARGETS.projects &&
      counters.aiSystems === COUNTER_TARGETS.aiSystems &&
      counters.awsServices === COUNTER_TARGETS.awsServices;

    if (finished && intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }
  }, [counters]);

  const journey = [
    {
      icon: "⚡",
      color: "from-blue-500/20 to-indigo-500/20",
      border: "border-blue-400/30",
      title: "Full Stack Development",
      text: "Started my engineering journey building modern, scalable applications using the MERN stack and Next.js. Developed production-ready features including REST APIs, authentication systems, CRUD operations, admin dashboards, and responsive UIs — gaining deep experience with React, Node.js, Express, MongoDB, and Tailwind CSS.",
    },
    {
      icon: "🤖",
      color: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-400/30",
      title: "Generative AI & AI Agents",
      text: "Expanded into the world of Generative AI, building intelligent systems powered by Amazon Bedrock, LLMs, RAG (Retrieval-Augmented Generation), and autonomous AI Agents. Worked with tools like Flowise, OpenWebUI, and Activepiece to design, orchestrate, and deploy AI-native workflows and conversational applications.",
    },
    {
      icon: "☁️",
      color: "from-orange-500/20 to-yellow-500/20",
      border: "border-orange-400/30",
      title: "AWS Cloud-Native Engineering",
      text: "Currently building cloud-native applications on AWS, leveraging Lambda, API Gateway, DynamoDB, S3, Cognito, EventBridge, IAM, and EC2. Applying serverless-first architecture principles and automation workflows using n8n to deliver scalable, resilient, and cost-efficient systems in production.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-secondary/20 relative overflow-hidden"
    >
      {/* Decorative Floating Blobs */}
      <motion.div
        animate={{
          y: [0, 50, 0],
          rotate: [0, 90, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] -z-10"
      />

      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-secondary/40 rounded-full blur-[60px] -z-10"
      />

      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-14">
            <Sparkles color="hsl(var(--primary))">
              <h2 className="text-4xl font-serif font-bold text-foreground">
                About Me<span className="text-primary">.</span>
              </h2>
            </Sparkles>
            <p className="mt-4 text-muted-foreground text-lg font-light max-w-xl mx-auto">
              Hi, I&#39;m <span className="text-foreground font-semibold">Rithiga Sadhasivam</span>, a Software Engineer focused on modern web applications, intelligent AI systems, and cloud-native platform engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[
              {
                label: "Projects Delivered",
                value: counters.projects,
                suffix: "+",
              },
              {
                label: "AI Systems Built",
                value: counters.aiSystems,
                suffix: "+",
              },
              {
                label: "AWS Services",
                value: counters.awsServices,
                suffix: "+",
              },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-primary/10 bg-card/90 backdrop-blur-sm p-6 text-center shadow-sm"
              >
                <p className="text-4xl md:text-5xl font-bold text-foreground">
                  {stat.value}
                  <span className="text-primary">{stat.suffix}</span>
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-muted-foreground">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Intro Card */}
          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="glass p-8 md:p-10 rounded-2xl md:rounded-[2rem] shadow-xl border border-white/40 dark:border-white/10 relative overflow-hidden group mb-10"
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />

            {/* Quote icon decoration with float */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 text-primary/20"
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19C19.5523 16 20 15.5523 20 15V9C20 8.44772 19.5523 8 19 8H15C14.4477 8 14 8.44772 14 9V11C14 11.5523 13.5523 12 13 12H12V5H15C17.2091 5 19 6.79086 19 9V15V21H14.017ZM5.01697 21L5.01697 18C5.01697 16.8954 5.9124 16 7.01697 16H10C10.5523 16 11 15.5523 11 15V9C11 8.44772 10.5523 8 10 8H6C5.44772 8 5 8.44772 5 9V11C5 11.5523 4.55228 12 4 12H3V5H6C8.20914 5 10 6.79086 10 9V15V21H5.01697Z" />
              </svg>
            </motion.div>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed font-light relative z-20">
              <p>
                Hi, I&#39;m <span className="text-foreground font-semibold">Rithiga Sadhasivam</span>, a Software Engineer passionate about building modern web applications, intelligent AI solutions, and scalable cloud-native systems.
              </p>
              <p>
                My journey began with <span className="text-foreground font-medium">Full Stack Development</span>, building responsive, user-friendly web applications and strengthening my frontend and backend foundation.
              </p>
              <p>
                As my curiosity grew, I expanded into <span className="text-foreground font-medium">Generative AI</span>, working with AI Agents, Retrieval-Augmented Generation (RAG), Amazon Bedrock, and workflow automation platforms like <span className="text-foreground font-medium">Flowise</span>, <span className="text-foreground font-medium">Activepieces</span>, and <span className="text-foreground font-medium">Open WebUI</span>.
              </p>
              <p>
                Today, I focus on <span className="text-foreground font-medium">AWS Cloud</span>, building secure, scalable, serverless applications using Lambda, S3, API Gateway, DynamoDB, Cognito, and IAM. I enjoy solving real-world problems by combining Full Stack Development, Artificial Intelligence, and Cloud Computing into practical, impactful solutions.
              </p>
              <p>
                I believe in continuous learning, hands-on development, and creating technology that makes a meaningful difference. Im always excited to explore new tools, collaborate with talented teams, and contribute to innovative software products.
              </p>
            </div>
          </motion.div>

          {/* Journey Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journey.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: "0 30px 90px -40px rgba(0,0,0,0.6)" }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-background/70 p-8 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.45)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-70 pointer-events-none" />
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-3xl text-primary mb-5 border border-primary/15">
                  {item.icon}
                </div>
                <h3 className="relative z-10 text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="relative z-10 text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
