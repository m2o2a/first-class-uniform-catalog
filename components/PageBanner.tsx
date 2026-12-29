"use client";

export default function PageBanner({
  eyebrow,
  title,
  sub
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <section className="relative py-14 sm:py-20 bg-ink fabric-texture overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass-navy rounded-3xl p-6 sm:p-9 max-w-3xl fc-hero-enter">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-[11px] tracking-widest2 font-bold text-goldLight mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden />
            {eyebrow.toUpperCase()}
          </span>
          <h1 className="font-display font-bold text-white text-3xl sm:text-5xl leading-tight">
            {title}
          </h1>
          <hr className="stitch-gold w-20 my-5" />
          {sub && <p className="text-mist max-w-xl leading-7">{sub}</p>}
        </div>
      </div>
    </section>
  );
}
