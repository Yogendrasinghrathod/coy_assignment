import { getMatches } from "@/server/discover";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const matches = await getMatches();
    return Response.json({ matches });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed to load matches";
    return Response.json({ error: message }, { status: 500 });
  }
}
