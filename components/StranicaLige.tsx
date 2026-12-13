// StranicaLige.tsx — sadržaj stranice lige (tablica, kola, utakmice,
// bočni stupac). Do 25.09.2026. je sve ovo stajalo u
// app/liga/[slug]/page.tsx i čitalo kolo i sezonu iz upita (?kolo=6), pa
// se stranica renderirala pri svakom otvaranju. Sada je kolo dio adrese.

import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { supabase, Utakmica } from "@/lib/supabase";
import { dohvatiStatistike } from "@/lib/statistike";
import { ligaPoSlugu, adresaLige, adresaNovosti, sezonaIzAdrese, koloIzAdrese } from "@/lib/lige";
import Navigacija from "@/components/Navigacija";
import Podnozje from "@/components/Podnozje";
import Postava from "@/components/Postava";
import SidebarLiga from "@/components/SidebarLiga";
import TablicaLige from "@/components/TablicaLige";
import KarticaClanka from "@/components/KarticaClanka";
import { dohvatiClanke, odlomci } from "@/lib/clanci";
import { SLIKA_DIJELJENJE } from "@/lib/metapodaci";
import Otkrivanje from "@/components/Otkrivanje";
import Brojka from "@/components/Brojka";
import { IkonaLopta, IkonaTeren } from "@/components/Ikone";
import { golovi } from "@/lib/kolo";
import { strijelciPoKlubu, zapisStrijelca } from "@/lib/utakmice";
import { formaPoKlubu } from "@/lib/tablica";
import { posjecenostKlubova } from "@/lib/posjecenost";
import { slugUtakmice } from "@/lib/slug";
import { uDatum } from "@/lib/klubovi";
import { slugoviIzStatistika } from "@/lib/igraci";
import ZaglavljeStranice from "@/components/ZaglavljeStranice";
import PoveznicaKluba from "@/components/PoveznicaKluba";

async function dohvatiSezone(nazivLige: string): Promise<string[]> {
  const { data, error } = await supabase
    .from("utakmice")
    .select("sezona")
    .eq("natjecanje", nazivLige);

  if (error || !data) return ["2025/26"];
  const jedinstvene = Array.from(new Set(data.map((d) => d.sezona ?? "2025/26")));
  return jedinstvene.sort().reverse();
}

/** Jeftin upit: samo brojevi kola i rezultat (bez postava) - za popis kola,
 * ukupan broj i odabir zadnjeg ODIGRANOG kola (raspored sadrži i buduće
 * utakmice bez rezultata, koje ne smiju postati zadano kolo). */
type RedKola = {
  kolo: number;
  rezultat: string | null;
  domacin: string;
  gost: string;
  gledatelja: string | null;
};

async function dohvatiKola(nazivLige: string, sezona: string): Promise<RedKola[]> {
  // Uz kolo i rezultat idu klubovi, radi forme za tablicu, te broj
  // gledatelja, radi ljestvice posjećenosti. Postave se i dalje NE
  // dohvaćaju, one su najteži dio retka.
  const { data, error } = await supabase
    .from("utakmice")
    .select("kolo, rezultat, domacin, gost, gledatelja")
    .eq("natjecanje", nazivLige)
    .eq("sezona", sezona);

  if (error || !data) return [];
  return (data as RedKola[]).filter((d) => d.kolo !== null);
}

/** Pune podatke (uključujući postave) dohvaćamo SAMO za prikazano kolo. */
async function dohvatiUtakmiceKola(
  nazivLige: string,
  sezona: string,
  kolo: number
): Promise<Utakmica[]> {
  const { data, error } = await supabase
    .from("utakmice")
    .select("*")
    .eq("natjecanje", nazivLige)
    .eq("sezona", sezona)
    .eq("kolo", kolo);

  if (error) {
    console.error("Greška kod dohvaćanja utakmica:", error);
    return [];
  }
  return data ?? [];
}

/**
 * Cijela stranica lige. Koriste je četiri rute u app/liga/[slug]/, koje
 * se razlikuju samo po tome je li sezona i kolo zadano u adresi (vidi
 * adresaLige u lib/lige.ts). Nijedna ne čita parametre iz upita, pa se
 * sve mogu pripremiti unaprijed i držati kao gotove stranice.
 *
 * sezona  "2026/27"; bez nje tekuća, dakle najnovija sezona te lige
 * kolo    bez njega zadnje ODIGRANO kolo te sezone
 */
export default async function StranicaLige({
  slug,
  sezona: sezonaIzUrl,
  kolo: koloIzUrl,
}: {
  slug: string;
  sezona?: string;
  kolo?: number;
}) {
  const liga = ligaPoSlugu(slug);
  if (!liga) notFound();

  const sveSezone = await dohvatiSezone(liga.naziv);
  const odabranaSezona = sezonaIzUrl ?? sveSezone[0] ?? "2025/26";

  const svaKolaSve = await dohvatiKola(liga.naziv, odabranaSezona);
  const svaKola = Array.from(new Set(svaKolaSve.map((d) => d.kolo))).sort((a, b) => a - b);
  const ukupnoUtakmica = svaKolaSve.length;

  // Zadano kolo je zadnje ODIGRANO (raspored uključuje i buduće utakmice
  // bez rezultata, koje ne smiju postati zadani prikaz). Ako sezona još
  // nije počela, pokaži prvo kolo (najavu).
  const forma = formaPoKlubu(svaKolaSve);
  const posjecenost = posjecenostKlubova(svaKolaSve);

  const odigranaKola = svaKolaSve.filter((d) => golovi(d.rezultat)).map((d) => d.kolo);
  const zadnjeOdigranoKolo = odigranaKola.length ? Math.max(...odigranaKola) : null;
  // Adresa sa sezonom ili kolom kojih nema ne smije postati prazna
  // stranica: svaka takva bi se spremila kao zasebna gotova stranica.
  if (sezonaIzUrl && !sveSezone.includes(sezonaIzUrl)) notFound();
  if (koloIzUrl && !svaKola.includes(koloIzUrl)) notFound();

  const odabranoKolo = koloIzUrl ?? zadnjeOdigranoKolo ?? svaKola[0];

  // Poveznice na tekuću sezonu idu bez sezone u adresi, na starije s njom.
  const tekucaSezona = sveSezone[0];

  // Tekuća sezona upisana u adresu (/sezona/2026-27/kolo/5) trajno se
  // preusmjerava na kratku (/kolo/5). Inače ista stranica ima dvije
  // adrese, obje se spremaju zasebno, a tražilicama izgleda kao dvostruki
  // sadržaj. Takve je poveznice do 28.09.2026. davala stranica utakmice.
  if (sezonaIzUrl && sezonaIzUrl === tekucaSezona) {
    permanentRedirect(adresaLige(slug, { kolo: koloIzUrl }));
  }
  const sezonaZaAdresu = odabranaSezona === tekucaSezona ? null : odabranaSezona;

  // Sve što stranica treba dohvaćamo USPOREDNO, a pune podatke samo za
  // prikazano kolo - ne za cijelu sezonu.
  const [utakmiceSirovo, clanciLige, statistike] = await Promise.all([
    odabranoKolo ? dohvatiUtakmiceKola(liga.naziv, odabranaSezona, odabranoKolo) : Promise.resolve([]),
    dohvatiClanke({ liga: liga.naziv, koliko: 4 }),
    // "nastupi" je najveći popis (oko 350 igrača po ligi i sezoni) i
    // 14.09.2026. je maknut radi štednje (vidi lib/statistike.ts). Vraćen
    // je 28.09.2026., na Pro planu, jer po njemu imena u postavama postaju
    // poveznice na stranice igrača.
    dohvatiStatistike(liga.naziv, odabranaSezona, ["tablica", "strijelci", "kartoni", "nastupi"]),
  ]);

  // Imena u postavama su poveznice samo za igrače koji imaju stranicu.
  const igraciSaStranicom = slugoviIzStatistika(statistike);

  // Derbi kola ide na vrh popisa
  const utakmiceKola = [...utakmiceSirovo].sort(
    (a, b) => (b.derbi ? 1 : 0) - (a.derbi ? 1 : 0)
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--chalk)" }}>
      <Navigacija />

      <main className="mx-auto max-w-6xl px-6 py-14">
        <ZaglavljeStranice slika={slug} naslov={liga.naziv} />

        {/* Naziv lige stoji u zaglavlju iznad, pa ovdje ostaje samo
            birač sezona (poravnat desno) i brojka ispod. */}
        <div className="mb-1 flex flex-wrap items-end justify-end gap-x-6 gap-y-3">
          {sveSezone.length > 0 && (
            <div className="flex gap-1">
              {sveSezone.map((s) => {
                const aktivno = s === odabranaSezona;
                return (
                  <Link prefetch={false}
                    key={s}
                    href={adresaLige(slug, { sezona: s === tekucaSezona ? null : s })}
                    className="font-mono px-2.5 py-1 text-xs font-medium"
                    style={
                      aktivno
                        ? { background: "var(--arena-blue)", color: "var(--chalk)" }
                        : { border: "1px solid var(--line)", background: "white", color: "var(--ink)" }
                    }
                  >
                    {s}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <p className="mb-8 font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
          <Brojka vrijednost={ukupnoUtakmica} /> utakmica ukupno · sezona{" "}
          {odabranaSezona}
        </p>

        {/* Dva stupca: sadržaj lige lijevo, sidebar (tablica/strijelci/kartoni)
            desno na velikim ekranima, ispod sadržaja na mobitelu. */}
        <TablicaLige
          tablica={statistike.tablica}
          forma={forma}
          prvak={liga.prvak}
          ispadanje={liga.ispadanje}
        />

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="min-w-0 flex-1">
            {svaKola.length === 0 ? (
              <p className="font-sans text-sm" style={{ color: "var(--ink-muted)" }}>
                Nema podataka za sezonu {odabranaSezona}. Čim počne nova sezona, scraper će ovdje
                automatski prikazati rasporede i rezultate.
              </p>
            ) : (
              <>
                <p className="oznaka-sekcije mb-3">Kola</p>
                <div className="mb-10 flex flex-wrap gap-1.5 pb-6" style={{ borderBottom: "1px solid var(--line)" }}>
                  {svaKola.map((k) => {
                    const aktivno = k === odabranoKolo;
                    return (
                      <Link prefetch={false}
                        key={k}
                        href={adresaLige(slug, { kolo: k, sezona: sezonaZaAdresu })}
                        className="font-mono px-3 py-1.5 text-sm font-medium"
                        style={
                          aktivno
                            ? { background: "var(--pitch)", color: "var(--chalk)" }
                            : { border: "1px solid var(--line)", background: "white", color: "var(--ink)" }
                        }
                      >
                        {k}.
                      </Link>
                    );
                  })}
                </div>

                {utakmiceKola.length === 0 ? (
                  <p className="font-sans text-sm" style={{ color: "var(--ink-muted)" }}>
                    Nema podataka za odabrano kolo.
                  </p>
                ) : (
                  <div className="space-y-3">
                    <Otkrivanje>
                      <div className="pb-1">
                        <p className="oznaka-sekcije">Rezultati</p>
                        <h2 className="font-display mt-1.5 text-2xl uppercase">
                          {odabranoKolo}. kolo
                        </h2>
                      </div>
                    </Otkrivanje>

                    {utakmiceKola.map((u, idx) => {
                      const imaDetalje =
                        (u.strijelci && u.strijelci.length > 0) ||
                        (u.postava_domacin && u.postava_domacin.length > 0) ||
                        (u.postava_gost && u.postava_gost.length > 0);
                      // HNS odgođenoj utakmici izbriše termin. Scraper
                      // tada zadrži zadnji poznati (prazan termin ne briše
                      // onaj u bazi), pa odgođenu prepoznaje i datum koji je
                      // prošao prije više od tri dana, a rezultata nema.
                      // Utakmica s novim terminom ima budući datum i ostaje
                      // kakva jest.
                      const datumUtakmice = uDatum(u.datum);
                      const bezTermina =
                        !u.rezultat &&
                        (datumUtakmice
                          ? Date.now() - datumUtakmice.getTime() > 4 * 86400000
                          : !u.stadion_datum);
                      // Od 14.11.2026. odgodu se može i OZNAČITI (stupac
                      // odgodjena). Tada utakmica s novim terminom piše
                      // ODG. i taj termin, umjesto "?:?".
                      const noviTermin =
                        !u.rezultat && !!u.odgodjena && !bezTermina && !!u.datum;
                      const odgodjena = bezTermina || noviTermin;

                      const { domacin, gost, nepoznato } = strijelciPoKlubu(u);

                      return (
                        <Otkrivanje key={u.id} kasnjenje={Math.min(idx, 6) * 45}>
                        <article
                          className="bg-white p-5"
                          style={{
                            border: u.derbi
                              ? "2px solid var(--card-yellow)"
                              : "1px solid var(--line)",
                          }}
                        >
                          {u.derbi && (
                            <p
                              className="mb-2 inline-block px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest"
                              style={{ background: "var(--card-yellow)", color: "var(--ink)" }}
                            >
                              Derbi kola
                            </p>
                          )}
                          <div className="flex items-center gap-3">
                            <IkonaTeren />
                            <p className="font-sans text-lg leading-snug">
                              <PoveznicaKluba naziv={u.domacin} className="font-medium" />
                              {" "}
                              <span className="semafor text-base">
                                {u.rezultat ?? (odgodjena ? "ODG." : "?:?")}
                              </span>
                              {" "}
                              <PoveznicaKluba naziv={u.gost} className="font-medium" />
                            </p>
                          </div>

                          <div className="mt-3 grid grid-cols-1 gap-y-1 font-sans text-sm sm:grid-cols-2" style={{ color: "var(--ink-muted)" }}>
                            {/* "Nepoznato" preskačemo isto kao kod gledatelja i
                                sudaca - inače bi ta riječ osvanula korisniku
                                umjesto termina. Stariji zapisi u bazi je još
                                mogu imati, pa provjera ostaje i nakon popravka
                                u scraperu. */}
                            {u.stadion_datum && u.stadion_datum !== "Nepoznato" ? (
                              <p>{u.stadion_datum}</p>
                            ) : (
                              (u.datum || u.stadion) && (
                                <p>
                                  {u.stadion}
                                  {u.stadion && (u.datum || u.vrijeme) ? ", " : ""}
                                  {u.datum}
                                  {u.vrijeme ? ` u ${u.vrijeme}` : ""}
                                </p>
                              )
                            )}
                            {u.gledatelja && u.gledatelja !== "Nepoznato" && (
                              <p>Gledatelja: {u.gledatelja}</p>
                            )}
                            {u.suci && u.suci !== "Nepoznato" && <p>Suci: {u.suci}</p>}
                          </div>

                          {odgodjena && (
                            <p className="mt-3 font-sans text-sm italic" style={{ color: "var(--ink-muted)" }}>
                              {noviTermin
                                ? `Utakmica je odgođena. Novi termin: ${u.datum}${u.vrijeme ? ` u ${u.vrijeme}.` : ""}`
                                : "Utakmica je odgođena, novi termin još nije poznat."}
                            </p>
                          )}

                          {/* Tekst promijenjen 13.11.2026., isto kao na
                              stranici utakmice: od ručnog upisa zapisnika
                              rezultat zna stići prije postava, pa se više
                              ne tvrdi da je utakmica predana bez borbe. */}
                          {!imaDetalje && u.rezultat && (
                            <p className="mt-3 font-sans text-sm italic" style={{ color: "var(--ink-muted)" }}>
                              Zapisnik ove utakmice nije objavljen.
                            </p>
                          )}

                          {u.strijelci && u.strijelci.length > 0 && (
                            <div className="mt-3 grid grid-cols-1 gap-1 font-sans text-sm sm:grid-cols-2">
                              {domacin && domacin.length > 0 && (
                                <p className="flex items-baseline gap-1.5">
                                  <IkonaLopta />
                                  {domacin.map(zapisStrijelca).join(", ")}
                                </p>
                              )}
                              {gost && gost.length > 0 && (
                                <p className="flex items-baseline gap-1.5">
                                  <IkonaLopta />
                                  {gost.map(zapisStrijelca).join(", ")}
                                </p>
                              )}
                              {nepoznato && nepoznato.length > 0 && (
                                <p className="flex items-baseline gap-1.5 sm:col-span-2" style={{ color: "var(--ink-muted)" }}>
                                  <IkonaLopta />
                                  {nepoznato.map(zapisStrijelca).join(", ")}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Vlastita adresa utakmice, da se zapisnik može
                              podijeliti poveznicom. */}
                          <p className="mt-3">
                            <Link prefetch={false}
                              href={`/utakmica/${slugUtakmice(u)}`}
                              className="font-sans text-sm font-medium hover:underline"
                              style={{ color: "var(--oxide)" }}
                            >
                              {imaDetalje ? "Zapisnik" : "Podaci o utakmici"} →
                            </Link>
                          </p>

                          {(u.postava_domacin?.length || u.postava_gost?.length) ? (
                            <details className="mt-3 group">
                              <summary
                                className="cursor-pointer font-sans text-sm font-medium hover:underline"
                                style={{ color: "var(--pitch)" }}
                              >
                                Postave i izmjene
                              </summary>
                              <div
                                className="mt-3 grid grid-cols-1 gap-6 pt-3 sm:grid-cols-2"
                                style={{ borderTop: "1px solid var(--line)" }}
                              >
                                {u.postava_domacin && u.postava_domacin.length > 0 && (
                                  <Postava nazivKluba={u.domacin} igraci={u.postava_domacin} strijelci={u.strijelci ?? []} autogolovi={u.autogolovi ?? []} igraciSaStranicom={igraciSaStranicom} />
                                )}
                                {u.postava_gost && u.postava_gost.length > 0 && (
                                  <Postava nazivKluba={u.gost} igraci={u.postava_gost} strijelci={u.strijelci ?? []} autogolovi={u.autogolovi ?? []} igraciSaStranicom={igraciSaStranicom} />
                                )}
                              </div>
                            </details>
                          ) : null}

                          {/* Prostor za AI-generirani ili rucno napisani clanak o utakmici - */}
                          {/* prikazuje se samo kad postoji tekst, inace ostaje skriveno */}
                          {u.tekst_clanka && (
                            <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--line)" }}>
                              {u.slika_url && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={u.slika_url}
                                  alt={`${u.domacin} - ${u.gost}`}
                                  className="mb-3 w-full object-cover"
                                  style={{ maxHeight: 320 }}
                                />
                              )}
                              <div className="space-y-3">
                                {odlomci(u.tekst_clanka).map((o, i) => (
                                  <p key={i} className="font-sans text-sm leading-relaxed">
                                    {o}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </article>
                        </Otkrivanje>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          <aside className="w-full shrink-0 lg:w-80">
            <div className="space-y-4 lg:sticky lg:top-6">
              <Otkrivanje>
                {/* Bez nastupa: bočni stupac ih ne prikazuje, a radi u
                    pregledniku, pa bi cijeli popis išao uz svaku stranicu. */}
                <SidebarLiga statistike={{ ...statistike, nastupi: [] }} posjecenost={posjecenost} />
              </Otkrivanje>
              {clanciLige.length > 0 && (
                <Otkrivanje kasnjenje={80}>
                <section style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
                  <div className="flex items-baseline justify-between gap-2 px-3 py-2" style={{ background: "var(--pitch)", color: "var(--chalk)" }}>
                    <h3 className="font-display text-sm uppercase tracking-wide">Novosti lige</h3>
                    <Link prefetch={false} href={adresaNovosti(liga.slug)} className="font-sans text-[11px] hover:underline">sve →</Link>
                  </div>
                  <div className="space-y-2 p-2">
                    {clanciLige.map((c) => (
                      <KarticaClanka key={c.id} clanak={c} kompaktno />
                    ))}
                  </div>
                </section>
                </Otkrivanje>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Podnozje />
    </div>
  );
}

/**
 * Naslov, opis i adresa (og:url) stranice lige. Bez ovoga je svaka
 * stranica lige nosila generički naslov "Lokal-Arena" i opis cijele
 * stranice, a Facebookov provjeravač traži i og:url.
 */
export function metapodaciLige(
  slug: string,
  { sezona, kolo }: { sezona?: string; kolo?: number } = {}
): Metadata {
  const liga = ligaPoSlugu(slug);
  if (!liga) return { title: "Natjecanje nije pronađeno" };

  const dodatak = [kolo ? `${kolo}. kolo` : null, sezona ? `sezona ${sezona}` : null]
    .filter(Boolean)
    .join(", ");
  const naslov = dodatak
    ? `${liga.naziv}, ${dodatak}: rezultati i tablica`
    : `${liga.naziv}: rezultati, tablica i strijelci`;
  const opis = `Rezultati, raspored, tablica i strijelci natjecanja ${liga.naziv}${
    dodatak ? ` (${dodatak})` : ""
  }. Podaci s HNS Semafora, osvježeni svakog vikenda.`;
  const adresa = adresaLige(slug, { kolo, sezona });

  return {
    title: naslov,
    description: opis,
    alternates: { canonical: adresa },
    openGraph: {
      title: naslov,
      description: opis,
      url: adresa,
      type: "website",
      locale: "hr_HR",
      images: [SLIKA_DIJELJENJE],
    },
  };
}

/**
 * Parametri iz putanje u oblik koji StranicaLige prima. Neispravna
 * sezona ili kolo (npr. /kolo/abc) vodi na "nije pronađeno".
 */
export function parametriLige(p: { slug: string; sezona?: string; kolo?: string }): {
  slug: string;
  sezona?: string;
  kolo?: number;
} {
  const sezona = p.sezona !== undefined ? sezonaIzAdrese(p.sezona) : undefined;
  const kolo = p.kolo !== undefined ? koloIzAdrese(p.kolo) : undefined;
  if (sezona === null || kolo === null) notFound();
  return { slug: p.slug, sezona: sezona ?? undefined, kolo: kolo ?? undefined };
}
