import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getNameRegions, getLegacies } from "@/lib/content";

export const metadata: Metadata = {
  title: "譯名與影響",
  description:
    "小叮噹、叮噹、機器貓——各地譯名的演變，以及藤子·F·不二雄那個讓全世界統一稱呼的遺願。",
};

export default async function LegacyPage() {
  const [regions, legacies] = await Promise.all([
    getNameRegions(),
    getLegacies(),
  ]);

  return (
    <>
      <PageHero
        kicker="在地化與文化影響"
        title="它曾經叫小叮噹"
        lead="藤子·F·不二雄生前留下一個心願：希望世界各地的孩子，都用同一個名字叫牠。1996 年他過世後，這個願望在亞洲各地陸續實現——代價是一整代人得跟童年的稱呼道別。"
      />

      {/* 譯名對照 */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
          各地譯名的演變
        </h2>

        <div className="mt-10 space-y-4">
          {regions.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-line bg-white/70 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="font-display text-xl font-extrabold">
                  {r.region}
                </h3>
                <span className="rounded-full bg-paper-dim px-3 py-1 text-xs font-bold text-ink-soft">
                  {r.changedAt}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="font-display rounded-xl border border-line bg-paper px-4 py-2.5 text-base font-extrabold text-ink-soft line-through decoration-dora-red/60 decoration-2">
                  {r.oldName}
                </span>
                <span className="text-xl text-ink-soft" aria-label="變更為">
                  →
                </span>
                <span className="font-display rounded-xl bg-dora-blue-deep px-4 py-2.5 text-base font-extrabold text-white">
                  {r.newName}
                </span>
              </div>

              <p className="mt-5 leading-8 text-ink-soft">{r.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 為什麼重要 */}
      <section className="sky-grain border-t border-line bg-dora-blue-ink">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            為什麼它撐得住五十年
          </h2>

          <div className="mt-12 space-y-10">
            {legacies.map((l, i) => (
              <article key={l.id} className="border-l-2 border-dora-yellow pl-6">
                <span className="font-display text-xs font-extrabold text-dora-yellow">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-xl font-extrabold text-white sm:text-2xl">
                  {l.title}
                </h3>
                <p className="mt-3 leading-8 text-white/70">{l.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
