import { useEffect, useState } from "react";

/**
 * Tracks whether the page's initial resources are ready for display.
 *
 * Waits for non-lazy images to decode and document fonts to load, then
 * allows two animation frames for the browser to prepare the page for
 * rendering.
 *
 * Failed image or font loading does not prevent the page from becoming
 * ready. Pending animation frames are cancelled when the component unmounts.
 *
 * @returns `true` when the initial resources are ready; otherwise, `false`.
 */
export function usePageReady() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    let frameId = 0;

    async function checkResources() {
      const images = Array.from(document.images);

      const imagePromises = images
        .filter((image) => image.loading !== "lazy")
        .map((image) =>
          typeof image.decode === "function"
            ? image.decode().catch(() => undefined)
            : Promise.resolve(),
        );

      await Promise.all([
        ...imagePromises,
        document.fonts?.ready ?? Promise.resolve(),
      ]);

      if (isCancelled) return;

      frameId = requestAnimationFrame(() => {
        frameId = requestAnimationFrame(() => {
          if (!isCancelled) setIsReady(true);
        });
      });
    }

    void checkResources().catch(() => {
      if (!isCancelled) setIsReady(true);
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(frameId);
    };
  }, []);

  return isReady;
}
