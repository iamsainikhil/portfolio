"use client";

import { usePathname } from "next/navigation";
import {
  ProjectDetailSkeleton,
  ProjectsListSkeleton,
} from "@/components/page-skeletons";
import { ScrollReset } from "@/components/scroll-reset";

// Detail routes are nested under this segment, so this boundary can
// be the first one shown when navigating to /projects/[id]. Pick the
// skeleton for the target path instead of always showing the list.
export default function ProjectsLoading() {
  const pathname = usePathname();
  const isDetail = /^\/projects\/[^/]+/.test(pathname);
  return (
    <>
      <ScrollReset />
      {isDetail ? <ProjectDetailSkeleton /> : <ProjectsListSkeleton />}
    </>
  );
}
