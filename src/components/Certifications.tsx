"use client";

import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { Sparkles } from "./Sparkles";

interface Achievement {
  _id: string;
  title: string;
  description: string;
  certificateImage?: string;
}

interface CertificationsProps {
  achievements: Achievement[];
}

/**
 * Certifications Component
 * Renders uploaded achievements only, no static placeholders.
 */
export function Certifications({ achievements }: CertificationsProps) {
  return (
    <section id="certifications" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[20%] left-[-5%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[300px] h-[300px] bg-secondary/30 rounded-full blur-[80px]" />
      </div>

      <div className="container px-6 mx-auto">
        <div className="text-center mb-6">
          <Sparkles color="hsl(var(--primary))">
            <h2 className="text-4xl font-serif font-bold text-foreground">
              Certifications<span className="text-primary">.</span>
            </h2>
          </Sparkles>
          <p className="mt-4 text-muted-foreground text-lg font-light max-w-xl mx-auto">
            Continuous learning across cloud, AI, and full-stack engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.length > 0 ? (
            achievements.map((ach, index) => (
              <motion.div
                key={ach._id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative group rounded-[2rem] border border-border/60 bg-card/90 p-8 shadow-[0_25px_80px_-35px_rgba(0,0,0,0.25)] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-60 rounded-[2rem] pointer-events-none" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-3xl bg-primary/10 text-2xl">
                      <Award className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
                      Certification
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground leading-snug">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {ach.description}
                    </p>
                  </div>

                  {ach.certificateImage && (
                    <div className="overflow-hidden rounded-3xl border border-border/60 bg-secondary/40 h-48 relative">
                      <img
                        src={ach.certificateImage}
                        alt={ach.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full rounded-[2rem] border border-border/60 bg-card/90 p-12 text-center text-muted-foreground shadow-[0_25px_80px_-35px_rgba(0,0,0,0.25)]">
              No certificates have been uploaded yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
