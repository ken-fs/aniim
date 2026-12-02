import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Floral Windmill in Aniimo: What It Does & Work Bonus",
  description:
    "The Floral Windmill is an Epic Homeland furniture in Aniimo that produces raw materials. What it makes, the 20% work bonus and the E-mode unlock.",
  alternates: { canonical: "/guides/floral-windmill/" },
};

export default function FloralWindmillGuide() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10">
      <nav className="text-sm text-ink-soft">
        <Link href="/guides/" className="hover:text-brand">Guides</Link> <span className="mx-1">/</span> Floral Windmill
      </nav>
      <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Floral Windmill in Aniimo</h1>
      <p className="mt-3 text-lg text-ink-soft">
        The Floral Windmill is an Epic Homeland furniture you place in your Home. Your Aniimo work at it and it
        produces raw materials. Aniimo assigned to it also work 20% faster.
      </p>

      <h2 className="font-display mt-10 text-2xl font-bold">Quick facts</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-line"><th className="px-4 py-2.5 text-left">Rarity</th><td className="px-4 py-2.5">Epic</td></tr>
            <tr className="border-b border-line"><th className="px-4 py-2.5 text-left">Category</th><td className="px-4 py-2.5">Homeland, Furniture</td></tr>
            <tr className="border-b border-line"><th className="px-4 py-2.5 text-left">What it does</th><td className="px-4 py-2.5">Produces raw materials at Home</td></tr>
            <tr><th className="px-4 py-2.5 text-left">Work bonus</th><td className="px-4 py-2.5">+20% Aniimo work efficiency</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-ink-soft">Take-away: it&apos;s a working building, not just decoration.</p>

      <h2 className="font-display mt-10 text-2xl font-bold">What it makes</h2>
      <p className="mt-2 text-ink-soft">
        The in-game text calls the output <strong>raw materials</strong>. They have a shorter growth cycle than
        other sources. You can sell them at the matching shop or process them into other products.
        The game describes it as &quot;a brilliant combo of windmill, carousel, and mill.&quot;
      </p>
      <p className="mt-2 text-ink-soft">
        We haven&apos;t confirmed the exact item list or the production times, so we don&apos;t list them here.
      </p>

      <h2 className="font-display mt-10 text-2xl font-bold">The 20% work bonus</h2>
      <p className="mt-2 text-ink-soft">
        In-game text says Aniimo work efficiency goes up 20% when they&apos;re assigned to the Jukebox Dryer, the
        Blazing Stove or the Floral Windmill. If you have a spare worker, put them on one of these three.
      </p>

      <h2 className="font-display mt-10 text-2xl font-bold">E-mode</h2>
      <p className="mt-2 text-ink-soft">
        The upgrade text says to reach RV level 12 to switch to E-mode. The game doesn&apos;t explain E-mode in that
        line, so we can&apos;t say more than that yet.
      </p>

      <h2 className="font-display mt-10 text-2xl font-bold">Related</h2>
      <p className="mt-2 text-ink-soft">
        See the <Link href="/items/floral-windmill/" className="font-semibold text-brand underline">Floral Windmill item page</Link>,
        browse <Link href="/items/" className="font-semibold text-brand underline">all items</Link>, or start with the <Link href="/guides/beginner/" className="font-semibold text-brand underline">beginner guide</Link>.
      </p>
      <p className="mt-6 text-xs text-ink-soft">Source: the game&apos;s own English text, extracted from the client.</p>
    </article>
  );
}
