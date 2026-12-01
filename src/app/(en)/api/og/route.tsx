import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Yazed Al-Ashkar — Front-End Developer & AI Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const arabic = searchParams.get("lang") === "ar";
  const project = searchParams.get("project");
  const fontBytes = await readFile(join(process.cwd(), "public", "fonts", "IBMPlexSansArabic-Regular.ttf"));
  const fontData = new Uint8Array(fontBytes).buffer;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#f3f5f8",
          background: "radial-gradient(circle at 82% 18%, #26341b 0, #10141a 34%, #090b10 72%)",
          fontFamily: "IBM Plex Sans Arabic",
        }}
      >
        <div style={{ display: "flex", color: "#b7f36b", fontSize: 24, letterSpacing: 4 }}>YA / PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -3 }}>
            {project || profile.name}
          </div>
          <div style={{ color: "#b7f36b", fontSize: 32 }}>
            {arabic ? "يازد الأشقر · مطور واجهات وحلول ذكاء اصطناعي" : "Front-End Developer & AI Solutions"}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#9da5b3", fontSize: 22 }}>
          <span>{profile.nameArabic}</span><span>yazed-alashkar.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "IBM Plex Sans Arabic", data: fontData, weight: 400, style: "normal" }],
    },
  );
}
