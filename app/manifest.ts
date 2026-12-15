import type { MetadataRoute } from "next";

/*
 * manifest.ts
 * -----------
 * Lets phones "install" JINX! to the home screen like an app, with its own
 * name, icon and colors, opening without the browser bars.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JINX! — Great minds croak alike",
    short_name: "JINX!",
    description: "A magical party word game for wizard frogs.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0418",
    theme_color: "#150828",
    // The J from the JINX! title (made by scripts/prepare-title.mjs).
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
