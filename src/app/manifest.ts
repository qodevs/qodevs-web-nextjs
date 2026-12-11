import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QODEVS Medical Software Engineering",
    short_name: "QODEVS",
    description: "BSI TR-03161 ready medical software, DiGA and DiPA engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00827A",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
