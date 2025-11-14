export default async function ProgramsPage(props: PageProps<'/[locale]'>) {
  const { locale } = await props.params as unknown as { locale: string };
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Programs</h1>
      <p className="mt-3 text-zinc-700">Overview of MMSA’s education, cultural exchange, and community support initiatives.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {["Youth Education","Cultural Exchange","Community Support"].map((name) => (
          <div key={name} className="rounded-md border p-4">
            <h2 className="text-base font-medium">{name}</h2>
            <p className="mt-1 text-sm text-zinc-600">Brief description about {name.toLowerCase()}.</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: 'en' }];
}