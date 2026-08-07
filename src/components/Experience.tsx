"use client";

import { Briefcase } from "lucide-react";
import { Sparkles } from "./Sparkles";
import { motion } from "framer-motion";

interface Experience {
  _id: string;
  role: string;
  company: string;
  duration: string;
  description?: string;
  type: string;
}

interface ExperienceProps {
  experience: Experience[];
}

/**
 * Static highlights injected for the Grootan Technologies internship.
 * These appear regardless of DB content, since they reflect
 * actual work done by Rithiga that may not be in the DB yet.
 */


const GROOTAN_BULLETS = [
  "Developed Full Stack web applications using modern technologies.",
  "Built REST APIs using Python and Java.",
  "Worked with AWS services including Lambda, S3, API Gateway, DynamoDB, Cognito, and Bedrock.",
  "Developed AI-powered solutions using AI Agents, RAG, and Amazon Bedrock.",
  "Built automation workflows using Flowise and Activepieces.",
  "Worked with Open WebUI and ThingsBoard for AI and IoT solutions.",
  "Collaborated with the team to build scalable cloud-native applications.",
];

const GROOTAN_EXPERIENCE = {
  _id: "grootan-static",
  role: "Software Engineer Intern",
  company: "Grootan Technologies",
  duration: "Feb 2026 – Present",
  description: "",
  type: "Internship",
};

/**
 * Experience Component
 * Redesigned for Professional Feminine Theme.
 * Elegant timeline with soft colors + tech highlight tags.
 */
export function Experience({ experience }: ExperienceProps) {
  const hasGrootan = experience.some(
    (exp) =>
      exp.company.toLowerCase().includes("grootan") ||
      exp.role.toLowerCase().includes("grootan")
  );

  const displayExperience = hasGrootan
    ? experience
    : [GROOTAN_EXPERIENCE, ...experience];

  return (
    <section id="experience" className="py-24 bg-secondary/10">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <Sparkles color="hsl(var(--primary))">
            <h2 className="text-4xl font-serif font-bold text-foreground">
              Experience<span className="text-primary">.</span>
            </h2>
          </Sparkles>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {displayExperience.map((exp, index) => {
            const isGraotan =
              exp.company.toLowerCase().includes("grootan") ||
              exp.role.toLowerCase().includes("grootan");

            return (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-12 border-l-2 border-primary/20 group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 bg-background border-2 border-primary w-4 h-4 rounded-full group-hover:scale-125 transition-transform duration-300 shadow-[0_0_0_4px_rgba(var(--primary),0.2)]" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-primary font-medium mt-1">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-primary/80 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10 whitespace-nowrap">
                    {exp.duration}
                  </span>
                </div>

                {isGraotan ? (
                  <div className="space-y-5 mb-5">
                    <p className="text-muted-foreground leading-relaxed text-lg font-light">
                      As a Software Engineer Intern at Grootan Technologies, I worked across full-stack applications, AI solutions, and AWS cloud-native systems.
                    </p>
                    <ul className="list-disc list-inside space-y-3 text-muted-foreground text-lg font-light leading-relaxed pl-5">
                      {GROOTAN_BULLETS.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-muted-foreground leading-relaxed text-lg font-light mb-5">
                    {exp.description}
                  </p>
                )}

                {/* Tech Highlight Tags — shown for Grootan or if the exp has no description */}

              </motion.div>
            );
          })}

          {/* Grootan standalone card if experience is empty from DB */}
          {experience.length === 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12 border-l-2 border-primary/20 group"
            >
              <div className="absolute -left-[9px] top-0 bg-background border-2 border-primary w-4 h-4 rounded-full group-hover:scale-125 transition-transform duration-300 shadow-[0_0_0_4px_rgba(var(--primary),0.2)]" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    Software Engineer Intern
                  </h3>
                  <div className="flex items-center gap-2 text-primary font-medium mt-1">
                    <Briefcase size={16} />
                    <span>Grootan Technologies</span>
                  </div>
                </div>
                <span className="text-sm font-medium text-primary/80 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10 whitespace-nowrap">
                  June 2026 – Present
                </span>
              </div>

              <div className="space-y-5 mb-5">
                <p className="text-muted-foreground leading-relaxed text-lg font-light">
                  As a Software Engineer Intern at Grootan Technologies, I contribute to full-stack applications, AI-powered products, and cloud-native AWS systems.
                </p>
                <ul className="list-disc list-inside space-y-3 text-muted-foreground text-lg font-light leading-relaxed pl-5">
                  {GROOTAN_BULLETS.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Technologies & Highlights
                </p>

              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
