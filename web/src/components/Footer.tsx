export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="text-sm">© {new Date().getFullYear()} MMSA</div>
          <div className="flex items-center gap-4 text-sm">
            <a href="/en/news" className="hover:underline">News</a>
            <a href="/en/gallery" className="hover:underline">Gallery</a>
            <a href="https://www.facebook.com/p/Myanmar-Multiethnic-Sociocultural-Association-100082984345087/" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}