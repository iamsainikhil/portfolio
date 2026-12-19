import { ProjectDetailSkeleton } from "@/components/page-skeletons";
import { ScrollReset } from "@/components/scroll-reset";

export default function ProjectLoading() {
  return (
    <>
      <ScrollReset />
      <ProjectDetailSkeleton />
    </>
  );
}
