import Link from "next/link";
import { getPosts } from "@/data/posts";

export default async function NewsPage(props: PageProps<'/[locale]'>) {
  const { locale } = await props.params as unknown as { locale: string };
  const loc: "en" | "my" = locale === "my" ? "my" : "en";
  const posts = getPosts(loc);
  const t = { heading: "News & Announcements" };
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">{t.heading}</h1>
      <ul className="mt-6 space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-md border p-4">
            <h2 className="text-lg font-medium">{p.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</p>
            <Link className="mt-2 inline-block text-sm underline" href={`/${loc}/news/${encodeURIComponent(p.slug)}`}>
              Read more
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: "en" }];
}