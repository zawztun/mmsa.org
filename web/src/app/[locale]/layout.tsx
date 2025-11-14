import Link from "next/link";
import Footer from "@/components/Footer";
import "../globals.css";

export default async function LocaleLayout(props: LayoutProps<'/[locale]'>) {
  const { children } = props;
  const { locale } = await props.params;
  return (
    <>
      <header className="border-b bg-white/80 backdrop-blur dark:bg-black/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Link href={`/${locale}`} className="text-sm font-semibold">MMSA</Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href={`/${locale}`} className="hover:underline">Home</Link>
            <Link href={`/${locale}/news`} className="hover:underline">News</Link>
            <Link href={`/${locale}/gallery`} className="hover:underline">Gallery</Link>
          </nav>
        </div>
      </header>
      {children}
      <Footer />
    </>
  );
}
