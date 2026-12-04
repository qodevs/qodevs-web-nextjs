import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDictionary } from "@/dictionaries";

export const alt = "QODEVS Medical Software Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "de" }];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "de");
  const logo = await readFile(join(process.cwd(), "public", "logo-final.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #04201f 0%, #00827A 100%)",
          color: "white",
        }}
      >
        <img src={logoSrc} alt="" width={240} height={80} style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>{dict.meta.home_title.replace(/^QODEVS \| /, "")}</div>
          <div style={{ fontSize: 28, opacity: 0.85 }}>qodevs.com</div>
        </div>
      </div>
    ),
    size
  );
}
