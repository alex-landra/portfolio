import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const gloock = await readFile(
    join(process.cwd(), "src/assets/fonts/Gloock-Regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0f0c",
          color: "#e1ebd4",
          fontFamily: "Gloock",
          fontSize: 118,
          lineHeight: 1,
        }}
      >
        a
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Gloock", data: gloock, style: "normal", weight: 400 }],
    }
  );
}
