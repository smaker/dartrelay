export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    service: "dartrelay-web",
    status: "operational",
    checkedAt: new Date().toISOString(),
  });
}
