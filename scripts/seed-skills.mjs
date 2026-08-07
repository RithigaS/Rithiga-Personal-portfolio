/**
 * Seed Script: New Skills (ESM version)
 * Run: node scripts/seed-skills.mjs
 *
 * Adds Cloud, AI, Tools, and Database skill categories to MongoDB.
 * Existing skills are NOT deleted — only new ones added if not present.
 */

import { MongoClient } from "mongodb";
import { readFileSync } from "fs";
import { resolve } from "path";

// Read .env.local manually
const envPath = resolve(process.cwd(), ".env.local");
const envContent = readFileSync(envPath, "utf-8");
const envVars = Object.fromEntries(
  envContent
    .split("\n")
    .filter((line) => line.includes("=") && !line.startsWith("#"))
    .map((line) => {
      const [key, ...rest] = line.split("=");
      return [key.trim(), rest.join("=").trim().replace(/^"|"$/g, "")];
    })
);

const uri = envVars["MONGODB_URI"];
if (!uri) {
  console.error("❌ MONGODB_URI not found in .env.local");
  process.exit(1);
}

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
  { name: "Thingsboard", category: "Tools" },
  { name: "Knowledgebase", category: "Tools" },
];

const client = new MongoClient(uri);

try {
  await client.connect();
  console.log("✅ Connected to MongoDB");

  const db = client.db();
  const collection = db.collection("skills");

  let added = 0;
  let skipped = 0;

  for (const skill of NEW_SKILLS) {
    const exists = await collection.findOne({
      name: skill.name,
      category: skill.category,
    });

    if (!exists) {
      await collection.insertOne({
        ...skill,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log(`  ➕ Added: ${skill.name} [${skill.category}]`);
      added++;
    } else {
      console.log(`  ⏭  Skipped (exists): ${skill.name}`);
      skipped++;
    }
  }

  console.log(`\n🎉 Done! Added: ${added}, Skipped: ${skipped}`);

  // Show all skill categories now in DB
  const allSkills = await collection.find({}).toArray();
  const categories = [...new Set(allSkills.map((s) => s.category))];
  console.log(`\n📦 All categories in DB: ${categories.join(", ")}`);
  console.log(`   Total skills: ${allSkills.length}`);
} catch (err) {
  console.error("❌ Failed:", err.message);
} finally {
  await client.close();
}
