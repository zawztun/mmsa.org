export default async function DonatePage(props: PageProps<'/[locale]'>) {
  const { locale } = await props.params as unknown as { locale: string };
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Donate</h1>
      <p className="mt-3 text-zinc-700">Support MMSA’s programs and community initiatives.</p>
      <ul className="mt-6 list-disc pl-5 text-zinc-700">
        <li>Bank transfer: contact us for account details</li>
        <li>Online: links coming soon</li>
      </ul>
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: 'en' }];
}