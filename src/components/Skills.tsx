"use client";

import { motion } from "framer-motion";
import { Sparkles } from "./Sparkles";

interface Skill {
  _id: string;
  name: string;
  category: string;
  level?: number;
}

interface SkillsProps {
  skills: Skill[];
}

/**
 * Static fallback skills — shown when DB is unavailable or Skills collection is empty.
 * These match exactly the categories and skills requested by Rithiga.
 */
const STATIC_SKILLS: Skill[] = [
  // Languages
  { _id: "s1", name: "C", category: "Languages", level: 82 },
  { _id: "s2", name: "C++", category: "Languages", level: 82 },
  { _id: "s3", name: "Java", category: "Languages", level: 88 },
  { _id: "s4", name: "Python", category: "Languages", level: 91 },
  { _id: "s5", name: "JavaScript", category: "Languages", level: 90 },
  { _id: "s6", name: "SQL", category: "Languages", level: 85 },

  // Frontend
  { _id: "s7", name: "HTML5", category: "Frontend", level: 88 },
  { _id: "s8", name: "CSS3", category: "Frontend", level: 86 },
  { _id: "s9", name: "React.js", category: "Frontend", level: 90 },
  { _id: "s10", name: "Next.js", category: "Frontend", level: 89 },

  // Backend
  { _id: "s11", name: "Node.js", category: "Backend", level: 88 },
  { _id: "s12", name: "Express.js", category: "Backend", level: 86 },
  { _id: "s13", name: "Spring Boot", category: "Backend", level: 82 },
  { _id: "s14", name: "REST APIs", category: "Backend", level: 87 },

  // Cloud
  { _id: "s15", name: "AWS Lambda", category: "Cloud", level: 89 },
  { _id: "s16", name: "Amazon S3", category: "Cloud", level: 88 },
  { _id: "s17", name: "API Gateway", category: "Cloud", level: 87 },
  { _id: "s18", name: "DynamoDB", category: "Cloud", level: 86 },
  { _id: "s19", name: "Amazon Cognito", category: "Cloud", level: 84 },
  { _id: "s20", name: "IAM", category: "Cloud", level: 85 },
  { _id: "s21", name: "Amazon EC2", category: "Cloud", level: 84 },
  { _id: "s22", name: "Amazon Bedrock", category: "Cloud", level: 87 },
  { _id: "s23", name: "EventBridge", category: "Cloud", level: 83 },

  // AI & Automation
  { _id: "s24", name: "AI Agents", category: "AI & Automation", level: 89 },
  { _id: "s25", name: "RAG", category: "AI & Automation", level: 87 },
  { _id: "s26", name: "Flowise", category: "AI & Automation", level: 84 },
  { _id: "s27", name: "Activepieces", category: "AI & Automation", level: 82 },
  { _id: "s28", name: "Open WebUI", category: "AI & Automation", level: 82 },
  { _id: "s29", name: "n8n", category: "AI & Automation", level: 80 },
  { _id: "s30", name: "Prompt Engineering", category: "AI & Automation", level: 88 },

  // Databases
  { _id: "s31", name: "PostgreSQL", category: "Databases", level: 87 },
  { _id: "s32", name: "MongoDB", category: "Databases", level: 88 },
  { _id: "s33", name: "DynamoDB", category: "Databases", level: 86 },

  // Tools
  { _id: "s34", name: "Git", category: "Tools", level: 90 },
  { _id: "s35", name: "GitHub", category: "Tools", level: 89 },
  { _id: "s36", name: "GitLab", category: "Tools", level: 82 },
  { _id: "s37", name: "VS Code", category: "Tools", level: 89 },
  { _id: "s38", name: "Docker", category: "Tools", level: 85 },
  { _id: "s39", name: "Postman", category: "Tools", level: 83 },
  { _id: "s40", name: "ERPNext", category: "Tools", level: 78 },
  { _id: "s41", name: "Vercel", category: "Tools", level: 80 },
];

// Category display order
const CATEGORY_ORDER = [
  "Languages",
  "Frontend",
  "Backend",
  "Cloud",
  "AI & Automation",
  "Databases",
  "Tools",
  "Frameworks",
  "Other",
];

const CATEGORY_MAP: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  cloud: "Cloud",
  "ai & automation": "AI & Automation",
  ai: "AI & Automation",
  automation: "AI & Automation",
  database: "Databases",
  databases: "Databases",
  language: "Languages",
  languages: "Languages",
  framework: "Frameworks",
  frameworks: "Frameworks",
  tool: "Tools",
  tools: "Tools",
  other: "Other",
};

const TOOLS_OVERRIDE = new Set([
  "Vercel",
  "GitLab",
  "GitHub",
  "Docker",
  "Kubernetes",
  "Postman",
  "Flowise",
  "Activepiece",
  "n8n",
  "Open WebUI",
  "OpenWebUI",
  "ERPNext",
  "VS Code",
  "Git",
  "Thingsboard",
]);

const CLOUD_OVERRIDE = new Set([
  "AWS Lambda",
  "Amazon S3",
  "API Gateway",
  "DynamoDB",
  "Amazon Cognito",
  "IAM",
  "Amazon EC2",
  "EventBridge",
  "Amazon Bedrock",
]);

const LANGUAGE_OVERRIDE = new Set([
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
  "C/C++",
]);

// Category accent colors
const CATEGORY_COLORS: Record<string, string> = {
  Frontend: "from-blue-500/10 to-cyan-500/10 border-blue-400/20",
  Backend: "from-green-500/10 to-emerald-500/10 border-green-400/20",
  Cloud: "from-orange-500/10 to-yellow-500/10 border-orange-400/20",
  "AI & Automation": "from-purple-500/10 to-pink-500/10 border-purple-400/20",
  Databases: "from-indigo-500/10 to-violet-500/10 border-indigo-400/20",
  Languages: "from-sky-500/10 to-blue-500/10 border-sky-400/20",
  Frameworks: "from-emerald-500/10 to-teal-500/10 border-emerald-400/20",
  Tools: "from-rose-500/10 to-primary/10 border-rose-400/20",
  Other: "from-neutral-500/10 to-slate-500/10 border-neutral-400/20",
};

const CATEGORY_ICONS: Record<string, string> = {
  Frontend: "🎨",
  Backend: "⚙️",
  Cloud: "☁️",
  "AI & Automation": "🤖",
  Databases: "🗄️",
  Tools: "🛠️",
};

/**
 * Skills Component
 * Redesigned for Professional Feminine Theme.
 * Shows static fallback data when DB is empty.
 * Soft UI cards with clean progress indicators.
 */
export function Skills({ skills }: SkillsProps) {
  // Use the exact requested static skills list.
  const effectiveSkills = STATIC_SKILLS;

  const normalizedSkills = effectiveSkills.map((skill) => {
    const normalizedCategory = CATEGORY_MAP[skill.category?.toLowerCase().trim()] || skill.category;
    const name = skill.name.trim();

    if (CLOUD_OVERRIDE.has(name)) {
      return { ...skill, category: "Cloud" };
    }

    if (TOOLS_OVERRIDE.has(name)) {
      return { ...skill, category: "Tools" };
    }

    if (LANGUAGE_OVERRIDE.has(name)) {
      return { ...skill, category: "Languages" };
    }

    return { ...skill, category: normalizedCategory };
  });

  const rawCategories = Array.from(
    new Set(normalizedSkills.map((s) => s.category))
  );
  // Sort categories by preferred order, put unknown ones at end
  const categories = [
    ...CATEGORY_ORDER.filter((c) => rawCategories.includes(c)),
    ...rawCategories.filter((c) => !CATEGORY_ORDER.includes(c)),
  ];

  return (
    <section id="skills" className="py-24 bg-background relative">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <Sparkles color="hsl(var(--primary))">
            <h2 className="text-4xl font-serif font-bold text-foreground">
              Skills & Expertise<span className="text-primary">.</span>
            </h2>
          </Sparkles>
          <p className="mt-4 text-muted-foreground text-lg font-light max-w-xl mx-auto">
            Full-stack to cloud-native — a diverse toolkit built through real-world engineering, AI retrieval systems, and AWS-ready product delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => {
            const accentClass = CATEGORY_COLORS[category] || "border-primary/20 text-primary";

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 30px -10px rgba(var(--primary), 0.2)",
                }}
                className="relative bg-card/80 border border-border/60 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_25px_80px_-35px_rgba(0,0,0,0.35)] transition-all duration-300 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category Header */}
                <div className="flex flex-col gap-4 mb-6 border-b border-border/50 pb-4 relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/70 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-muted-foreground shadow-sm">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    Skill Category
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">{category}</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {normalizedSkills
                    .filter((s) => s.category === category)
                    .map((skill) => (
                      <motion.span
                        key={skill._id}
                        whileHover={{ scale: 1.02 }}
                        className="inline-flex items-center rounded-full border border-border/70 bg-background/70 px-4 py-2 text-sm font-medium text-foreground transition-all duration-200 shadow-sm"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
