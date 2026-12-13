// PoveznicaKluba.tsx — ime kluba kao poveznica na njegovu stranicu.
//
// Adresa se izvodi iz imena, jer klubovi u bazi nemaju svoj identifikator.
// Koristi se kljucKluba, a ne slugKluba: u tablici poretka klub s
// kaznenim bodovima piše se kao "NK Crikvenica (-3)", pa adresa mora
// nastati od imena bez tog dodatka, dok se ispisuje puni zapis.

// NE SKIDA SE UNAPRIJED (prefetch={false}). Next inace svaku poveznicu
// koja se pojavi na ekranu skine u pozadini, a kod nas su sve stranice
// gotove unaprijed, pa se skine cijela. Na stranici utakmice to znaci
// tridesetak stranica igraca po jednom otvaranju, bez ijednog klika.
// Zbog toga su CDN zahtjevi 12.12.2026. presli Vercelov paket od
// milijun mjesecno. Vidi CLAUDE.md, "Unaprijedno skidanje stranica".

import Link from "next/link";
import { kljucKluba } from "@/lib/slug";

export default function PoveznicaKluba({
  naziv,
  className = "",
  style,
}: {
  naziv: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const slug = kljucKluba(naziv);
  if (!slug) return <>{naziv}</>;

  return (
    <Link prefetch={false} href={`/klub/${slug}`} className={`hover:underline ${className}`} style={style}>
      {naziv}
    </Link>
  );
}
