import { ButtonLink } from "@/components/ui";

/** Not-found pages receive no language, so this one speaks both. */
export default function NotFound() {
  return (
    <section className="shell py-16 lg:py-24">
      <h1 className="text-display">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-lg text-muted">Halaman ini tidak ada atau sudah dipindahkan.</p>
      <p lang="en" className="text-lg text-muted italic">This page does not exist or has moved.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="navy">Kembali ke Beranda</ButtonLink>
        <ButtonLink href="/en" variant="outline">Go to Home</ButtonLink>
      </div>
    </section>
  );
}
