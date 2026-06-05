// app/api/download/[filename]/route.ts

import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "file";

  const filePath = path.join(process.cwd(), "public", filename);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "file not found" }, { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);
  const isText = type === "text";

  const mimeTypes: Record<string, string> = {
    js: "application/javascript",
    ts: "text/plain",
    md: "text/markdown",
    json: "application/json",
  };
  const ext = filename.split(".").pop() || "text/plain";
  const contentType = mimeTypes[ext] || "application/octet-stream";

  if (isText) {
    const content = fileBuffer.toString("utf-8");
    return new NextResponse(content, {
      headers: { "Content-Type": contentType },
    });
  }

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename=${filename}`,
    },
  });
}
