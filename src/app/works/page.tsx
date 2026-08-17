import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getAnimeGenerations, getFilms } from "@/lib/content";

export const metadata: Metadata = {
  title: "動畫與電影",
  description:
    "三代電視動畫的更迭：1973 年的幻之日視版、1979 年大山羨代版的二十六年、2005 年水田山葵版的全面翻新，以及四十餘年劇場版裡的里程碑。",
};

export default async function WorksPage() {
  const [generations, films] = await Promise.all([
    getAnimeGenerations(),
    getFilms(),
  ]);

  return (
    <>
      <PageHero
        kicker="影像化的歷史"
        title="動畫與電影"
        lead="它被動畫化過三次。第一次只撐了半年，第二次播了二十六年，第三次至今還在播。而劇場版從 1980 年開始，幾乎沒有缺席過任何一年。"
      />

      {/* 三代動畫 */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
          三代電視動畫
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {generations.map((g) => (
            <article
              key={g.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white/70"
            >
              <div className="h-1.5" style={{ backgroundColor: g.color }} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-xl font-extrabold">
                  {g.title}
                </h3>
                <p
                  className="font-display mt-1.5 text-sm font-extrabold tabular-nums"
                  style={{ color: g.textColor }}
                >
                  {g.period}
                </p>

                <p className="mt-4 flex-1 text-sm leading-7 text-ink-soft">
                  {g.summary}
                </p>

                <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
                  {[
                    { k: "電視台", v: g.station },
                    { k: "製作", v: g.studio },
                    { k: "主角配音", v: g.voice },
                  ].map((row) => (
                    <div key={row.k} className="flex gap-3">
                      <dt className="w-16 shrink-0 text-ink-soft">{row.k}</dt>
                      <dd className="font-medium">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-5 space-y-1.5">
                  {g.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 text-sm leading-6 text-ink-soft"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: g.color }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 劇場版 */}
      <section className="border-t border-line bg-white/50">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            劇場版裡的里程碑
          </h2>
          <p className="mt-4 max-w-2xl leading-8 text-ink-soft">
            自 1980
            年起，每年一部幾乎成為慣例。以下並非完整片單，而是選錄在形式、主題或製作上具有轉折意義的作品。
          </p>

          <ol className="mt-12 space-y-6">
            {films.map((f) => (
              <li
                key={f.id}
                className="grid gap-3 border-b border-line pb-6 sm:grid-cols-[5rem_1fr] sm:gap-6"
              >
                <div className="font-display text-2xl font-extrabold tabular-nums text-dora-blue">
                  {f.year}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg font-extrabold">
                      {f.title}
                    </h3>
                    {f.milestone ? (
                      <span className="rounded-full bg-dora-yellow px-2.5 py-0.5 text-[11px] font-bold text-ink">
                        里程碑
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-sm text-ink-soft/80">{f.jp}</p>
                  <p className="mt-2.5 leading-7 text-ink-soft">{f.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
