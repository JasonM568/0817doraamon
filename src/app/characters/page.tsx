import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getCharacters } from "@/lib/content";

export const metadata: Metadata = {
  title: "角色",
  description:
    "哆啦A夢、野比大雄、源靜香、剛田武、骨川小夫——以及他們在台灣曾經用過的舊譯名。",
};

export default async function CharactersPage() {
  const characters = await getCharacters();

  return (
    <>
      <PageHero
        kicker="登場人物"
        title="角色"
        lead="一隻次級品機器人、一個什麼都做不好的小學生，加上三個各有毛病的同學。這個陣容五十多年沒有換過，因為它已經夠用了。"
      />

      <div className="mx-auto max-w-5xl space-y-5 px-5 py-16 sm:px-8 sm:py-20">
        {characters.map((c) => (
          <article
            key={c.id}
            className="overflow-hidden rounded-2xl border border-line bg-white/70"
          >
            <div className="grid gap-6 p-6 sm:grid-cols-[13rem_1fr] sm:gap-8 sm:p-8">
              <div>
                <span
                  className="block h-1.5 w-12 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                <h2 className="font-display mt-4 text-2xl font-extrabold">
                  {c.name}
                </h2>
                <p className="mt-1 text-sm text-ink-soft">{c.jp}</p>
                {c.legacyName ? (
                  <p className="mt-3 inline-block rounded-full bg-paper-dim px-3 py-1 text-xs font-bold text-ink-soft">
                    舊譯：{c.legacyName}
                  </p>
                ) : null}
                <p
                  className="mt-4 text-sm font-bold"
                  style={{ color: c.textColor }}
                >
                  {c.role}
                </p>
              </div>

              <div>
                <p className="leading-8 text-ink-soft">{c.summary}</p>
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
                  {c.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-xs font-bold text-ink-soft">
                        {f.label}
                      </dt>
                      <dd className="font-display mt-0.5 text-sm font-extrabold">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
