#!/usr/bin/env python3
"""Provjera da nijedna poveznica ne skida stranicu unaprijed.

ZASTO POSTOJI
Next.js svaku <Link> poveznicu koja se pojavi na ekranu skine u pozadini,
da bi klik bio trenutacan. Kod nas su sve rute gotove unaprijed, pa skine
CIJELU stranicu. Na stranici utakmice to je tridesetak stranica igraca po
jednom otvaranju, bez ijednog klika.

Zbog toga je 12.12.2026. prijedjen Vercelov paket CDN zahtjeva i doslo je
do doplate od 20 dolara mjesecno. Lijek je bio `prefetch={false}` na svih
35 poveznica u `app/` i `components/`, 13.12.2026., i potrosnja je pala s
oko 40 tisuca zahtjeva dnevno na osam do deset tisuca.

Ova provjera postoji da se to ne vrati tiho. Dovoljna je jedna nova
poveznica bez te oznake, negdje u navigaciji ili na kartici, i potrosnja
ponovno raste, a nitko to ne primijeti dok ne stigne racun.

Pokrece je posao "Provjere koda" na svaki push i pull request.
Rucno: python alati/provjera_prefetch.py
"""

import pathlib
import sys

MAPE = ("app", "components")
NASTAVCI = (".tsx", ".jsx", ".ts", ".js")
OZNAKA = "prefetch={false}"


def kraj_oznake(tekst, pocetak):
    """Vrati mjesto znaka > kojim zavrsava otvorena oznaka <Link ...>.

    Vitice se broje, jer unutar njih smije stajati > (npr. strelica u
    funkciji), a navodnici se preskacu iz istog razloga.
    """
    dubina = 0
    navodnik = None
    i = pocetak
    while i < len(tekst):
        znak = tekst[i]
        if navodnik:
            if znak == navodnik and tekst[i - 1] != "\\":
                navodnik = None
        elif znak in "\"'`":
            navodnik = znak
        elif znak == "{":
            dubina += 1
        elif znak == "}":
            dubina -= 1
        elif znak == ">" and dubina == 0:
            return i
        i += 1
    return -1


def poveznice(tekst):
    """Izdvoji svaku otvorenu oznaku <Link ...> iz datoteke."""
    nadjene = []
    mjesto = tekst.find("<Link")
    while mjesto != -1:
        iza = tekst[mjesto + len("<Link"):mjesto + len("<Link") + 1]
        if iza in (" ", "\n", "\t", ">"):
            kraj = kraj_oznake(tekst, mjesto)
            if kraj == -1:
                kraj = len(tekst) - 1
            redak = tekst.count("\n", 0, mjesto) + 1
            nadjene.append((redak, tekst[mjesto:kraj + 1]))
        mjesto = tekst.find("<Link", mjesto + 1)
    return nadjene


def provjeri(mape):
    ukupno = 0
    greske = []
    for ime in mape:
        mapa = pathlib.Path(ime)
        if not mapa.is_dir():
            continue
        for put in sorted(mapa.rglob("*")):
            if put.suffix not in NASTAVCI or not put.is_file():
                continue
            tekst = put.read_text(encoding="utf-8")
            for redak, oznaka in poveznice(tekst):
                ukupno += 1
                if OZNAKA not in oznaka:
                    greske.append(f"{put}:{redak}")
    return ukupno, greske


def main():
    mape = sys.argv[1:] or list(MAPE)
    ukupno, greske = provjeri(mape)

    if greske:
        print(f"Poveznica bez {OZNAKA}: {len(greske)}")
        for mjesto in greske:
            print(f"  {mjesto}")
        print()
        print("Svaka takva poveznica skida cijelu stranicu u pozadini, bez")
        print("klika, pa potrosnja CDN zahtjeva raste. Dopisi joj")
        print(f"{OZNAKA}. Objasnjenje stoji u components/PoveznicaIgraca.tsx")
        print("i u CLAUDE.md, u odjeljku o cetvrtom ogranicenju.")
        return 1

    print(f"Provjereno poveznica: {ukupno}. Sve imaju {OZNAKA}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
