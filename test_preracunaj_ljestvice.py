"""Testovi za alati/preracunaj_ljestvice.py, bez interneta i bez baze.

Od 12.11.2026. se tablica poretka RAČUNA iz rezultata, a ne skida gotova
s HNS-a. Dok se skidala, njezinu je točnost jamčio HNS. Sada je jamči
ovaj izračun, pa mora biti pokriven testovima: bodovi, gol razlika,
poredak, kazneni bodovi i klub koji još nije odigrao nijednu utakmicu.
"""

import sys
import types
from pathlib import Path

# scraper_supabase uvozi supabase na vrhu, a taj paket ovdje ne treba,
# jer se ne dira baza. Lažni modul je dovoljan da uvoz prođe.
sys.modules.setdefault("supabase", types.SimpleNamespace(
    create_client=lambda *a, **k: None, Client=object))

sys.path.insert(0, str(Path(__file__).parent / "alati"))
sys.path.insert(0, str(Path(__file__).parent))

import preracunaj_ljestvice as p  # noqa: E402


def utakmica(domacin, gost, rezultat=None):
    return {"domacin": domacin, "gost": gost, "rezultat": rezultat,
            "postava_domacin": [], "postava_gost": []}


def test_rezultat_u_brojke():
    assert p.rezultat_u_brojke("2:1") == (2, 1)
    assert p.rezultat_u_brojke("2 : 1") == (2, 1)
    assert p.rezultat_u_brojke("- : -") is None
    assert p.rezultat_u_brojke("") is None
    assert p.rezultat_u_brojke(None) is None
    print("OK: rezultat se čita samo kad su obje brojke")


def test_bodovi_i_poredak():
    tablica = p.izracunaj_tablicu([
        utakmica("A", "B", "2:1"),
        utakmica("B", "C", "0:0"),
        utakmica("C", "A", "1:3"),
    ], {})

    po_klubu = {r["klub"]: r for r in tablica}
    assert po_klubu["A"]["bodovi"] == "6", po_klubu["A"]
    assert po_klubu["B"]["bodovi"] == "1"
    assert po_klubu["C"]["bodovi"] == "1"
    assert po_klubu["A"]["gol_razlika"] == "3"
    assert po_klubu["A"]["pozicija"] == "1"
    # B i C su na bodu, ali B ima bolju gol razliku (1:2 prema 1:3).
    assert po_klubu["B"]["pozicija"] == "2", tablica
    print("OK: bodovi, gol razlika i poredak")


def test_neodigrana_ne_ulazi():
    tablica = p.izracunaj_tablicu([
        utakmica("A", "B", "1:0"),
        utakmica("A", "B", None),
        utakmica("A", "B", "- : -"),
    ], {})
    po_klubu = {r["klub"]: r for r in tablica}
    assert po_klubu["A"]["odigrano"] == "1", po_klubu["A"]
    print("OK: utakmica bez rezultata se ne broji")


def test_klub_bez_utakmice_je_u_tablici():
    """Klub koji još nije igrao mora stajati u tablici, s nulama."""
    tablica = p.izracunaj_tablicu([utakmica("A", "B", None)], {})
    assert {r["klub"] for r in tablica} == {"A", "B"}
    assert all(r["odigrano"] == "0" for r in tablica)
    print("OK: klub bez odigrane utakmice je u tablici")


def test_kazneni_bodovi():
    bez = p.izracunaj_tablicu([utakmica("A", "B", "1:0")], {})
    s_kaznom = p.izracunaj_tablicu([utakmica("A", "B", "1:0")], {"A": -3})

    assert {r["klub"]: r["bodovi"] for r in bez}["A"] == "3"
    assert {r["klub"]: r["bodovi"] for r in s_kaznom}["A (-3)"] == "0"

    # Uz kaznu su oba kluba na nuli, pa odlučuje gol razlika, a ona je i
    # dalje na strani pobjednika. Dakle A ostaje prvi.
    assert s_kaznom[0]["klub"] == "A (-3)", s_kaznom

    # Da kazna doista pomiče poredak, provjerava se na jačoj kazni.
    # A ima tri boda za pobjedu, pa ga tek kazna veca od toga spusta
    # ispod B, koji je na nuli.
    jaca = p.izracunaj_tablicu([utakmica("A", "B", "1:0")], {"A": -4})
    assert {r["klub"]: r["bodovi"] for r in jaca}["A (-4)"] == "-1", jaca
    assert jaca[0]["klub"] == "B", jaca
    # Klub s kaznom nosi je u imenu, kao u službenoj tablici, a ostali ne.
    imena = {r["klub"] for r in s_kaznom}
    assert imena == {"A (-3)", "B"}, imena
    print("OK: kazneni bodovi se oduzimaju i mijenjaju poredak")


def test_prazno_ime_kluba_se_preskace():
    tablica = p.izracunaj_tablicu([
        utakmica("", "B", "1:0"),
        utakmica("A", "B", "1:0"),
    ], {})
    assert {r["klub"] for r in tablica} == {"A", "B"}
    print("OK: redak bez imena kluba ne ulazi u tablicu")


def test_sve_vrijednosti_su_tekst():
    """Stranica očekuje tekst u svim poljima (tip RedTablice)."""
    tablica = p.izracunaj_tablicu([utakmica("A", "B", "1:0")], {})
    for redak in tablica:
        for kljuc, vrijednost in redak.items():
            assert isinstance(vrijednost, str), (kljuc, vrijednost)
    print("OK: sve vrijednosti su tekst, kao i kod scrapera")


def test_prekinuta_ne_ulazi_u_tablicu():
    """Prekinuta utakmica ima rezultat, ali se bodovi ne upisuju.

    Prvi slucaj: Medulin 1921 - Mladost Fazana u 4. NL 2026/27,
    prekinuta nakon 25 minuta. HNS ju u tablici nije brojao, a nas je
    izracun oboma davao utakmicu i bod vise.
    """
    utakmice = [utakmica("A", "B", "1:1"), utakmica("A", "C", "2:0")]
    prekinute = [{"domacin": "A", "gost": "B"}]

    ostaju, izbaceni = p.bez_prekinutih(utakmice, prekinute)
    # Utakmica ostaje u popisu, ali bez rezultata, da klubovi ne ispadnu
    # iz tablice kad im je to jedina utakmica.
    assert len(ostaju) == 2, ostaju
    assert len(izbaceni) == 1, izbaceni

    tablica = {r["klub"]: r for r in p.izracunaj_tablicu(ostaju, {})}
    assert tablica["A"]["odigrano"] == "1"
    assert tablica["B"]["odigrano"] == "0"
    assert tablica["B"]["bodovi"] == "0"
    print("OK: prekinuta utakmica ne ulazi u tablicu")


def test_prekinuta_u_drugom_smjeru_se_ne_dira():
    """Uzvrat istog para je druga utakmica i mora ostati."""
    utakmice = [utakmica("B", "A", "3:0")]
    ostaju, izbaceni = p.bez_prekinutih(utakmice, [{"domacin": "A", "gost": "B"}])
    assert len(ostaju) == 1 and not izbaceni
    assert ostaju[0]["rezultat"] == "3:0"
    print("OK: utakmica obrnutog smjera se ne izbacuje")


def test_otisak_imena_spaja_spojnicu_i_razmak():
    """Razlaz imena se mora vidjeti odmah, a ne kad igrac dobije dvije stranice."""
    assert p.otisak_imena("Jakob Šprem-Veljavečki") == p.otisak_imena(
        "Jakob Šprem Veljavečki")
    assert p.otisak_imena("Đuro Čačić") == "durocacic"
    # Dva razlicita igraca ne smiju dobiti isti otisak.
    assert p.otisak_imena("Marko Hodak") != p.otisak_imena("Luka Hodak")
    print("OK: otisak imena spaja spojnicu i razmak, a razlicite ne")


def test_sumnjiva_nova_imena():
    stara = {"Jakob Šprem Veljavečki", "Marko Hodak"}
    nalazi = p.sumnjiva_nova_imena({"Jakob Šprem-Veljavečki"}, stara)
    assert nalazi and nalazi[0][1] == "Jakob Šprem Veljavečki", nalazi
    assert nalazi[0][2] == "isti otisak"

    # Pravi novi igrac ne smije okinuti upozorenje.
    assert p.sumnjiva_nova_imena({"Ante Prpić"}, stara) == []
    print("OK: sumnjivo novo ime se prijavi, a pravi novi igrac ne")


def test_golovi_u_kolu_broji_samo_odigrane():
    kolo = [utakmica("A", "B", "2:1"), utakmica("C", "D", None),
            utakmica("E", "F", "0:0")]
    assert p.golovi_u_kolu(kolo) == 3
    print("OK: golovi u kolu se broje iz rezultata")


def test_registrirani_rezultat_ulazi_u_tablicu():
    """Snjeznik - Zeljeznicar (M) 1:1, registrirano 0:3 par forfe."""
    utakmice = [utakmica("A", "B", "1:1")]
    ostaju, izbaceni = p.bez_prekinutih(
        utakmice, [{"domacin": "A", "gost": "B", "registrirano": "0:3"}])
    assert len(izbaceni) == 1 and "registrirano 0:3" in izbaceni[0], izbaceni
    tablica = {r["klub"]: r for r in p.izracunaj_tablicu(ostaju, {"A": -1})}
    assert tablica["B"]["bodovi"] == "3" and tablica["B"]["pobjede"] == "1"
    assert tablica["A (-1)"]["bodovi"] == "-1" and tablica["A (-1)"]["porazi"] == "1"
    assert tablica["A (-1)"]["odigrano"] == "1"
    # Rezultat u bazi se ne dira, samo kopija za tablicu.
    assert utakmice[0]["rezultat"] == "1:1"
    print("OK: registrirani rezultat ulazi u tablicu umjesto onog s terena")


if __name__ == "__main__":
    test_rezultat_u_brojke()
    test_bodovi_i_poredak()
    test_neodigrana_ne_ulazi()
    test_klub_bez_utakmice_je_u_tablici()
    test_kazneni_bodovi()
    test_prazno_ime_kluba_se_preskace()
    test_sve_vrijednosti_su_tekst()
    test_prekinuta_ne_ulazi_u_tablicu()
    test_prekinuta_u_drugom_smjeru_se_ne_dira()
    test_registrirani_rezultat_ulazi_u_tablicu()
    test_otisak_imena_spaja_spojnicu_i_razmak()
    test_sumnjiva_nova_imena()
    test_golovi_u_kolu_broji_samo_odigrane()
    print("\nSVE PROLAZI")
