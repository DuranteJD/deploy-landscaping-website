import { ImageResponse } from "next/og";

// Home screen icon for iPhone and iPad: a white "C" on the brand blue.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0C54A5",
          color: "white",
          fontSize: 128,
          fontWeight: 700,
        }}
      >
        C
      </div>
    ),
    size,
  );
}
