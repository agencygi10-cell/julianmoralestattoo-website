import { FULL_ADDRESS } from "@/lib/site";

const query = encodeURIComponent(FULL_ADDRESS);
function StudioMap() {
  return (
    <div className="studio-map overflow-hidden border border-white/15 bg-black/20">
      <iframe title="Julian Morales studio — 1621 Alum Rock Ave, San Jose" src={`https://maps.google.com/maps?q=${query}&z=16&output=embed&hl=en`} width="100%" height="300" className="block w-full grayscale brightness-[.8] contrast-[.95]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 px-4 py-4 text-[10px] uppercase tracking-[.18em] text-brand-gold-light">
        <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">Open in Google Maps ↗</a>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">Get directions ↗</a>
      </div>
    </div>
  );
}

export default function StudioLocation({ compact = false }: { compact?: boolean }) {
  if (compact) return <section id="studio-location" aria-label="Studio map" className="scroll-mt-28 pt-4"><StudioMap /></section>;
  return (
    <section id="studio-location" aria-labelledby="studio-heading" className="border-y border-white/10 px-5 py-12 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow mb-4">San Jose, California</p>
          <h2 id="studio-heading" className="font-display text-4xl font-light sm:text-5xl">Visit the studio.</h2>
          <address className="mt-6 text-lg not-italic leading-relaxed">1621 Alum Rock Ave<br />San Jose, CA 95116</address>
          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>By appointment only. Plan your visit after your booking is confirmed.</p>
        </div>
        <StudioMap />
      </div>
    </section>
  );
}
