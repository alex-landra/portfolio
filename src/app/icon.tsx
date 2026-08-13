import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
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
          fontSize: 42,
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
