import { fallbackProjects } from "@/lib/fallbackProjects";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Certifications } from "@/components/Certifications";
import dbConnect from "@/lib/mongodb";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import ExperienceModel from "@/models/Experience";
import Achievement from "@/models/Achievement";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export const dynamic = "force-dynamic"; // For demo purposes, ensure fresh data

async function getData() {
  await dbConnect();

  const projects = await Project.find({})
    .sort({ featured: -1, createdAt: -1 })
    .limit(3)
    .lean();
  const skills = await Skill.find({}).lean();
  const experience = await ExperienceModel.find({}).lean(); // Sort by date if needed
  const achievements = await Achievement.find({}).lean();

  // Helper to serialize Mongoose docs
  const serialize = (doc: any) => ({
    ...doc,
    _id: doc._id.toString(),
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
    date: doc.date?.toISOString(),
  });

  return {
    projects: projects.map(serialize),
    skills: skills.map(serialize),
    experience: experience.map(serialize),
    achievements: achievements.map(serialize),
  };
}

/**
 * Home Page
 * Server Component that fetches data (Projects, Skills, Experience, Achievements)
 * directly from the database and passes it to client components.
 * Falls back to empty arrays gracefully if DB is unavailable.
 */
export default async function Home() {
  let data = {
    projects: [] as any[],
    skills: [] as any[],
    experience: [] as any[],
    achievements: [] as any[],
  };
  let dbError = false;

  try {
    data = await getData();
  } catch (err: any) {
    console.error("Home Page DB Error (showing static content):", err.message);
    dbError = true;
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects projects={data.projects.length ? data.projects : fallbackProjects} loadFailed={dbError} viewMoreHref="/projects" />
      <Skills skills={data.skills} />
      <Experience experience={data.experience} />
      <Certifications achievements={data.achievements} />
      <Contact />

      {/* Professional Footer */}
      <footer className="relative py-12 border-t bg-secondary/10 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-[80px]" />
        </div>

        <div className="container px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="text-center md:text-left">
              <p className="text-xl font-serif font-bold text-foreground">
                Rithiga <span className="text-primary">Sadhasivam</span>
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Full Stack · Generative AI · AWS Cloud
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[
                {
                  icon: Github,
                  href: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME || ""}`,
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: `https://linkedin.com/in/${process.env.NEXT_PUBLIC_LINKEDIN_USERNAME || ""}`,
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: `mailto:${process.env.NEXT_PUBLIC_EMAIL || ""}`,
                  label: "Email",
                },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  aria-label={s.label}
                  className="p-2.5 rounded-full border border-border hover:border-primary/40 hover:text-primary hover:bg-primary/5 text-muted-foreground transition-all duration-300"
                >
                  <s.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()} Rithiga Sadhasivam.
              <br className="hidden md:block" />
              <span className="font-serif italic"> Crafted with elegance & Next.js.</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
