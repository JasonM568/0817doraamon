import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TimelineView } from "@/components/TimelineView";
import { getTimeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "完整年表",
  description:
    "從 1933 年作者出生，到 1969 年連載開始，再到今日——《哆啦A夢》發展過程的完整年表。",
};

export default async function TimelinePage() {
  const events = await getTimeline();

  return (
    <>
      <PageHero
        kicker="1933 — 至今"
        title="完整年表"
        lead="從兩個富山縣少年的相遇，到一隻機器貓成為外交大使。以下依日本原始的連載、首播與上映時間排列。"
      />
      <TimelineView events={events} />
    </>
  );
}
