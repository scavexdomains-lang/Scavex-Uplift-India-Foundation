import { NextResponse } from "next/server";
import { listGalleryItems } from "@/lib/db";

export async function GET() {
  try {
    const items = await listGalleryItems(true);
    return NextResponse.json({ items });
  } catch (err) {
    console.error("Public gallery fetch error:", err);
    return NextResponse.json({ items: [] });
  }
}
