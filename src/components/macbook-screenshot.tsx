import Image from "next/image";
import { cn } from "@/lib/utils";

interface MacbookScreenshotProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Full-page screenshot inside a static MacBook frame, the treatment
 * the old Angular portfolio used (`app-devices`): the gold MacBook
 * mockup (hollow screen) overlaid on the screenshot, which scrolls
 * vertically inside the screen. Frame aspect is fixed, so cards stay
 * a consistent height regardless of the screenshot's own dimensions.
 */
export function MacbookScreenshot({
  src,
  alt,
  className,
  priority = false,
}: MacbookScreenshotProps) {
  return (
    <div
      className={cn(
        "project-art relative mx-auto w-full max-w-[560px] dark:drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      {/* Scrollable screen (behind the frame's hollow display area) */}
      <div
        data-cursor="Scroll"
        tabIndex={0}
        role="region"
        aria-label={`${alt}, scrollable screenshot`}
        className="macbook-screen absolute left-[12%] top-[6.25%] z-0 h-[80%] w-[76%] overflow-x-hidden overflow-y-auto bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          sizes="(max-width: 1024px) 80vw, 560px"
          priority={priority}
          className="block h-auto w-full"
          draggable={false}
        />
      </div>

      {/* MacBook frame (transparent screen cut-out) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/macbook-portrait-gold.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none relative z-10 block w-full select-none dark:brightness-[0.88] dark:saturate-[0.8]"
      />
    </div>
  );
}
