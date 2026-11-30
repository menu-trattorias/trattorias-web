import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trattorias Varkala",
    short_name: "Trattorias",
    description:
      "Cliff-top restaurant on North End Cliff, Holiday Homes homestay near North Cliff, and Tranquil B&B with a pool near Odayam Beach in Varkala, Kerala.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f9f6",
    theme_color: "#2a9d8f",
    icons: [
      { src: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
