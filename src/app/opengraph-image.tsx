import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Boxtv.ma — IPTV Maroc Premium";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoData = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #050505 0%, #111113 50%, #050505 100%)",
          color: "#f4f4f5",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={220} height={220} alt="Boxtv.ma" />
        <div
          style={{
            fontSize: 36,
            marginTop: 12,
            color: "#ffffff",
            letterSpacing: -1,
            fontWeight: 700,
          }}
        >
          Boxtv.ma
        </div>
        <div
          style={{
            fontSize: 22,
            marginTop: 6,
            color: "#a1a1aa",
            letterSpacing: 1,
            fontWeight: 500,
          }}
        >
          IPTV Maroc Premium · HD / 4K · Anti-freeze
        </div>
      </div>
    ),
    { ...size },
  );
}
