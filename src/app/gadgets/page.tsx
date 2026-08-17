import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getGadgets } from "@/lib/content";

export const metadata: Metadata = {
  title: "道具",
  description:
    "任意門、竹蜻蜓、時光機、翻譯蒟蒻——四次元口袋裡的道具，以及它們在現實中被追上的部分。",
};

export default async function GadgetsPage() {
  const gadgets = await getGadgets();

  return (
    <>
      <PageHero
        kicker="四次元口袋"
        title="道具"
        lead="留意一個反覆出現的模式：大雄拿到道具、濫用、然後自食惡果。這套喜劇節奏底下，其實是一門寫給小學生看的技術倫理課。"
      />

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gadgets.map((g, i) => (
            <article
              key={g.id}
              className="flex flex-col rounded-2xl border border-line bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
            >
              <span className="font-display text-xs font-extrabold tabular-nums text-ink-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display mt-2 text-xl font-extrabold">
                {g.name}
              </h2>
              <p className="mt-1 text-sm text-ink-soft/80">{g.jp}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-ink-soft">
                {g.summary}
              </p>
              {g.reality ? (
                <div className="mt-5 rounded-xl bg-dora-blue/8 p-4">
                  <p className="tracking-label text-[10px] font-bold uppercase text-dora-blue-deep">
                    現實對照
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                    {g.reality}
                  </p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
