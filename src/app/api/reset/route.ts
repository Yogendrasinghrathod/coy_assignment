import { resetDemo } from "@/server/discover";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await resetDemo();
    return Response.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed to reset";
    return Response.json({ error: message }, { status: 500 });
  }
}
