import { seedProfiles } from "../src/server/seed";

async function main() {
  const total = await seedProfiles();
  console.log(`Seeded profiles into Atlas. Collection total: ${total}.`);
  process.exit(0);
}

main().catch((error) => {
  console.error("Seed failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
