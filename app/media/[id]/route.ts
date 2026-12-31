import { readImage } from "@/lib/cms/media";
import { databaseAvailable } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const image = databaseAvailable ? await readImage(id) : undefined;
  if (!image) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    // Every upload has its own address, so it can be cached for good.
    headers: { "content-type": image.type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" },
  });
}
