export function PageHero({
  kicker,
  title,
  lead,
}: {
  kicker: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="sky-grain border-b border-line bg-dora-blue-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="tracking-label text-xs font-bold uppercase text-dora-yellow">
          {kicker}
        </p>
        <h1 className="font-display mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
          {lead}
        </p>
      </div>
    </section>
  );
}
