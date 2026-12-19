"use client";

import { usePathname } from "next/navigation";
import {
  BlogListSkeleton,
  NoteDetailSkeleton,
} from "@/components/page-skeletons";
import { ScrollReset } from "@/components/scroll-reset";

// Detail routes are nested under this segment, so this boundary can
// be the first one shown when navigating to /blog/[uid]. Pick the
// skeleton for the target path: category/tag pages are list-shaped.
export default function BlogLoading() {
  const pathname = usePathname();
  const segment = pathname.split("/")[2] ?? "";
  const isDetail =
    /^\/blog\/[^/]+/.test(pathname) &&
    segment !== "category" &&
    segment !== "tag";
  return (
    <>
      <ScrollReset />
      {isDetail ? <NoteDetailSkeleton /> : <BlogListSkeleton />}
    </>
  );
}
