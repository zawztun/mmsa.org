import { notFound } from "next/navigation";
import { getPost } from "@/data/posts";

export default async function PostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const loc: "en" | "my" = locale === "my" ? "my" : "en";
  const post = getPost(loc, slug);
  if (!post) return notFound();
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">{post.title}</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{post.date}</p>
      <article className="mt-6">
        <p>{post.content}</p>
      </article>
    </main>
  );
}

export function generateStaticParams() {
  const slugsEn = [
    { locale: "en" as const, slug: "cultural-festival-preview" },
    { locale: "en" as const, slug: "community-outreach-update" },
  ];
  return slugsEn;
}