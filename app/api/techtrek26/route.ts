export const runtime = "nodejs";

export async function POST() {
  return Response.json(
    {
      success: false,
      message: "Registrations for TechTrek 2026 are now closed.",
    },
    { status: 403 }
  );
}