import Link from "next/link";
import Image from "next/image";
import { getLatest } from "@/data/posts";
import { demoEvents } from "@/data/events";

const dict = {
  en: {
    title: "Myanmar Multiethnic Sociocultural Association",
    mission:
      "Promote unity and cultural understanding among Myanmar’s multiethnic communities.",
    news: "News & Announcements",
    latest: "Latest Posts",
    readMore: "Read more",
  },
} as const;

export default async function Home(props: PageProps<"/[locale]">) {
  const { locale } = await props.params as unknown as { locale: keyof typeof dict };
  const t = dict.en;
  const latest = getLatest("en", 2);
  return (
    <main className="min-h-screen w-full bg-white dark:bg-black">
      <div className="relative isolate">
        <div className="relative h-[360px] w-full overflow-hidden">
          <Image src="/demo/hero.svg" alt="MMSA hero" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 mx-auto flex h-full max-w-5xl items-center px-6">
            <div className="max-w-xl">
              <h1 className="text-3xl font-bold text-white">{t.title}</h1>
              <p className="mt-3 text-white/90">{t.mission}</p>
              <div className="mt-6 flex gap-3">
                <Link href={`/${locale}/donate`} className="rounded-md bg-primary px-4 py-2 text-white">Donate Now</Link>
                <Link href={`/${locale}/news`} className="rounded-md border border-white/70 px-4 py-2 text-white">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-12">
        <section aria-label="call-to-actions" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { title: "Join a Program", desc: "Participate in cultural exchange and education.", href: `/${locale}/programs` },
            { title: "Make a Donation", desc: "Support our community initiatives.", href: `/${locale}/donate` },
            { title: "Become a Volunteer", desc: "Help organize events and outreach.", href: `/${locale}/contact` },
          ].map((c) => (
            <div key={c.title} className="rounded-lg border p-5">
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-zinc-600">{c.desc}</p>
              <Link href={c.href} className="mt-2 inline-block text-sm underline">Learn more</Link>
            </div>
          ))}
        </section>
        <section aria-label="stats" className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Members", value: "500+" },
            { label: "Programs", value: "12" },
            { label: "Events / year", value: "20+" },
            { label: "Communities", value: "15" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border p-4 text-center">
              <div className="text-xl font-bold text-primary">{s.value}</div>
              <div className="text-xs text-zinc-600">{s.label}</div>
            </div>
          ))}
        </section>
        <section>
          <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{t.latest}</h2>
          <Link href={`/${locale}/news`} className="text-sm underline">
            {t.news}
          </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {latest.map((p) => (
              <li key={p.slug} className="rounded-md border p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium">{p.title}</h3>
                  <span className="text-xs text-zinc-500">{p.date}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                <Link
                  href={`/${locale}/news/${encodeURIComponent(p.slug)}`}
                  className="mt-2 inline-block text-sm underline"
                >
                  {t.readMore}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Events & Programs</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {demoEvents.map((ev) => (
              <div key={ev.title} className="rounded-md border p-4">
                <div className="text-xs text-zinc-500">{ev.date}</div>
                <h3 className="mt-1 text-base font-medium">{ev.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{ev.subtitle}</p>
                <a className="mt-2 inline-block text-sm underline" href="#">Learn more</a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: "en" }];
}
