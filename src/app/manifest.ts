import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ELORA GALLERY",
    short_name: "ELORA",
    description: "فروشگاه پوشاک زنانه ELORA GALLERY",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#710C29",
    icons: [
      {
        src: "/images/icon-elora.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
