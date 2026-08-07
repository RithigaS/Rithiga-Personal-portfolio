// Quick MongoDB connection test
// Run: node scripts/test-connection.mjs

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
console.log("🔍 Testing URI:", uri.replace(/:([^:@]+)@/, ":****@")); // hide password in log

if (!uri) {
  console.error("❌ MONGODB_URI not found in .env.local");
  process.exit(1);
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });

try {
  await client.connect();
  const db = client.db();
  const collections = await db.listCollections().toArray();
  console.log("✅ Connected successfully!");
  console.log("📦 Collections found:", collections.map((c) => c.name));
  
  // Count documents in key collections
  for (const col of ["projects", "skills", "experiences", "achievements"]) {
    try {
      const count = await db.collection(col).countDocuments();
      console.log(`   ${col}: ${count} documents`);
    } catch (e) {
      console.log(`   ${col}: (not found)`);
    }
  }
} catch (err) {
  console.error("❌ Connection failed:", err.message);
  
  if (err.message.includes("bad auth")) {
    console.log("\n💡 Fix: Go to MongoDB Atlas → Security → Database Access");
    console.log("   → Edit user → Reset password → Use simple password (no special chars)");
  } else if (err.message.includes("network") || err.message.includes("ENOTFOUND")) {
    console.log("\n💡 Fix: Check Network Access in Atlas — add 0.0.0.0/0 to allow all IPs");
  }
} finally {
  await client.close();
}
