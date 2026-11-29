import { getFeed } from "@/server/discover";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const profiles = await getFeed();
    return Response.json({ profiles });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed to load feed";
    return Response.json({ error: message }, { status: 500 });
  }
}
