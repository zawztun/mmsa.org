import Image from "next/image";

const images = [
  { src: "/demo/img1.svg", alt: "Community gathering" },
  { src: "/demo/img2.svg", alt: "Cultural performance" },
  { src: "/demo/img3.svg", alt: "Workshop" },
  { src: "/demo/img4.svg", alt: "Festival booth" },
  { src: "/demo/img5.svg", alt: "Cuisine" },
  { src: "/demo/img6.svg", alt: "Dance" },
];

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Media Gallery</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((img) => (
          <div key={img.src} className="relative h-32 w-full overflow-hidden rounded-md border">
            <Image src={img.src} alt={img.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
    </main>
  );
}