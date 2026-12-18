"""Popis igrača jednog kluba po sezonama, IZ NAŠE BAZE. Pokreće ga posao
"Igrači kluba".

ČEMU SLUŽI

Za zimsku seriju klubova (vidi planovi/zimska-serija-klubova.txt) treba
znati tko je u klubu došao, a tko otišao. Semafor se ne dira (pravilo 7
u CLAUDE.md), pa se to izvodi iz postava koje su već u bazi: igrač koji
je bio u postavi prošle sezone, a ove nije, OTIŠAO je ili ne igra, a
onaj koji je ove sezone u postavi, a prošle nije bio, NOVI je.

Zato se u tekstu ne smije pisati "otišao u klub X": baza zna samo da ga
u postavi više nema. Kamo je otišao, zna samo Andrej ili objava kluba.

Uz svakog igrača se ispisuju nastupi (bio na terenu), pozivi (bio u
postavi, i na klupi), golovi, žuti i crveni, za svaku sezonu posebno.

ŠTO SE ZADAJE

    KLUB    dio imena kluba, kako stoji u bazi (npr. "Vinodol")
    SEZONE  sezone odvojene zarezom, zadano "2025/26,2026/27"
"""

import os
import sys
from collections import defaultdict

import requests


def dohvati_utakmice(klub: str, sezona: str) -> list[dict]:
    adresa = os.environ.get("SUPABASE_URL", "").rstrip("/")
    kljuc = os.environ.get("SUPABASE_SERVICE_KEY", "")
    if not adresa or not kljuc:
        print("Nedostaje SUPABASE_URL ili SUPABASE_SERVICE_KEY.")
        sys.exit(1)

    parametri = {
        "select": "natjecanje,sezona,kolo,domacin,gost,rezultat,"
                  "postava_domacin,postava_gost",
        "sezona": f"eq.{sezona}",
        "order": "kolo.asc",
    }
    if klub:
        # Vrijednost ide pod navodnike: zagrada u imenu ("NK Rudar (L)")
        # inace razbije PostgREST-ov izraz i upit tiho vrati nula utakmica.
        uzorak = f'"*{klub}*"'
        parametri["or"] = f"(domacin.ilike.{uzorak},gost.ilike.{uzorak})"

    odgovor = requests.get(
        f"{adresa}/rest/v1/utakmice",
        headers={"apikey": kljuc, "Authorization": f"Bearer {kljuc}"},
        params=parametri,
        timeout=60,
    )
    if odgovor.status_code != 200:
        print(f"Baza je odbila upit: {odgovor.status_code}")
        print(odgovor.text[:800])
        sys.exit(1)
    return odgovor.json()


def igrao(igrac: dict) -> bool:
    """Isto pravilo kao jeIgrao u lib/igraci.ts."""
    if not igrac.get("pricuvni"):
        return True
    return any(d.get("tip") == "izmjena_ulazak"
               for d in igrac.get("dogadjaji") or [])


def zbroj_sezone(utakmice: list[dict], klub: str) -> tuple[dict, set]:
    igraci = defaultdict(lambda: {"pozivi": 0, "nastupi": 0, "golovi": 0,
                                  "zuti": 0, "crveni": 0, "kola": []})
    imena_kluba = set()
    for u in utakmice:
        for strana in ("domacin", "gost"):
            ime_kluba = u.get(strana) or ""
            if klub.lower() not in ime_kluba.lower():
                continue
            imena_kluba.add(f"{ime_kluba} ({u.get('natjecanje')})")
            for i in u.get(f"postava_{strana}") or []:
                z = igraci[(i.get("igrac") or i.get("ime") or "").strip()]
                z["pozivi"] += 1
                if igrao(i):
                    z["nastupi"] += 1
                    z["kola"].append(u.get("kolo"))
                for d in i.get("dogadjaji") or []:
                    tip = d.get("tip")
                    if tip == "gol":
                        z["golovi"] += 1
                    elif tip == "karton_zuti":
                        z["zuti"] += 1
                    elif tip in ("karton_crveni", "karton_zutocrveni"):
                        z["crveni"] += 1
    return igraci, imena_kluba


def redak(ime: str, z: dict | None) -> str:
    if not z:
        return f"  {ime:<36} -"
    return (f"  {ime:<36} nastupi {z['nastupi']:>2}  pozivi {z['pozivi']:>2}"
            f"  golovi {z['golovi']:>2}  zuti {z['zuti']}  crveni {z['crveni']}")


def main() -> None:
    klub = os.environ.get("KLUB", "").strip()
    sezone = [s.strip() for s in
              os.environ.get("SEZONE", "2025/26,2026/27").split(",") if s.strip()]
    if not klub:
        print("Zadaj dio imena kluba.")
        sys.exit(1)

    po_sezoni = {}
    for s in sezone:
        utakmice = dohvati_utakmice(klub, s)
        igraci, imena = zbroj_sezone(utakmice, klub)
        s_postavom = sum(1 for u in utakmice
                         if u.get("postava_domacin") or u.get("postava_gost"))
        print(f"\n=== {s}: {len(utakmice)} utakmica, {s_postavom} s postavama")
        for i in sorted(imena):
            print(f"  klub: {i}")
        po_sezoni[s] = igraci
        for ime, z in sorted(igraci.items(),
                             key=lambda p: (-p[1]["nastupi"], p[0])):
            print(redak(ime, z))

    # Kola u kojima je tko igrao, za zadnju sezonu. Kad se broj nastupa ne
    # slaze sa Semaforom, odavde se vidi koje kolo nekome fali.
    zadnja = po_sezoni.get(sezone[-1]) or {}
    print(f"\n=== KOLA PO IGRACU ({sezone[-1]})")
    for ime, z in sorted(zadnja.items(), key=lambda p: p[0]):
        if z["kola"]:
            print(f"  {ime:<36} {' '.join(str(k) for k in sorted(z['kola']))}")

    if len(sezone) >= 2:
        stara, nova = po_sezoni[sezone[-2]], po_sezoni[sezone[-1]]
        print(f"\n=== NOVI U {sezone[-1]} (nema ih u postavama {sezone[-2]})")
        for ime in sorted(set(nova) - set(stara),
                          key=lambda i: -nova[i]["nastupi"]):
            print(redak(ime, nova[ime]))
        print(f"\n=== NEMA IH U {sezone[-1]} (bili u postavama {sezone[-2]})")
        for ime in sorted(set(stara) - set(nova),
                          key=lambda i: -stara[i]["nastupi"]):
            print(redak(ime, stara[ime]))
        print("\n=== OSTALI (u postavama obiju sezona)")
        for ime in sorted(set(stara) & set(nova),
                          key=lambda i: -nova[i]["nastupi"]):
            print(redak(ime, nova[ime]))

        print(f"\n=== TRAG: GDJE SU U {sezone[-1]} OVI KOJIH VISE NEMA")
        gdje_su(set(stara) - set(nova), sezone[-1], klub)
        print(f"\n=== TRAG: GDJE SU NOVI BILI U {sezone[-2]}")
        gdje_su(set(nova) - set(stara), sezone[-2], klub)


def gdje_su(imena: set, sezona: str, klub: str) -> None:
    """Za svako ime ispiše u postavi kojeg DRUGOG kluba stoji te sezone.

    Isto ime nije dokaz da je isti igrač. Ovo je trag za Andreja, a u
    tekst ide tek kad on potvrdi.
    """
    nadjeno = defaultdict(lambda: defaultdict(int))
    for u in dohvati_utakmice("", sezona):
        for strana in ("domacin", "gost"):
            ime_kluba = u.get(strana) or ""
            if klub.lower() in ime_kluba.lower():
                continue
            for i in u.get(f"postava_{strana}") or []:
                ime = (i.get("igrac") or i.get("ime") or "").strip()
                if ime in imena:
                    nadjeno[ime][f"{ime_kluba} ({u.get('natjecanje')})"] += 1
    for ime in sorted(imena):
        if nadjeno[ime]:
            gdje = ", ".join(f"{k} {n}x" for k, n in nadjeno[ime].items())
            print(f"  {ime:<36} {gdje}")
        else:
            print(f"  {ime:<36} nema ga ni u jednoj nasoj postavi")


if __name__ == "__main__":
    main()
