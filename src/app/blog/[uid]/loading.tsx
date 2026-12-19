import { NoteDetailSkeleton } from "@/components/page-skeletons";
import { ScrollReset } from "@/components/scroll-reset";

export default function ArticleLoading() {
  return (
    <>
      <ScrollReset />
      <NoteDetailSkeleton />
    </>
  );
}
