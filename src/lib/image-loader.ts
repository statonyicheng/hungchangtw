import sizes from "./image-sizes.json";

/** Static export has no image server, so point each width at a file made by scripts/make-image-sizes.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const full = (sizes as Record<string, number>)[src];
  if (!full || width >= full) return src;
  return src.replace(/\/(?:img|brand)\/([^/]+)(\.\w+)$/, `/r/$1-${width}$2`);
}
