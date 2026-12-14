import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Authorizes direct browser → Vercel Blob uploads for the booking form
 * reference images (same pattern as ezequielhernandezart-website). The browser asks this
 * route for a short-lived token, then streams the file straight to Blob, so
 * full-size phone photos never hit the serverless body-size limit. Requires
 * BLOB_READ_WRITE_TOKEN (set automatically once a Blob store is connected).
 */

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
  "image/avif",
];

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB — a straight-from-the-phone photo.

export async function POST(request: Request): Promise<NextResponse> {
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("[julian/upload] BLOB_READ_WRITE_TOKEN not set — uploads disabled.");
    return NextResponse.json({ error: "Uploads are not configured yet." }, { status: 503 });
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ALLOWED_IMAGE_TYPES,
        maximumSizeInBytes: MAX_UPLOAD_BYTES,
        addRandomSuffix: true,
      }),
      // Reference images are non-critical; nothing to persist server-side here.
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 400 }
    );
  }
}
