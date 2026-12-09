import { getImageProps } from "next/image";
import { fileUrl } from "@/lib/pocketbase";
import type { BaseRecord } from "@/types/pocketbase";

interface OptimizedImageOptions {
  /**
   * How wide the image shows on screen, e.g. "100vw" or
   * "(min-width: 1024px) 50vw, 100vw". The browser uses it to pick the
   * smallest file that still looks sharp.
   */
  sizes: string;
  /** For the first image on the page: load it right away, not lazily */
  priority?: boolean;
  /**
   * Which PocketBase copy Next.js starts from. The originals are often
   * 2-3 MB, which Next.js may not download within its 7 second limit, so by
   * default it starts from PocketBase's 1080px copy (every image field has
   * that size set up). null = start from the original.
   */
  thumb?: string | null;
}

/** What optimizedImage() returns: spread it onto an <img> */
export type OptimizedImageProps = ReturnType<typeof optimizedImage>;

/**
 * Props for an <img> that loads a PocketBase image through Next.js's
 * image optimizer: resized to the visitor's screen and converted to WebP.
 *
 * We use getImageProps (the same thing <Image> uses inside) on a plain
 * <img>, so every image keeps its existing CSS and the site looks the same.
 *
 * Use it like: <img {...optimizedImage(item, item.img, { sizes: "100vw" })} alt="" />
 */
export function optimizedImage(
  record: BaseRecord,
  fileName: string,
  { sizes, priority = false, thumb = "1080x0" }: OptimizedImageOptions,
) {
  const { props } = getImageProps({
    src: fileUrl(record, fileName, thumb ?? undefined),
    alt: "",
    // "fill" means: no fixed width/height, our CSS decides the size
    fill: true,
    sizes,
    priority,
    // priority stops lazy loading; fetchPriority also tells the browser
    // to download this image before other images
    fetchPriority: priority ? "high" : undefined,
  });

  // Only the props that pick and load the file. "fill" also adds inline
  // styles (position: absolute, …): we leave those out, because each
  // image's own classes already size it. Every <img> sets its own alt.
  return {
    src: props.src,
    srcSet: props.srcSet,
    sizes: props.sizes,
    loading: props.loading,
    fetchPriority: props.fetchPriority,
    decoding: props.decoding,
  };
}
