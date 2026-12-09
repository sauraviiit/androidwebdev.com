import { NextRequest, NextResponse } from "next/server";
import { getSiteMediaAsset } from "@/lib/media/site-config";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!/^[A-Za-z0-9_.-]{4,100}$/.test(id)) {
    return new NextResponse("Invalid asset ID", { status: 400 });
  }

  const asset = await getSiteMediaAsset(id);
  if (!asset) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const totalSize = asset.data.byteLength;
  const contentType = asset.metadata.contentType || "application/octet-stream";
  const rangeHeader = request.headers.get("range");

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (match) {
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2]
        ? Math.min(Number.parseInt(match[2], 10), totalSize - 1)
        : totalSize - 1;

      if (start >= totalSize || start > end || Number.isNaN(start)) {
        return new NextResponse(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${totalSize}` },
        });
      }

      const slice = asset.data.slice(start, end + 1);
      return new NextResponse(slice, {
        status: 206,
        headers: {
          "Content-Type": contentType,
          "Content-Range": `bytes ${start}-${end}/${totalSize}`,
          "Content-Length": String(slice.byteLength),
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }
  }

  return new NextResponse(asset.data, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(totalSize),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
