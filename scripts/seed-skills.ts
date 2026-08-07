/**
 * Seed Script: New Skills
 * Run: npx ts-node --project tsconfig.json scripts/seed-skills.ts
 *
 * Adds Cloud, AI, Tools, and Database skill categories to MongoDB.
 * Existing skills are NOT deleted — only new ones added if not present.
 */

import mongoose from "mongoose";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not found in .env.local");
  process.exit(1);
}

const SkillSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    level: Number,
  },
  { timestamps: true }
);

const Skill = mongoose.models.Skill || mongoose.model("Skill", SkillSchema);

const NEW_SKILLS = [
  // Cloud — AWS
  { name: "AWS Lambda", category: "Cloud", level: 80 },
  { name: "Amazon S3", category: "Cloud", level: 82 },
  { name: "API Gateway", category: "Cloud", level: 78 },
  { name: "DynamoDB", category: "Cloud", level: 76 },
  { name: "Amazon Cognito", category: "Cloud", level: 72 },
  { name: "IAM", category: "Cloud", level: 74 },
  { name: "Amazon EC2", category: "Cloud", level: 70 },
  { name: "EventBridge", category: "Cloud", level: 68 },
  { name: "Amazon Bedrock", category: "Cloud", level: 80 },

  // AI
  { name: "Generative AI", category: "AI", level: 80 },
  { name: "AI Agents", category: "AI", level: 76 },
  { name: "RAG", category: "AI", level: 78 },
  { name: "Prompt Engineering", category: "AI", level: 82 },
  { name: "LLM Applications", category: "AI", level: 75 },

  // Database
  { name: "PostgreSQL", category: "Database", level: 78 },
  { name: "MongoDB", category: "Database", level: 85 },
  { name: "DynamoDB", category: "Database", level: 76 },

  // Tools
  { name: "GitLab", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Kubernetes", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Flowise", category: "Tools" },
  { name: "Activepiece", category: "Tools" },
  { name: "n8n", category: "Tools" },
  { name: "OpenWebUI", category: "Tools" },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("✅ Connected to MongoDB");

  let added = 0;
  let skipped = 0;

  for (const skill of NEW_SKILLS) {
    const exists = await Skill.findOne({ name: skill.name, category: skill.category });
    if (!exists) {
      await Skill.create(skill);
      console.log(`  ➕ Added: ${skill.name} [${skill.category}]`);
      added++;
    } else {
      console.log(`  ⏭  Skipped (already exists): ${skill.name}`);
      skipped++;
    }
  }

  console.log(`\n🎉 Done! Added: ${added}, Skipped: ${skipped}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
