export default async function ContactPage(props: PageProps<'/[locale]'>) {
  const { locale } = await props.params as unknown as { locale: string };
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <p className="mt-3 text-zinc-700">Get in touch with MMSA for inquiries and participation.</p>
      <div className="mt-6 rounded-md border p-4">
        <form className="space-y-3">
          <input className="w-full rounded-md border px-3 py-2" placeholder="Your name" />
          <input className="w-full rounded-md border px-3 py-2" placeholder="Your email" />
          <textarea className="w-full rounded-md border px-3 py-2" rows={4} placeholder="Message" />
          <button className="rounded-md bg-primary px-4 py-2 text-white" type="button">Send (demo)</button>
        </form>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: 'en' }];
}