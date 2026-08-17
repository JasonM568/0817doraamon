import Link from "next/link";
import { HeroArt } from "@/components/HeroArt";
import { getTimeline } from "@/lib/content";
import { eraLabels } from "@/data/timeline";

const stats = [
  { value: "1969", label: "連載起點", note: "小學館六本學年誌同步刊出" },
  { value: "45", label: "卷單行本", note: "瓢蟲漫畫書系，1974–1996" },
  { value: "3", label: "代電視動畫", note: "1973 / 1979 / 2005" },
  { value: "40+", label: "部劇場版", note: "自 1980 年起幾乎年年推出" },
];

const chapters = [
  {
    id: "origin",
    period: "1933 — 1968",
    title: "在一切開始之前",
    body: "兩個富山縣的少年、一棟叫常盤莊的木造公寓，以及一部叫《小鬼Q太郎》的前作。哆啦A夢的所有零件，在它誕生前就已經備齊。",
    color: "#8B7355",
  },
  {
    id: "birth",
    period: "1969 — 1978",
    title: "抽屜被打開",
    body: "1969 年 12 月，六本學年誌同時刊出第一回。沒有盛大的開場，只有一隻藍色的貓從書桌抽屜裡爬出來。",
    color: "#E60012",
  },
  {
    id: "anime",
    period: "1979 — 2004",
    title: "走進每一個客廳",
    body: "第一次動畫化只撐了半年。六年後捲土重來的朝日版，靠著大山羨代的聲音播了整整二十六年，成為一個世代共同的背景音。",
    color: "#0095D9",
  },
  {
    id: "loss",
    period: "1996 — 2005",
    title: "作者離開之後",
    body: "1996 年藤子·F·不二雄病逝於書桌前。作品沒有停下，而是進入一段更困難的旅程：如何在沒有創造者的情況下繼續活著。",
    color: "#5A6B7C",
  },
  {
    id: "modern",
    period: "2005 — 至今",
    title: "被追上的未來",
    body: "換聲優、換畫風、換技術，然後發現當年畫下的那些道具，有一部分已經躺在我們口袋裡了。",
    color: "#F5A623",
  },
];

const featuredIds = [
  "1969-serialization",
  "1979-tvasahi",
  "1980-first-movie",
  "1996-death",
  "2005-mizuta-start",
  "2014-standbyme",
];

export default async function Home() {
  const timeline = await getTimeline();
  const featured = featuredIds
    .map((id) => timeline.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <>
      {/* Hero */}
      <section className="paper-grain relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-rise">
            <p className="tracking-label text-xs font-bold uppercase text-dora-blue-deep">
              1969 — 至今 ・ 一份發展年表
            </p>
            <h1 className="font-display mt-4 text-4xl font-extrabold leading-[1.15] sm:text-5xl lg:text-6xl">
              一隻藍色的貓，
              <br />
              如何走過半個世紀
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink-soft sm:text-lg">
              1969 年 12
              月，六本兒童學年誌上同時出現了一隻從抽屜爬出來的機器貓。牠的作者已經離開將近三十年，牠卻還在連載、還在播出、還在每年進戲院一次。
              <span className="text-ink">
                這裡記錄它從無到有、到今天的完整過程。
              </span>
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/timeline"
                className="rounded-full bg-dora-blue-deep px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-dora-blue/25 transition hover:bg-dora-blue-ink"
              >
                翻開完整年表
              </Link>
              <Link
                href="/legacy"
                className="rounded-full border-2 border-ink/12 bg-white/60 px-6 py-3.5 text-sm font-bold text-ink transition hover:border-dora-blue-deep hover:text-dora-blue-deep"
              >
                為什麼叫過「小叮噹」？
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <HeroArt className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* 關鍵數字 */}
      <section className="border-b border-line bg-white/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-5 sm:px-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-8 sm:px-4 sm:py-10">
              <div className="font-display text-4xl font-extrabold text-dora-blue sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm font-bold">{s.label}</div>
              <div className="mt-1 text-xs leading-5 text-ink-soft">
                {s.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 五個階段 */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <p className="tracking-label text-xs font-bold uppercase text-dora-blue-deep">
            分成五段來看
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">
            從一個點子，到一座持續運轉的文化機器
          </h2>
        </header>

        <ol className="mt-12 space-y-4">
          {chapters.map((c, i) => (
            <li
              key={c.id}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white/70 p-6 transition hover:border-transparent hover:shadow-xl hover:shadow-ink/5 sm:p-8"
            >
              <span
                className="absolute inset-y-0 left-0 w-1.5"
                style={{ backgroundColor: c.color }}
              />
              <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-8">
                <div className="sm:w-40">
                  <div className="font-display text-xs font-extrabold text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-display mt-1 text-base font-extrabold tabular-nums">
                    {c.period}
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl leading-8 text-ink-soft">
                    {c.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 精選節點 */}
      <section className="sky-grain border-y border-line bg-dora-blue-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <header className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="tracking-label text-xs font-bold uppercase text-dora-yellow">
                六個關鍵時刻
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                如果只能記住六天
              </h2>
            </div>
            <Link
              href="/timeline"
              className="rounded-full bg-dora-yellow px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              看全部 {timeline.length} 個節點 →
            </Link>
          </header>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((e) => (
              <article
                key={e.id}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-6 transition hover:bg-white/[0.11]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: eraLabels[e.era].color }}
                  />
                  <span className="font-display text-sm font-extrabold tabular-nums text-dora-yellow">
                    {e.date}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-lg font-extrabold leading-snug text-white">
                  {e.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {e.body.length > 96 ? `${e.body.slice(0, 96)}…` : e.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 導覽 */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
          繼續往下讀
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/works",
              title: "動畫與電影",
              body: "三代電視動畫的更迭，以及四十餘年劇場版裡的里程碑。",
              accent: "#0095D9",
            },
            {
              href: "/characters",
              title: "角色",
              body: "為什麼主角必須是全班最沒用的那一個。",
              accent: "#F5C518",
            },
            {
              href: "/gadgets",
              title: "道具",
              body: "四次元口袋裡的東西，有些已經在我們口袋裡了。",
              accent: "#E60012",
            },
            {
              href: "/legacy",
              title: "譯名與影響",
              body: "小叮噹、叮噹、機器貓——以及它們如何統一。",
              accent: "#00A480",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-line bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
            >
              <span
                className="block h-1.5 w-10 rounded-full"
                style={{ backgroundColor: card.accent }}
              />
              <h3 className="font-display mt-5 text-lg font-extrabold">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-ink-soft">
                {card.body}
              </p>
              <span className="mt-4 inline-block text-sm font-bold text-dora-blue-deep transition-transform group-hover:translate-x-1">
                閱讀 →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
