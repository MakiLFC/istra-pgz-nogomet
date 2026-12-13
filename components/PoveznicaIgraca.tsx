// PoveznicaIgraca.tsx — ime igrača kao poveznica na njegov profil.
//
// Stranice imaju samo igrači koji se pojavljuju u rang-listama strijelaca
// ili kartona, pa se ova poveznica stavlja samo ondje gdje se čita iz tih
// lista. Vidi lib/igraci.ts.

// NE SKIDA SE UNAPRIJED (prefetch={false}). Next inace svaku poveznicu
// koja se pojavi na ekranu skine u pozadini, a kod nas su sve stranice
// gotove unaprijed, pa se skine cijela. Na stranici utakmice to znaci
// tridesetak stranica igraca po jednom otvaranju, bez ijednog klika.
// Zbog toga su CDN zahtjevi 12.12.2026. presli Vercelov paket od
// milijun mjesecno. Vidi CLAUDE.md, "Unaprijedno skidanje stranica".

import Link from "next/link";
import { slugKluba } from "@/lib/slug";

export default function PoveznicaIgraca({
  ime,
  className = "",
}: {
  ime: string;
  className?: string;
}) {
  const slug = slugKluba(ime);
  if (!slug) return <>{ime}</>;

  return (
    <Link prefetch={false} href={`/igrac/${slug}`} className={`hover:underline ${className}`}>
      {ime}
    </Link>
  );
}
