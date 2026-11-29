import { recordSwipe } from "@/server/discover";
import type { SwipeAction } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { profileId?: string; action?: SwipeAction };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }

  if (!body.profileId || !body.action) {
    return Response.json(
      { error: "profileId and action are required" },
      { status: 400 },
    );
  }

  try {
    const result = await recordSwipe(body.profileId, body.action);
    if (!result.ok) {
      return Response.json({ error: result.error }, { status: 400 });
    }
    return Response.json({ matched: result.matched, match: result.match });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed to swipe";
    return Response.json({ error: message }, { status: 500 });
  }
}
