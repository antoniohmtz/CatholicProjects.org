const IMAGE_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];

export default function LcpImagePreload({ src, sizes, quality = 75 }: { src: string; sizes: string; quality?: number }) {
  if (!src) return null;
  const imageSrcSet = IMAGE_WIDTHS.map(
    (width) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality} ${width}w`,
  ).join(", ");
  return <link rel="preload" as="image" imageSrcSet={imageSrcSet} imageSizes={sizes} fetchPriority="high" />;
}
