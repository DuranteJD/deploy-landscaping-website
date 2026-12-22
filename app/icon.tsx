import { ImageResponse } from "next/og";

// Browser tab and search result icon: a white "C" on the brand blue.
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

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
          background: "#0C54A5",
          color: "white",
          fontSize: 36,
          fontWeight: 700,
        }}
      >
        C
      </div>
    ),
    size,
  );
}
