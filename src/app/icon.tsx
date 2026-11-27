import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon — Atlas Night diamond */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07110c",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
          <path d="M12 22 L20 10 H44 L52 22 L32 28 Z" fill="#d4f5e0" />
          <path d="M12 22 L32 28 L32 56 Z" fill="#006b2b" />
          <path d="M52 22 L32 28 L32 56 Z" fill="#e8a317" />
          <path d="M20 10 L32 22 L44 10 Z" fill="#ffffff" opacity="0.7" />
          <path d="M24 14 L28 20 L34 16 Z" fill="#ffffff" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
