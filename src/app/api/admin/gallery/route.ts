import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  createGalleryItem,
  deleteGalleryItem,
  listGalleryItems,
  updateGalleryItem,
  writeAuditLog,
} from "@/lib/db";
import { generateReference, sanitizeText } from "@/lib/security";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await listGalleryItems(false);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = req.headers.get("content-type") || "";

    let title = "";
    let category = "";
    let caption = "";
    let mediaUrl = "";
    let mediaType: "image" | "video" = "image";
    let isPublished = true;
    let isRepresentative = false;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      title = sanitizeText(formData.get("title"), 120);
      category = sanitizeText(formData.get("category"), 80);
      caption = sanitizeText(formData.get("caption"), 500);
      mediaType = formData.get("mediaType") === "video" ? "video" : "image";
      isPublished = formData.get("isPublished") !== "false";
      isRepresentative = formData.get("isRepresentative") === "true";

      const file = formData.get("file");
      const providedUrl = sanitizeText(formData.get("mediaUrl"), 500);

      if (file instanceof File && file.size > 0) {
        const maxBytes = 15 * 1024 * 1024;
        if (file.size > maxBytes) {
          return NextResponse.json({ error: "File exceeds 15 MB limit." }, { status: 400 });
        }
        const allowedImage = ["image/jpeg", "image/png", "image/webp", "image/avif"];
        const allowedVideo = ["video/mp4", "video/webm"];
        if (![...allowedImage, ...allowedVideo].includes(file.type)) {
          return NextResponse.json(
            { error: "Unsupported file format. Use JPEG, PNG, WebP, AVIF, MP4, or WebM." },
            { status: 400 }
          );
        }
        mediaType = allowedVideo.includes(file.type) ? "video" : "image";
        const ext = file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "bin";
        const filename = `${generateReference("GAL")}.${ext}`;
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        fs.mkdirSync(uploadDir, { recursive: true });
        const buffer = Buffer.from(await file.arrayBuffer());
        fs.writeFileSync(path.join(uploadDir, filename), buffer);
        mediaUrl = `/uploads/${filename}`;
      } else if (providedUrl) {
        mediaUrl = providedUrl;
      }
    } else {
      const body = await req.json();
      title = sanitizeText(body.title, 120);
      category = sanitizeText(body.category, 80);
      caption = sanitizeText(body.caption, 500);
      mediaUrl = sanitizeText(body.mediaUrl, 500);
      mediaType = body.mediaType === "video" ? "video" : "image";
      isPublished = body.isPublished !== false;
      isRepresentative = Boolean(body.isRepresentative);
    }

    if (!title || !category || !caption || !mediaUrl) {
      return NextResponse.json(
        { error: "Title, category, caption, and media file or URL are required." },
        { status: 400 }
      );
    }

    const item = await createGalleryItem({
      title,
      category,
      caption,
      mediaUrl,
      mediaType,
      isPublished,
      isRepresentative,
    });

    await writeAuditLog({
      actor: session.email,
      action: "ADMIN_GALLERY_ITEM_CREATED",
      entityType: "gallery",
      entityId: String(item.id),
      details: `${item.title} (${item.category})`,
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("Admin gallery upload error:", err);
    return NextResponse.json(
      { error: "Unable to save gallery item. Note: serverless deployments with read-only filesystems should supply a hosted media URL." },
      { status: 500 }
    );
  }
}

const patchSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(2).max(120).optional(),
  category: z.string().trim().min(2).max(80).optional(),
  caption: z.string().trim().min(2).max(500).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid gallery update payload." }, { status: 400 });
  }
  const updated = await updateGalleryItem(parsed.data.id, parsed.data);
  if (!updated) {
    return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
  }
  await writeAuditLog({
    actor: session.email,
    action: "ADMIN_GALLERY_ITEM_UPDATED",
    entityType: "gallery",
    entityId: String(updated.id),
    details: `Published=${updated.isPublished}`,
  });
  return NextResponse.json({ item: updated });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(req.url);
  const id = Number(url.searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Valid ID is required." }, { status: 400 });
  }
  const deleted = await deleteGalleryItem(id);
  if (!deleted) {
    return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
  }
  await writeAuditLog({
    actor: session.email,
    action: "ADMIN_GALLERY_ITEM_DELETED",
    entityType: "gallery",
    entityId: String(id),
  });
  return NextResponse.json({ deleted: true });
}
