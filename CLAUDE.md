# Lokal-Arena

Stranica s rezultatima nižih nogometnih liga na prostoru Primorsko-goranske
županije. Radi je jedna osoba (Andrej), nije komercijalni projekt.

Javno: lokalarena.com (hosting Vercel). Stara adresa
istra-pgz-nogomet.vercel.app trajno se preusmjerava preko `proxy.ts`.
Podaci: HNS Semafor (semafor.hns.family), scrapeani u Supabase.

---

## ⏰ OTVORENA STAVKA: VRATITI UKLJUČENI CDN PAKET NA VERCELU

DOK OVAJ ODJELJAK POSTOJI, PODSJETI ANDREJA NA NJEGA U PRVOJ PORUCI
SVAKE SESIJE, ukratko, u dva retka. Postavljeno 22.12.2026. zato što
podsjetnici e-poštom do njega ne stižu, a sesiju otvara gotovo svaki
dan, pa ovo mjesto vidi sigurno.

Što treba napraviti:

```
vercel.com, tim MakiLFC, Settings, Billing, Flat Rate CDN, Configure
pogledaj je li kruzic uz "Included" postao aktivan
ako jest, odaberi ga i potvrdi
```

Time doplata od 20 dolara mjesečno prestaje, od sljedećeg obračunskog
ciklusa. Ako kružić još nije aktivan, uz njega piše "Recent CDN usage
exceeds this capacity", pa treba pričekati koji dan.

STANJE 31.12.2026.: UVJET JE ISPUNJEN, A KRUŽIĆ JE I DALJE SIV.
Vercelov agent je pročitao obračunske podatke: 734.956 zahtjeva u
zadnjih 30 dana (prozor 1. do 31.12., svi projekti tima), dakle
265.044 ISPOD milijuna, a 22.12. ih je bilo 1.340.280. Pad je 605.324
u devet dana, oko 67 tisuća dnevno. Prijenos je oko 11,6 GB od 1 TB.
Sam agent kaže da u dokumentaciji ne piše kada se provjera podobnosti
osvježava. Zato je istog dana poslana poruka podršci s tim brojkama,
uz molbu da osvježe provjeru ili sami prebace paket.

DVIJE PROCJENE DATUMA OTKLJUČAVANJA BILE SU KRIVE (22. do 24.12., pa
29.12.). Treća se ne radi: umjesto nje se pita agent za obračunsku
brojku, jer je ona jedina mjerodavna. Zadnji skupi dan je 13.12. i
ispada iz prozora 12.01.2027., pa od tada prozor nosi samo dane s oko
11 tisuća zahtjeva, što je oko 330 tisuća. Dakle zaključano ne može
ostati. Rok je 18.01.2027., a najgori ishod je jedan ciklus više, uz
paket koji onda vrijedi od 19.02.

KAD ANDREJ KAŽE DA JE GOTOVO: obriši ovaj odjeljak iz `CLAUDE.md`,
zatvori issue #199 na GitHubu i obriši
`.github/workflows/podsjetnik_cdn.yml`. Tek tada podsjetnici prestaju.

Pozadina stoji niže, u odjeljku o četvrtom ograničenju, CDN zahtjevima.

---

## ⚠️ PRAVILA KOJA SE NE KRŠE

**1. Nema oglašavanja ni monetizacije.**
HNS je dao pisano dopuštenje za javni prikaz podataka, ali izričito zabranio
komercijalizaciju u bilo kojem obliku (prava drži SuperSport). Nikad ne
predlaži AdSense, bannere, sponzore ni affiliate. Ako korisnik to zatraži,
podsjeti ga na uvjet dopuštenja.

**2. Atribucija mora ostati vidljiva.**
HNS Semafor naveden je kao izvor u podnožju SVAKE stranice,
`components/Podnozje.tsx`. To je uvjet dopuštenja i ne uklanja se.
Komponenta `components/IzvorPodataka.tsx` starija je izvedba iste
napomene i, provjereno 13.11.2026., nije uključena nigdje u kodu; ostaje
u repozitoriju, ali atribuciju drži podnožje. Tko mijenja podnožje, neka
zna da time dira uvjet dopuštenja.

**3. Prije svakog pusha pokreni `npm run build`.**
`npm run dev` NE hvata greške tipova; Vercel ih hvata i build padne.
Ovo se već dogodilo (uži tip vs. `Utakmica` na naslovnici).

**4. ID-jevi natjecanja se NIKAD ne pogađaju po nazivu.**
Nazivi "1. ŽNL" i "2. ŽNL" koriste se u svim županijama. Jednom je po nazivu
greškom upisana bjelovarsko-bilogorska liga. Provjera ide isključivo preko
popisa klubova na stranici natjecanja.

**5. NIKAD se ne izmišljaju podaci.**
U najavama, osvrtima i člancima piše se samo ono što stoji u bazi ili što je
Andrej izričito rekao. Bez izjava trenera, ozljeda, atmosfere, vremenskih
uvjeta, forme s priprema i očekivanja. Ako podatka nema, susret se opiše
kraće ili se pita Andreja. Izuzetak postoji samo uz njegovu izričitu uputu
(npr. "napiši da je Otočac znatno pojačan").

**6. NIKAD se ne koriste crtice u tekstu.**
Ni duga (em) ni srednja (en). Vrijedi za sve tekstove za stranicu i za
odgovore Andreju. Parovi klubova pišu se s običnim spojnicom i razmacima:
"Naprijed (H) - Kraljevica". Gdje bi crtica dijelila rečenicu, rečenica se
prepiše ili se stavi zarez, dvotočka ili točka.

**7. Scraper se više ne pokreće. HNS je 12.11.2026. zabranio
automatsko preuzimanje.**
Njihovo odobrenje pokriva uredničko korištenje i objavljivanje POJEDINIH
javno dostupnih informacija, a ne automatizirano i sustavno preuzimanje
podataka iz njihove baze u drugu bazu. Izričito su rekli da pritom nije
presudno je li projekt komercijalan ni koliko se često dohvaća. Nikad ne
predlaži ni ne piši zaobilaženje te zaštite, ni pravim preglednikom, ni
preko posrednika, ni na bilo koji drugi način. Ako se odobrenje ikad
promijeni, mora stići pisanim putem od HNS-a.

---

## Tehnologija

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind v4, hosting Vercel
- **Baza:** Supabase (PostgreSQL)
- **Scraper:** Python (`requests` + `BeautifulSoup`), bez Playwrighta
- **Automatizacija:** GitHub Actions
  - `.github/workflows/scraper.yml` (puni prolaz: raspored, zapisnici,
    rang-liste) petkom, subotom, nedjeljom i srijedom navečer, i to
    DVAPUT, ranije i kasnije, te ponedjeljkom ujutro (petkom jer se dio
    kola igra u petak, srijedom zbog utakmica zakazanih sredinom tjedna).
    Pri RUČNOM pokretanju ima dvije neobavezne postavke (od 24.10.2026.):
    kvačicu "samo ljestvica i rang-liste" (`--samo-statistike`, traje
    sekunde, jer ne otvara nijedan zapisnik) i polje za dio naziva lige.
    Služe kad HNS naknadno upiše utakmicu u svoju tablicu, a zapisnici su
    kod nas već svježi. Zakazana pokretanja time nisu dirana.
  - `.github/workflows/termini.yml` (samo termini s rasporeda) svaki dan
    ujutro i poslijepodne; kad je koja utakmica premještena, otvori issue
    na GitHubu, pa o tome stigne e-pošta
  - `.github/workflows/provjere.yml` (pyflakes, provjera da nijedna
    poveznica nije ostala bez `prefetch={false}` i testovi koji ne diraju
    internet ni bazu) na svaki push i pull request
  - `.github/workflows/fotografija.yml` ("Fotografija za članak") samo
    ručno: skine fotografiju s njezine adrese, uspravi je, smanji, učita
    u Supabase Storage i upiše u članak. Zamjenjuje ručni put preko
    Supabase dashboarda i radi s mobitela.
  - `.github/workflows/clanak.yml` ("Članak u bazu") samo ručno: upiše,
    ispravi, objavi ili skine članak iz datoteke `clanci/<slug>.txt`.
    Zamjenjuje SQL Editor za članke, pa radi i bez laptopa.
  - `.github/workflows/slika.yml` ("Izreži sliku") samo ručno, kad se
    želi točno odabrani izrez spremljen u repozitorij; za obične
    fotografije uz članke više nije potreban
  - `.github/workflows/zapisnik.yml` ("Zapisnik u bazu") samo ručno:
    upiše rezultat, strijelce, obje postave, kartone i izmjene iz
    datoteke `zapisnici/<slug>.txt`. Tako od 12.11.2026. podaci ulaze
    umjesto scrapera.
  - `.github/workflows/termin.yml` ("Termin u bazu") samo ručno: upiše
    novi datum, vrijeme ili stadion jedne utakmice. Od 13.11.2026.
    zamjenjuje ugašenu "Provjeru termina". Imena klubova smiju biti
    nepotpuna, kolo treba samo kad se par u sezoni ponavlja, a datum "-"
    briše termin (odgoda bez novog termina). Od 14.11.2026. ima polje
    "odgoda": "da" uz novi datum označi ODGOĐENU utakmicu s novim
    terminom (stupac `utakmice.odgodjena`, `sql/odgodjena.sql`), pa
    stranica lige piše ODG. i novi termin umjesto "?:?". Bez oznake
    stranica odgodu prepoznaje samo po praznom ili davno prošlom datumu.
    Od 19.11.2026. ima i polje "zamijeni": "da" OKRENE DOMAĆINA I GOSTA,
    jer HNS zna promijeniti tko je domaćin, a to dotad nije išlo bez
    SQL-a. Utakmica se traži po starom redoslijedu imena, onom koji je
    sada u bazi. Odigrana utakmica se ne okreće, jer bi joj postave
    ostale na krivoj strani, a odbija se i kad u istom kolu već postoji
    obrnut par. Čuva `test_termin_u_bazu.py`.
    ZAMKA, 04.12.2026.: radnja `provjeri` BEZ ijednog novog podatka PADNE
    ("Nije zadano ništa novo") i Andreju stigne e-pošta o grešci; tako je
    odjednom palo jedanaest pokretanja. Kad se želi samo PROČITATI termin
    iz baze, zada se očekivani datum i vrijeme uz `provjeri`: ispis kaže
    "sada: ..." i "ništa se ne mijenja", a ništa se ne upisuje.
  - `.github/workflows/preimenuj.yml` ("Preimenuj igrača") samo ručno:
    zamijeni ime igrača u postavama, strijelcima i rang-listama, kroz
    sve sezone. Postoji od 13.11.2026., jer se igrač u bazi prepoznaje
    po imenu, pa dva zapisa istog imena znače dvije stranice.
  - `.github/workflows/ljestvice.yml` ("Preračunaj ljestvice") samo
    ručno: iz naše baze izračuna tablicu, strijelce i kartone. Pokreće
    se nakon upisa zapisnika jednog kola.
  - `.github/workflows/podaci_kola.yml` ("Podaci za kolo") samo ručno:
    ispis za pisanje najave ili pregleda, iz funkcija `najava_kola()` i
    `pregled_kola()`. Zamjenjuje "Ispis kola". BROJ KOLA SE UVIJEK
    UPISUJE: bez njega funkcija uzme prvo kolo koje nije do kraja
    odigrano, a to kod 3. NL daje 5. kolo, zbog odgođene utakmice.
  - `.github/workflows/igraci_kluba.yml` ("Igrači kluba") samo ručno,
    od 14.12.2026.: iz postava u NAŠOJ bazi ispiše igrače jednog kluba
    po sezonama (nastupi, golovi, kartoni), tko je nov, a koga više
    nema, te u postavi kojeg drugog našeg kluba stoji isto ime. Služi
    za zimsku seriju klubova. ISTO IME NIJE DOKAZ DA JE ISTI IGRAČ, pa
    klub odakle je tko došao ili kamo je otišao ide u tekst tek kad ga
    Andrej potvrdi. Uz to, zbroj golova iz postava ne broji autogole
    protivnika, pa nije ukupan broj golova momčadi.
    SEMAFOR BROJI I ODGOĐENU UTAKMICU. Provjereno 18.12.2026. na
    Jadran-Poreču: jedanaestorici igrača Semafor je pokazivao nastup i
    90 minuta više nego naša baza, a razlika je bila početna postava
    utakmice Kraljevica - Jadran-Poreč (15. kolo), odgođene zbog bure
    nakon što je postava već upisana. Ondje vrijedi NAŠ broj. Isto
    vrijedi za Kraljevicu, Nehaj i Pazinku. Ispis "KOLA PO IGRACU" u
    istom poslu pokazuje koje kolo kome fali.
  - `.github/workflows/ispis_kola.yml` ("Ispis kola") samo ručno: suhi
    prolaz koji ispiše sve za pisanje najave ili pregleda jednog kola.
    Od 31.10.2026. ima kvačicu "bez postava": postave su najdulji dio
    zapisnika posla, a Claudeova sesija taj zapisnik čita samo od kraja,
    pa bez nje rezultati, strijelci i kartoni ispadnu izvan dohvata

## Struktura

```
app/
  layout.tsx            fontovi (next/font), metadata
  globals.css           paleta, animacije, tipografija
  icon.svg              favicon
  page.tsx              naslovnica (hero + rezultati + lijevi stupac)
  liga/[slug]/page.tsx  stranica lige, tekuća sezona; uz nju kolo/[kolo],
                        sezona/[sezona] i sezona/[sezona]/kolo/[kolo], sve
                        četiri crtaju components/StranicaLige.tsx
  klub/[slug]/page.tsx  stranica kluba (raspored, rezultati, statistika)
  utakmica/[slug]/page.tsx  stranica utakmice (zapisnik s postavama)
  igrac/[slug]/page.tsx  stranica igrača (golovi, kartoni, minute)
  novosti/page.tsx      popis članaka
  novosti/[slug]/page.tsx  pojedini članak
  impresum/page.tsx  kontakt/page.tsx  sitemap.ts  robots.ts
  pretraga.json/route.ts  popis klubova i igrača za tražilicu
components/
  Navigacija, Podnozje, Grb, Hero, PregledKola, TablicaLige, SidebarLiga,
  Postava, KarticaClanka, PoveznicaKluba, PoveznicaIgraca, Ikone, Brojka,
  Otkrivanje, ZaglavljeStranice, IzvorPodataka, StranicaLige, Trazilica
lib/
  supabase.ts  lige.ts  kolo.ts  statistike.ts  clanci.ts  slug.ts
  klubovi.ts  igraci.ts  utakmice.ts  tablica.ts  posjecenost.ts  metapodaci.ts
  slike.ts     kadriranje fotografija uz članke (stupac slika_kadar)
sql/
  najava_kola.sql   funkcija public.najava_kola() za najavu kola
  pregled_kola.sql  funkcija public.pregled_kola() za osvrt nakon kola
  slike_clanaka.sql jednokratno: stupci za fotografiju i spremnik
  autogolovi.sql    jednokratno: stupac utakmice.autogolovi
  termin_rucno.sql  jednokratno: stupci datum_rucno i vrijeme_rucno
  slika_kadar.sql   jednokratno: stupac clanci.slika_kadar
  (ostale .sql datoteke su jednokratni zahvati nad podacima)
alati/
  clanak_u_bazu.py  članak iz mape clanci u bazu; pokreće ga posao
                    "Članak u bazu"
  fotografija.py    fotografija s mobitela do slike na članku, u jednom
                    potezu; pokreće ga posao "Fotografija za članak"
  najave/     predložak i generator naslovnih slika za najave kola
  transferi/  isto, za članke o prijelaznom roku
  zaglavlja/  slike zaglavlja liga
  zapisnik_html.py  ispis HTML-a događaja iz jednog zapisnika, kad
                    treba vidjeti kako HNS nešto označava
  izrezi_sliku.py   rezanje fotografije na zadani omjer i sažimanje;
                    pokreće ga posao "Izreži sliku" na GitHubu
  provjera_prefetch.py  padne ako je koja <Link> poveznica u app/ ili
                    components/ ostala bez prefetch={false}; pokreće je
                    posao "Provjere koda" na svaki push
clanci/                 članci za posao "Članak u bazu", <slug>.txt
scraper_supabase.py     glavni scraper
natjecanja.json         referenca ID-jeva natjecanja po sezonama
derbi_tjedni_predlozak.sql  SQL predložak za tjedno označavanje derbija
raspored_migracija.sql  jednokratna migracija (već pokrenuta 08/2026)
```

## Tablice u Supabaseu

- **`utakmice`** — jedan redak po utakmici, odigranoj i neodigranoj.
  Ključ za upsert: (`natjecanje`, `sezona`, `kolo`, `domacin`, `gost`).
  Polja koja scraper NE dira: `derbi`, `tekst_clanka`, `slika_url`,
  `autogolovi`. Ručni termin (`datum_rucno`, `vrijeme_rucno`) također je
  korisnikov unos, ali ga scraper obriše kad HNS upiše isti termin
  (to su korisnikovi unosi i moraju preživjeti svako osvježavanje).
  `datum` / `vrijeme` / `stadion` dolaze s retka rasporeda i postoje i
  prije odigravanja; `stadion_datum` se puni tek iz zapisnika.
- **`statistike`** — tablica/strijelci/kartoni po ligi i sezoni (`jsonb`).
  Jedinstveno po (`sezona`, `natjecanje`, `tip`).
- **`clanci`** — novosti. Vidljivi su samo oni s `objavljen = true` (RLS).
  Fotografija ide u četiri stupca: `slika_url` (adresa), `slika_opis` (opis
  za čitače ekrana i za dijeljenje), `slika_potpis` (npr. "Foto: Lokal-Arena")
  i `slika_kadar` (okomiti kadar pri rezanju, prazno je sredina).
  Slike stoje u Supabase Storageu, spremnik `clanci`, javan za čitanje i
  bez ijedne politike za pisanje, pa upload ide samo kroz dashboard.
  Preporuka za upload: JPEG, širina 1600, do 300 KB. Na stranici ih
  prikazuje `next/image`, pa vanjska adresa mora odgovarati uzorku iz
  `next.config.ts`.

---

## Naučeno na teži način (ne ponavljati)

**HNS je zatvorio automatsko preuzimanje, i to je kraj scrapera.**
10.11.2026. svi dohvati sa Semafora počeli su vraćati 403. Dijagnostika
(`alati/dijagnostika_403.py`, posao "Zašto 403") pokazala je Cloudflareovu
zaštitu: `server: cloudflare`, `cf-mitigated: challenge` i stranica
"Just a moment...". Pala su sva četiri oblika zahtjeva, uključujući onaj
koji izgleda kao pravi Chrome.

Prva dva zaključka bila su kriva i oba su ispravljena istim danom:

- "Blokira oblik zahtjeva" je palo, jer nijedan oblik nije prošao.
- "Blokira adrese GitHuba" je palo kad je Andrej isti zahtjev pokrenuo s
  kućnog računala (PowerShell, `Invoke-WebRequest`) i dobio isti 403.
  Dakle izazov se postavlja svemu što nije pravi preglednik, bilo odakle,
  jer ga rješava JavaScript koji `requests` ne izvršava.

Time je ostao samo jedan tehnički put, pravi preglednik, i taj put je
prestao biti naš izbor. Andrej je 11.11. pitao HNS za iznimku, a
12.11.2026. je dobio odgovor koji to odbija. Ključne rečenice, da se ne
prepričavaju napamet:

> ... važno je razlikovati javni prikaz i uredničko korištenje pojedinih
> informacija od automatiziranog i sustavnog preuzimanja podataka iz naše
> baze.
>
> Činjenica da su određeni podaci javno dostupni svim korisnicima HNS
> Semafora ne znači da je dopušteno njihovo automatizirano prikupljanje,
> kopiranje i pohranjivanje u druge baze podataka.
>
> ... ne možemo omogućiti pristup API-ju jer je takav oblik korištenja
> podataka rezerviran za nositelja odgovarajućih prava. Korištenje botova
> za automatizirano preuzimanje podataka u suštini predstavlja
> zaobilaženje tog ograničenja i ostvarivanje istog cilja drugim
> tehničkim putem, što ne možemo dopustiti.
>
> Pritom ovdje nije presudno radi li se o komercijalnom ili
> nekomercijalnom projektu, kao ni koliko se često podaci preuzimaju.

Uz to su ponovili da nemaju ništa protiv "uredničkog korištenja i
objavljivanja pojedinih javno dostupnih informacija".

Što iz toga slijedi, i ne raspravlja se iznova:

- Zakazana pokretanja `scraper.yml` i `termini.yml` su ugašena. Datoteke
  nisu obrisane, jer nose povijest projekta, ali se posao NE pokreće ni
  ručno.
- Zaobilaženje Cloudflarea pravim preglednikom je bilo na stolu kao
  mogućnost dok odgovor nije stigao. Nakon ovog odgovora nije, jer bi to
  bilo točno ono što su imenovali i odbili. Isto vrijedi za svaki drugi
  tehnički put do istog cilja.
- Podaci koji su već u bazi nisu predmet ove poruke; brisanje nitko nije
  tražio. Stranica radi i dalje.
- Ono što OSTAJE dopušteno je uredničko: Andrej gleda, čita i piše, a
  tekstovi, najave, pregledi i sažeci idu kao i dosad. Razlika je što
  podatak od sada ulazi ljudskim radom, a ne prolazom scrapera.

Pouka šira od ovog slučaja: dopuštenje za PRIKAZ nije dopuštenje za
PREUZIMANJE. Kad se gradi nešto nad tuđim podacima, to dvoje se pita
odvojeno i unaprijed, a ne kad zaštita jednom stane na put.

**Kako vikend izgleda bez scrapera.** Napravljeno i isprobano
12.11.2026., prije prvog takvog vikenda.

```
1. Andrej snimi zaslon dok prolazi kroz zapisnik na Semaforu,
   jednu snimku po utakmici, i posalje je u razgovor
2. Claude iz kadrova prepise podatke u zapisnici/<slug>.txt i
   pokrene posao "Zapisnik u bazu"
3. kad je kolo upisano, pokrene se "Preracunaj ljestvice" za tu ligu
```

Snimka je bolja od slika: jedan potez po utakmici, prebacivanje na
karticu gosta ide u istoj snimci, a ista stavka vidi se u više kadrova,
pa kad klizač prekrije minutu u jednom, u drugom je čitljiva. Kad se
nešto ipak ne vidi, PITA SE, ne pogađa.

Prijepis je provjeren na Vinodol - Nehaj (12. kolo 3. NL), jedinoj
utakmici koju imamo iz oba izvora: svih 39 igrača, svi golovi, kartoni i
izmjene s minutama poklopili su se sa scraperovim zapisom. Razlike su
bile dvije, obje u korist prijepisa ("Philipp  Franjo Chaoui" s dva
razmaka i "DORIAN KATALINIĆ" velikim slovima u bazi).

Što se izgubilo i što je zamjena:

- KOČNICE koja je naš zbroj uspoređivala sa službenom listom na stranici
  natjecanja više nema. Golove čuva provjera da se zbroj iz postava
  slaže s rezultatom, i alat odbija upis kad se ne slaže. KARTONI NEMAJU
  ARITMETIČKU PROVJERU: previđen žuti ne lomi nikakav zbroj. Zato snimke
  ne brisati do kraja sezone, one su dokaz.
- TABLICA SE VIŠE NE SCRAPA NEGO RAČUNA, pa kazneni bodovi stoje u
  `kazneni_bodovi.json`. Izmjereni su 12.11.2026. usporedbom izračuna sa
  zadnjom službenom tablicom koju je scraper skinuo: NK Crikvenica -3 u
  3. NL i NK Umag-CC Umago -3 u 4. NL, u županijskima nijedan. Ta se
  usporedba mogla napraviti samo dok je službena tablica još u bazi.
- PREKINUTA UTAKMICA ima rezultat, a bodovi se ne upisuju dok se ne
  odigra do kraja. Takve stoje u `prekinute_utakmice.json`; pri računanju
  tablice im se poništi rezultat, a utakmica ostaje u popisu, da klubovi
  ne ispadnu iz tablice. Prva je Medulin 1921 - Mladost Fažana (0:0),
  prekinuta nakon 25 minuta. Claude je iz brojki prvo zaključio da je
  naša tablica svježija od HNS-ove; Andrej je rekao što je doista bilo.
  Pouka: razlika prema službenoj tablici nije uvijek kazneni bod.
- NK NOVALJA ispada iz tablice 4. NL, jer je napustila ligu i njezine
  utakmice su obrisane. Službena ju je i dalje držala. Andrej je
  12.11.2026. rekao da je makne skroz.
- LISTA NASTUPA I MINUTA se ne računa i ostaje zamrznuta na zadnjem
  prolazu scrapera. Nju je scraper uzimao sa sastava na stranici
  natjecanja i bez pogađanja se ne da izvesti.

Provjereno 12.11.2026. na sve četiri lige: izračun iz naše baze daje
istu tablicu i iste ljestvice strijelaca i kartona kao zadnji scraperov
prolaz, bez ijedne razlike u brojkama (3. NL 121 i 206, 4. NL 87 i 142,
1. ŽNL 110 i 147, 2. ŽNL 51 i 67).

ŠTO SE NAKON PRIJEPISA RAČUNA SAMO, A ŠTO NE (pitanje od 14.11.2026.):

```
strijelci     sami, iz golova uz igraca u postavi
kartoni       sami, iz kartona uz igraca u postavi
gledatelji    iz zaglavlja zapisnika, polje gledatelja
asistencije   NE POSTOJE, ni u zapisniku ni u bazi
minute        zamrznute, ne racunaju se
```

Strijelci i kartoni idu kroz "Preračunaj ljestvice", koji ih zbroji iz
svih zapisnika lige. Ništa se ne broji napamet i ništa se ne upisuje
ručno u rang-liste.

PROVJERA NAKON PREGLEDA KOLA, OBAVEZAN KORAK (od 14.11.2026., Andrejev
zahtjev). Kad je pregled kola napisan i objavljen, pokrene se posao
"Preračunaj ljestvice" s radnjom `promjene` i UPISANIM brojem kola. Ta
radnja ništa ne mijenja u bazi: uzme listu kakva je sada, izračuna kakva
bi bila bez tog kola i ispiše razliku igrač po igraču, za strijelce te
žute i crvene kartone. Služi zato što se napamet ne zna je li se komu
povećao broj golova ili kartona.

Što se u ispisu gleda:

- PROVJERA ZBROJA GOLOVA. Broj golova po rezultatima kola mora biti
  jednak onome što je pribrojeno strijelcima. Razlika znači autogole i
  mora se poklopiti s njihovim brojem u kolu; ako se ne poklapa, nekom
  zapisniku fali gol. Žuti i crveni takvu aritmetičku kočnicu nemaju,
  pa je ispis promjena jedino mjesto na kojem se vidi da je karton
  negdje promašen.
- NOVA IMENA. Igrači koji se u listama pojavljuju prvi put ispisuju se
  posebno, a alat javlja i kad je novo ime sumnjivo slično postojećem
  (isti otisak bez kvačica, razmaka i spojnica). To je zaštita od
  slučaja Šprem Veljavečki, gdje je jedna spojnica napravila drugog
  igrača.
- KOLO KOJE NIJE ODIGRANO DO KRAJA daje samo djelomičnu sliku, pa se
  provjera ponovi nakon nadoknada.

Prvi put napravljeno 14.11.2026.: 3. NL 13. kolo (16 strijelaca, zbroj
promjena 17, uz 19 golova po rezultatima i dva autogola potvrđena iz
pregleda, 34 žuta, jedan crveni) i 4. NL 11. kolo (9 strijelaca, zbroj
12, golovi 12 na 12, 11 žutih, nijedan crveni).

Gledatelje treba PREPISATI u polje `gledatelja`, inače ta utakmica tiho
ispadne iz ljestvice posjećenosti. Ljestvicu stranica računa sama, iz
retka utakmice, i pripisuje ih domaćinu.

ASISTENCIJA NEMA I NIKAD IH NIJE BILO. HNS ih na Semaforu ne bilježi,
zapisnik ih nema, baza nema stupac za njih, a ni scraper ih nije čitao.
Zato se u tekstu NIKAD ne piše tko je asistirao, ni kad se na snimci
čini da se vidi: to bi bilo izmišljanje podatka (pravilo 5). Iznimka je
samo ako Andrej izričito kaže tko je asistirao, jer je gledao utakmicu.

Jedna zamka pri upisu: KOLO SE NE PREPOZNAJE PO DATUMU. Vinodol - Nehaj
odigran je 07.11., a pripada 12. kolu, dok je 11. kolo imalo Vinodol u
gostima. Zapisnik na Semaforu kolo ne piše. Zato alat, kad par ne nađe u
zadanom kolu, sam potraži taj par bez kola i ispiše u kojem stvarno
stoji.

**Što je na stranici trebalo prepraviti nakon gašenja scrapera.**
Napravljeno 13.11.2026., dan prije prvog punog kola bez njega. Nalaz je
nastao pregledom cijelog koda, a ne čekanjem da se nešto javi, jer se
ovakve stvari ne jave: stranica radi i dalje, samo govori neistinu.

- TEKSTOVI SU PISALI DA PODATKE PREUZIMAMO AUTOMATSKI. Impresum na dva
  mjesta, Kontakt i dno stranice igrača imali su glagol "preuzimaju se".
  To je od 12.11. neistina i opisuje točno ono što je HNS imenovao i
  odbio. Sada piše da se podaci temelje na javno dostupnim podacima s
  HNS Semafora, a da ih u bazu unosi urednik. Izvor je i dalje naveden
  svugdje gdje je bio, mijenjao se samo glagol. Uz to je maknuta
  rečenica "Za točnost izvornih podataka odgovoran je izvor", jer
  prijepis je od sada naš, pa je i pogreška u prijepisu naša. Isto na
  Kontaktu, gdje je pisalo da ćemo pogrešku proslijediti izvoru.
- NASTUPI SU SE SMRZAVALI NA STRANICI IGRAČA. Službena lista nastupa
  stoji na zadnjem scraperovom prolazu, a zapisnici se i dalje upisuju,
  pa bi do kraja sezone gore pisalo dvanaest nastupa, a ispod bi stajalo
  dvadeset utakmica. Sada se uzima VEĆA od dviju brojki, i to po ključu
  sezona, natjecanje i klub, da se igraču koji je promijenio klub ništa
  ne pomiješa. Službena ostaje donja granica, jer broji i utakmice
  kojima zapisnik nije objavljen. MINUTE OSTAJU ZAMRZNUTE, njih se iz
  zapisnika ne da izvesti i ne procjenjuju se.
- "UTAKMICA PREDANA BEZ BORBE" POSTALA JE ZAMKA. Stranica tu poruku
  ispisuje kad utakmica ima rezultat, a nema postave. Dok je radio
  scraper, to je značilo pravu predanu utakmicu. Sada rezultat zna biti
  upisan prije postava, pa poruka sada glasi "Zapisnik ove utakmice nije
  objavljen", što je točno u oba slučaja.
- TERMIN VIŠE NITKO NE PRATI. Posao "Termin u bazu" zamjenjuje ugašenu
  "Provjeru termina", ali premještaj se sada mora PRIMIJETITI, jer ga
  ništa ne javlja. Vidi i zamku s `datum_rucno` niže.

Pouka šire od ovog slučaja: kad se ugasi dovod podataka, ne gase se samo
poslovi nego i sve rečenice koje su o tom dovodu govorile. Stranica koja
i dalje radi najopasniji je oblik zastarjelosti, jer ništa ne pocrveni.

**Proba cijelog vikenda, 13.11.2026., uoči prvog kola bez scrapera.**
Andrej je poslao snimke zaslona ČETIRI utakmice 12. kola 3. NL koje su
već bile u bazi, pa je svaki prijepis provjeren radnjom `provjeri` u
poslu "Zapisnik u bazu", koja uspoređuje datoteku s onim što je scraper
upisao. Nakon toga je iz istih podataka napisan pregled kola.

Rezultat: 154 igrača u četiri zapisnika, svi golovi, kartoni, izmjene i
minute točni. Jedna jedina razlika, i to u imenu.

```
Pomorac - Kraljevica 1:3      39 igraca, 1 razlika u imenu
Rovinj - Rudar (L) 1:0        38 igraca, poklapa se u cijelosti
Pazinka - Banjole 4:0         40 igraca, poklapa se u cijelosti
Jadran-Porec - Lokomotiva 1:4 37 igraca, poklapa se u cijelosti
```

Što se iz probe naučilo, i vrijedi za svaki budući prijepis:

- IME SE NE PREPISUJE NAPAMET, NEGO SE PROVJERI KAKO VEĆ STOJI U BAZI.
  Na Semaforu danas piše "Jakob Šprem Veljavečki", a u bazi stoji
  "Jakob Šprem-Veljavečki", kako ga je scraper zatekao. Igrač se u bazi
  prepoznaje PO IMENU, pa bi prijepis bez spojnice napravio drugu
  stranicu igrača i razdvojio mu golove i kartone na dva mjesta, tiho i
  zauvijek. Kad ime ima dva prezimena, spojnicu, neobičan razmak ili
  strano pisanje, pogleda se kako taj igrač stoji u ranijim kolima.

  RAZRIJEŠENO 13.11.2026.: Andrej je rekao da je pravo ime BEZ spojnice,
  pa je posao "Preimenuj igrača" promijenio 34 utakmice i 4 rang-liste,
  kroz obje sezone. Provjera nakon upisa više nije našla staro ime
  nigdje. Od tada taj alat rješava svaki takav razlaz, pa se ime ne
  ispravlja ručno po SQL-u.

  ADRESA STRANICE SE PRITOM NIJE PROMIJENILA, iako je alat isprva tvrdio
  da hoće. Slug nastaje tako da se svaki niz znakova koji nisu slovo ni
  broj pretvori u crticu, pa razmak i spojnica daju isto
  (`jakob-sprem-veljavecki`). Alat sada računa slug prije i poslije i
  kaže mijenja li se adresa doista. Pouka je šira: kad se tvrdi što će
  se dogoditi s adresom, to se izračuna, ne pretpostavi.
- SMJER STRELICE GOVORI ULAZAK ILI IZLAZAK, ALI SE ČITA PO BOJI. Kod
  početnika je crvena strelica prema dolje (izlazak), kod pričuve zelena
  prema gore (ulazak). Pouzdanije od boje je mjesto u popisu: sve iznad
  naslova "PRIČUVNI IGRAČI" je početna postava.
- GOL IZ JEDANAESTERCA IMA SVOJU IKONU, loptu pred vratima umjesto
  obične lopte. Upisuje se kao obični gol i usporedba potvrđuje da je i
  scraper tako radio: naša baza ne pamti da je pogodak bio s bijele
  točke. Dakle iz baze se to ne smije tvrditi, a sa snimke se smije.
- BOJA IKONE MIJENJA ZNAČENJE, i to je Andrejeva uputa od 13.11.2026.:

  ```
  siva lopta                     gol
  CRVENA lopta                   AUTOGOL
  siva lopta pred vratima        gol iz jedanaesterca
  CRVENA lopta pred vratima      PROMASEN jedanaesterac
  ```

  Autogol se upisuje oznakom `autogol` i alat ga sam pripiše protivniku,
  i u zbroju i u listi strijelaca. PROMAŠEN JEDANAESTERAC SE NE UPISUJE,
  jer naša baza za njega nema mjesta, a alat bi takvu oznaku odbio. Smije
  se spomenuti u tekstu, jer je viđen na snimci, ali u zapisnik ne ide.
  Tko ga pogrešno upiše kao gol, srušit će kočnicu koja uspoređuje zbroj
  golova s rezultatom, i to je dobro.
- ZBROJ IZMJENA JE KOČNICA KOJU NIŠTA NE PROVJERAVA UMJESTO TEBE. Koliko
  je igrača izašlo, toliko ih je i ušlo, i to u istim minutama. Kad se
  ne poklopi, nešto je promašeno, najčešće kraj klupe koji je ostao
  izvan snimke.
- SNIMKA SE GLEDA U JEDNOM SMJERU. U prvoj snimci se Andrej na kraju
  vratio prema gore, pa je trećina kadrova pokazivala ono što je već
  viđeno. Jedan prolaz od vrha do trenera, uz kratak zastoj na svakom
  ekranu, dovoljan je za cijeli zapisnik.

KOLIKO TO TROŠI, izmjereno na istoj probi (postotak Claudeova limita
koji je Andrej očitavao nakon svake utakmice):

```
prva utakmica   7 posto   (skuplja, jer se trazi gdje sto stoji)
svaka sljedeca  5 posto
pregled kola    4 posto
```

Prva je skuplja od ostalih, a ostale ne rastu primjetno, jer podatak
nakon upisa živi u datoteci i u bazi, pa se stare snimke više ne gledaju.
Iz toga slijedi računica za puni vikend: osam utakmica 3. NL i pregled
je oko 46 posto, šest utakmica 4. NL i pregled oko 36. Zajedno oko 82
posto, što u jednu sesiju stane samo ako krene od nule i ako se ništa ne
ponavlja. ZATO SE RADI PODIJELJENO PO LIGAMA, po jedna sesija za svaku,
kako Andrej ionako radi. Tada svaka ima dosta zraka za ispravke,
fotografije i objavu.

ISPIS "PODATAKA ZA KOLO" SE NE ČITA IZ ZAPISA POKRETANJA. Ispis jednog
kola je oko 1300 redaka i 67 tisuća znakova, a čitanje kroz zapis posla
na GitHubu sve to doslovno unosi u sesiju. Umjesto toga se ispis spremi
u datoteku, pa se iz njega s nekoliko redaka Pythona izvuče samo ono što
treba: rezultati sa strijelcima, tablica, serije, istaknuto i
suspendirani. Tako je pregled kola koštao četiri posto umjesto petnaest.

Jedna zamka u tom ispisu: polje `meta.napomena` kaže da je tablica
izračunata BEZ KAZNENIH BODOVA. Crikvenici se mora oduzeti tri boda
(vidi `kazneni_bodovi.json`), inače u tekstu ispadne previsoko. Na
stranici je to već uračunato, ovdje nije.

**Tipovi događaja u postavi čitaju se IZ HTML-a, ne pogađaju se.**
Svaki događaj je `<li>` unutar `div.matchEvents` i nosi tip u klasi i u
`title` atributu ikone (`yellow`, `red`, `substitutionOut`, `substitutionIn`,
`goal`). Ranije se pogrešno mislilo da to renderira JavaScript i da treba
Playwright — ne treba.

**Kod vratara stupac `goals` znači PRIMLJENE golove, ne zabijene.**
Provjereno: vratar Turbine ima 50, a Turbina je po tablici primila 50.
Vratari se zato izbacuju iz liste strijelaca (u kartonima ostaju).

**Nastupi i minute stoje u `apps` i `minutes`, ne u `apps_minutes`.**
U sastavima klubova, gdje su SVI igrači lige (oko 500 po ligi), podatak
je u dva odvojena bloka. Blok `apps_minutes` postoji, ali samo u kratkoj
rang-listi od pet igrača. Prva verzija čitala je samo njega i iz 503
igrača izvukla nula, bez ijedne poruke o grešci.

**Minute se pišu s točkom kao razdjelnikom tisućica: "2.700" znači 2700.**
Obično čitanje brojeva iz tog zapisa daje 2 i 700, pa je ispalo da su
najbolji igrači lige odigrali dvije minute. Provjera: 30 kola po 90
minuta je točno 2700, pa taj broj mora izlaziti kod igrača koji su
odigrali sve.

**Broj gledatelja je tekst, ne broj.**
U zapisniku stoji "Nepoznato", prazno ili broj s točkom kao razdjelnikom
tisućica ("1.250"). Ljestvica posjećenosti (`lib/posjecenost.ts`) zato
čita brojeve preko `brojGledatelja` iz `lib/kolo.ts` i preskače sve što
nije veće od nule. Nula znači "nema podatka", ne prazan stadion.
Gledatelji se pripisuju samo domaćinu, jer su došli na njegov stadion.

**Tablica `statistike` ima ograničenje na stupcu `tip`.**
Dopušteni su `tablica`, `strijelci`, `kartoni` i `nastupi`. Kad je scraper
u kolovozu 2026. dobio i nastupe s minutama, `nastupi` nije bio na tom
popisu, pa je baza svaki takav upis odbijala. Nitko to nije primijetio
mjesec dana, jer je greška bila uhvaćena u `try/except`, samo ispisana, a
pokretanje je svejedno završavalo zeleno s porukom "Grešaka: 0". Minute
zato nisu ušle ni za 2025/26.

Popravljeno 25.08.2026. proširenjem ograničenja, a scraper od tada broji
i greške u statistikama te završava neuspjehom kad išta padne, da GitHub
takvo pokretanje označi crveno.

Rupa u prošloj sezoni popunjava se naknadno, zastavicom `--samo-statistike`
uz `--sezona` i `--url` prošlosezonske lige (adrese su u `natjecanja.json`,
odjeljak `prethodne_sezone`). Time se dohvaćaju samo rang-liste, u nekoliko
sekundi, bez diranja utakmica. Za 2025/26 napravljeno je 25.08.2026.:
3. NL Zapad 503 igrača (vrh 2700 minuta, 30 kola po 90) i 4. NL NS Rijeka
431 igrač (vrh oko 2340, 26 kola po 90). Županijske lige tada nisu bile
popunjene, jer ih scraper još nije poznavao; od 27.08.2026. ih poznaje, pa
se isti zahvat može napraviti i za njih. Pouka je općenitija od ovog slučaja: ako
se greška hvata da ne sruši ostatak posla, mora se barem prebrojati i
prijaviti na kraju.

**Naziv i adresa natjecanja na Semaforu znaju biti krivi; ID nije.**
1. ŽNL PGŽ za 2026/27 objavljena je 27.08.2026. pod naslovom "1. ŽNL
SENIORI 25/26" i s adresom koja završava na `-2526`, iako je u podnaslovu
stajalo 2026/2027, a klubovi i raspored bili novosezonski. Provjera koja
to razrješava je ID: sva natjecanja za 25/26 imaju ID oko 100 do 101
milijun, a za 26/27 oko 114 do 115 milijuna. Sporno natjecanje ima
115499925, prošlosezonsko 101555188.

Pouka je ista kao kod pravila o ID-jevima: natjecanje se potvrđuje popisom
klubova i redom veličine ID-ja, nikad nazivom ili slugom. Adresa iz
`natjecanja.json` ne smije se "ispravljati" zato što slug ne odgovara
sezoni.

**Autogol nosi klasu `own_goal`, a "goal" je njezin podniz.**
Strijelci u zapisniku nemaju klub, pa se pripisuju momčadi u čijoj su
postavi; autogol time završi na krivoj strani. Otkriveno 30.08.2026. na
Jadran-Poreč - Nehaj 1:3 (1. kolo 2026/27), gdje su strijelci davali 2:2,
a autogol je bio pogodak Vedrana Radmana u 16. minuti.

Kako HNS to označava, provjereno u stvarnom HTML-u (alat
`alati/zapisnik_html.py`):

```
traka strijelaca:  <div class="event own_goal"><div class="icon" title="Autogol">
uz igrača u postavi:  <li class="own_goal"><div class="icon" title="Autogol">
```

Iz toga slijede dvije zamke, obje su bile aktivne:

- U traci strijelaca provjera je tražila TOČNO klasu `goal`, pa je autogol
  ispadao iz popisa strijelaca.
- U postavi je provjera tražila podniz, a `goal` JEST podniz od `own_goal`,
  pa je autogol ondje prolazio kao običan gol. Zato u
  `odredi_tip_dogadjaja` autogol mora ići PRIJE gola.

Scraper sada autogol prepoznaje sam i zapisuje ga kao `"autogol": true` uz
tog strijelca, te kao tip `autogol` uz igrača u postavi. Prikaz i
`pregled_kola()` takav pogodak pripišu PROTIVNIKU strijelca, označe ga s
(ag) i izbace ga iz ljestvica strijelaca, jer autogol nije zasluga
strijelca. Čuva `test_autogol.py`, pisan po stvarnom HTML-u.

Ručni stupac `utakmice.autogolovi` ostaje kao popravak, ravnopravan
automatskoj oznaci: za utakmice odigrane prije nego je prepoznavanje
dodano, i za slučaj da HNS pogodak nije označio. Scraper ga ne dira, kao
ni `derbi`, `tekst_clanka` i `slika_url`. Upute su u `sql/autogolovi.sql`.

Scraper uspoređuje i zbroj golova po stranama s rezultatom, uzimajući
autogole u obzir, pa ispisuje upozorenje kad se ne slažu
(`provjeri_zbroj_golova`). Upozorenja se broje i ispisuju na kraju, ali NE
ruše pokretanje: podatak s HNS-a je takav kakav je, ovo je znak da
utakmicu treba pogledati. Upravo je ta provjera i otkrila ovaj slučaj.

Zapaženo, ali namjerno neiskorišteno: u traci strijelaca domaći pogodak ima
`div.playerName` PRIJE `div.event`, a gostujući obrnuto. Viđeno na jednom
zapisniku i presentacijske je naravi, pa se klub i dalje određuje po
postavi.

**Termin se zna promijeniti bilo kojeg dana, i to bez najave.**
HNS premještanje utakmice ne objavljuje nigdje; samo tiho prepiše redak
rasporeda. NK Žminj - NK Ližnjan (1. kolo 4. NL NS Rijeka) tako je s
05.09. prebačen na 04.09.2026., a stranica je i dalje pokazivala stari
datum, jer je puni scraper zadnji put išao u ponedjeljak ujutro.

Puni prolaz otvara svaki zapisnik i traje dvadesetak minuta po ligi, pa se
ne može vrtjeti svaki dan. Zato postoji `--samo-raspored`: čita SAMO retke
rasporeda (jedna stranica po ligi, nekoliko sekundi) i osvježava datum,
vrijeme i stadion. Rezultati, postave i rang-liste se ne diraju.
`.github/workflows/termini.yml` to pokreće svaki dan ujutro i
poslijepodne, pa se premještaj uhvati isti dan, bez ručne provjere na
Semaforu.

Promjena termina nije ni greška ni upozorenje, ali se ne smije progutati:
scraper uspoređuje termin s onim u bazi, promjene ispisuje na kraju
(`PROMIJENJENI TERMINI`), a uz `--izvjestaj-promjena` ih zapiše u datoteku
od koje GitHub napravi issue. Time se vidi treba li ispraviti već napisanu
najavu kola.

Dva pravila uz to, oba čuva `test_termini.py`:

- Prazan termin s HNS-a NE briše onaj u bazi. Ako se redak rasporeda
  jednom ne pročita kako treba, bolje je zadržati zadnji poznati termin
  nego stranicu ostaviti bez njega. Ispiše se kao napomena.
- Ručni termin (`datum_rucno`, `vrijeme_rucno`, vidi `sql/termin_rucno.sql`)
  ima prednost pred HNS-om, za slučaj da Semafor zaostaje. Dok se od
  Semafora razlikuje, scraper ga ne dira, nego njegovu vrijednost upisuje
  u `datum` i `vrijeme`, pa stranica ostaje nepromijenjena. Čim HNS upiše
  isti termin, scraper sam obriše ručni unos. To je jedina iznimka od
  pravila da ručne stupce ne dira, i postoji zato što bi zaboravljen ručni
  termin kasnije zaustavio pravu promjenu s HNS-a, bez ijedne poruke.
  Briše se samo kad je jednak onome što HNS pokazuje, pa se ništa ne gubi.

  OD 12.11.2026. OVO VIŠE NE VRIJEDI, i to je zamka: stupce `datum_rucno`
  i `vrijeme_rucno` čitao je ISKLJUČIVO scraper, a stranica čita `datum`
  i `vrijeme`. Bez scrapera upis u ručne stupce ne promijeni ništa na
  stranici i nitko to ne primijeti. Termin se od sada mijenja izravno u
  `datum` i `vrijeme`, poslom "Termin u bazu".

**HNS ne odgovori uvijek iz prve, i to nije naša greška.**
03.09.2026. pala je dnevna "Provjera termina" s porukom
`ReadTimeout: Read timed out (read timeout=15)`, već na prvom dohvatu
stranice lige. Jedan neuspjeli dohvat srušio je cijelo pokretanje, pa su
i ostale tri lige ostale neosvježene, a na e-poštu je stigla obavijest o
grešci koje u našem kodu nije bilo.

Otud dvije stvari:

- `dohvati_stranicu` je jedini put prema Semaforu: čeka 30 sekundi i
  pokušava tri puta, s pauzom 15 pa 45 sekundi. Tek ako ni treći put ne
  uspije, greška ide dalje. Čuva `test_ponavljanje.py`.
- Liga čija se stranica ne može pročitati ispada iz tog prolaza, ali
  ostale se svejedno obrade. Greška se broji i pokretanje na kraju
  svejedno završava crveno, jer podatak stvarno nedostaje.

Lažno crveno je skupo: obavijest koju se nauči preskakati ne vrijedi
ništa. Zato se ponavlja prije nego se prijavi, ali se i dalje prijavljuje.

**HNS ne zakaže samo istekom vremena, nego i greškom 500.**
13.09.2026. u 23:12 palo je večernje zakazano pokretanje s porukom
`500 Server Error: Internal Server Error`, i to na stranicama 3. NL Zapad
i 4. NL NS Rijeka. Petsto znači da se pokvarilo kod njih, ne kod nas.
Obje županijske lige su u istom prolazu prošle uredno, pa je jasno da je
ispad bio kratak i vezan uz te dvije adrese.

Ponavljanje je odradilo svoje: svaka stranica je pokušana tri puta, HNS
je i treći put vratio istu grešku, te dvije lige su preskočene, ostale
obrađene, a pokretanje je završilo crveno. Tako i treba. Ništa nije
izgubljeno, jer je prolaz dva sata ranije prošao do kraja, kao i onaj
sutradan ujutro.

Dvije stvari otud:

- Istek vremena i greška 500 idu kroz ISTI put, jer
  `raise_for_status()` diže `HTTPError`, koji je i sam
  `RequestException`. Ne treba im zasebno hvatanje. Čuva to i
  `test_ponavljanje.py`, koji od 14.09.2026. ima i slučaj s 500.
- PAUZE SU PRODULJENE s 5 i 10 na 15 i 45 sekundi. S prijašnjima je cijelo
  ponavljanje trajalo petnaestak sekundi, pa je zastoj koji potraje minutu
  svejedno rušio pokretanje. Sada se čeka do minute. Cijena je da liga
  koju se ne može dohvatiti oduzme minutu prolaza, i to samo kad HNS
  doista ne radi.

**Zakazani poslovi na GitHubu kasne, redovito jedan do tri sata.**
GitHub cron nije obećanje nego red čekanja: zakazano vrijeme je NAJRANIJE
kad posao može krenuti, a na besplatnim izvođačima se stvarno pokretanje
čeka dok se ne oslobodi mjesto. Nikad ne krene ranije, a zna zakasniti i
puno više od sata.

Izmjereno na našim poslovima, kraj kolovoza i početak rujna 2026.:

```
Scraper HNS Semafor (cron 19:00 UTC)
  29.08. subota    +2 h 28
  30.08. nedjelja  +2 h 46
  02.09. srijeda   +2 h 27
  05.09. subota    +1 h 54
Scraper, ponedjeljak ujutro (cron 06:00 UTC)
  24.08.           +55 min
  31.08.           +6 h 46
Scraper, petak navečer (cron 20:00 UTC)
  04.09.           +2 h 16
Provjera termina (cron 05:00 i 15:00 UTC)
  03.09. do 05.09. +1 h 59 do +4 h 17, na svih šest pokretanja
```

Dakle poslovi se izvršavaju, svi do jednoga, samo kasnije nego što u
datoteci piše. Praktična posljedica: večernji prolaz zakazan u 19:00 UTC
(21:00 po našem) stvarno završi negdje između 22 i 24 sata, pa rezultati
subotnjeg kola nisu na stranici u deset navečer.

Iz toga slijede dva pravila:

- Kad rezultat treba ranije, posao se pokrene ručno (Actions -> "Scraper
  HNS Semafor" -> Run workflow, ili preko API-ja). Ručna pokretanja kreću
  odmah, u sekundi, jer ne idu kroz isti red čekanja. Dva prolaza ne
  smetaju: sve ide preko istog retka u bazi, pa drugi prolaz samo pokupi
  ono što je HNS u međuvremenu dopunio.
- Prazan popis pokretanja NIJE dokaz da posao nije krenuo, nego da još
  nije. Prije nego se traži greška, pogleda se povijest zakazanih
  pokretanja (`event: schedule`) za taj workflow. 05.09.2026. je zaključeno
  da subotnji cron "uopće nije krenuo", a krenuo je 114 minuta kasnije.

DOPUNJENO 14.12.2026.: ZAKAZANO POKRETANJE ZNA I POTPUNO IZOSTATI, ne
samo zakasniti. Podsjetnik zakazan za 09:00 UTC nije krenuo ni nakon
gotovo šest sati, a posao je bio "active" i datoteka na mainu. GitHub
zakazano pokretanje pod opterećenjem smije preskočiti, i o tome ne javi
ništa.

Otud dvije stvari:

- MINUTA 0 JE NAJGORI IZBOR. Gotovo svi na svijetu zakazuju na okrugli
  sat, pa je red čekanja ondje najdulji. Naši podsjetnici od 14.12.2026.
  idu na neokruglu minutu (npr. `37 8 14 12 *`).
- POSAO KOJI OTVARA ISSUE, A NE PREUZIMA KOD, MORA `gh`-u ZADATI
  REPOZITORIJ: `gh issue create --repo "$GITHUB_REPOSITORY"`. Bez toga
  padne s "fatal: not a git repository", jer `gh` inače repozitorij
  čita iz preuzetog koda. Posao "Provjera termina" to nije trebao, jer
  prije ispisa preuzima kod. Oba podsjetnika su 14.12.2026. pala upravo
  na tome, i to je bilo ponavljanje pouke s fotografijama: alat nije bio
  pokrenut od početka do kraja prije nego je predan.
- PODSJETNIK SE PONAVLJA DOK SE NE POTVRDI, nikad jednom. 21.12.2026.
  su se oba podsjetnika za CDN paket uredno pokrenula, Claudeov u 9
  ujutro i GitHubov u 17:59 (cron je kasnio 9 i pol sati), i issue je
  otvoren, a Andrej je poruku svejedno propustio. Jedna poruka koja se
  propusti izgubljena je zauvijek. Zato se od 22.12.2026. posao
  "Podsjetnik: CDN paket" javlja SVAKI DAN, i to kao novi komentar na
  isti issue, pa se prijave ne množe. Gasi se tako da se ISSUE ZATVORI,
  a sam prestaje nakon zadanog datuma. Isto pravilo vrijedi za svaki
  budući podsjetnik: ponavljaj dok korisnik ne napravi ono što treba, i
  neka gašenje bude jedan klik koji on ionako radi.
- ZAKAZANO POKRETANJE NIJE OBEĆANJE. Kad nešto mora stići, ne oslanja se
  samo na cron: ili se postavi više termina, ili se posao pokrene ručno
  (Actions, pa Run workflow), ili se provjeri je li krenuo. Prazan popis
  pokretanja znači ili da još nije, ili da neće uopće.

Riješeno 07.09.2026. tako da se ne pomiče postojeći prolaz, nego se
DODAJE rani. Mjerenjem se pokazalo da su zapisnici na HNS-u gotovi
otprilike sat do sat i pol nakon zadnjeg zvižduka: 05.09. su utakmice
završile oko 19:20, a u 20:19 su svi zapisnici 3. NL i 4. NL bili
potpuni; 06.09. su završile oko 18:50, u 19:44 ih je bilo pet od šest, a
šesti je stigao do 20:24.

Zato sada petkom, subotom, nedjeljom i srijedom idu po dva prolaza. Rani
je zakazan za 17:00 UTC (18:00 petkom, jer se ondje igra kasnije), pa uz
uobičajeno kašnjenje padne između 20 i 22 sata po našem, taman kad su
zapisnici gotovi. Kasni ostaje na 19:00, odnosno 20:00 UTC, kao mreža za
ono što HNS naknadno dopuni.

Pomicanje POSTOJEĆEG crona ranije namjerno nije napravljeno: kašnjenje
nije stalno, pa bi se time riskiralo da jedini prolaz ode prije nego HNS
išta upiše. Ovako najgori ishod ranog prolaza je da ne zatekne ništa
novo, što ne šteti.

Kad se satnica u kasnu jesen pomakne na 13:30, rani prolaz smije ići još
ranije, jer su podaci tada gotovi već oko 16 sati.

Cijena je da se HNS dohvaća dvaput navečer. Zasad je to nekoliko minuta,
jer je odigrano tridesetak utakmica. Kad ih u studenome bude tristotinjak
i prolaz potraje dvadesetak minuta, treba dodati zastavicu koja otvara
samo zapisnike utakmica bez rezultata u bazi, pa da rani prolaz traje
sekunde. Mi smo na Semaforu gosti i to se ne smije zaboraviti.

NAPRAVLJENO 25.09.2026.: `--samo-novi-zapisnici` preskače zapisnike
utakmica koje u bazi već imaju rezultat I obje postave
(`potpuni_zapisnici`). Raspored i rang-liste idu normalno. Workflow je
uključuje SAMO za rane večernje prolaze (uzorci crona u koraku
"Pokreni scraper"); kasni prolaz, ponedjeljak ujutro i ručna pokretanja
ostaju puni, jer HNS zapisnik zna ispraviti i danima kasnije (Babić i
Tomić, 24.09.). Kad se mijenjaju cron retci ranih prolaza, mijenjaju se
i ti uzorci. Čuva `test_samo_novi_zapisnici.py`.


**HNS ne osvježi sve dijelove stranice odjednom, nego dio po dio.**
12.09.2026. navečer, nakon 3. kola 3. NL Zapad, prolaz u 20:08 po našem
zatekao je stranicu natjecanja na pola posla. Tablica poretka bila je
svježa (Lokomotiva 9 bodova, odigrano 3), a golovi i kartoni po igraču
nisu: Ahmed Durmo je stajao na dva gola, iako ih je po zapisnicima imao
četiri, jer je dva zabio baš u tom kolu. Zapisnici svih osam utakmica
bili su pritom potpuni i uredno pročitani.

Ljestvica strijelaca na stranici zato je izgledala zaglavljeno, a
zapravo je vjerno pokazivala ono što je HNS u tom trenutku imao. Potvrda
je i samoprovjera scrapera, koja uspoređuje našu agregaciju sa službenom
rang-listom: javila je da se poklapa, dakle oba HNS-ova mjesta govorila
su isto.

Novi prolaz sutradan ujutro sve je popravio, bez ijedne izmjene u kodu:
Durmo je dobio svoja četiri gola, a lista nastupa narasla je s 331 na
345 igrača. To zadnje je i ključ: nastupi su sinoć izgledali svježi
(netko s tri nastupa i 270 minuta), pa se činilo da su golovi i nastupi
iz istog retka nekako razdvojeni. Nisu. HNS je jednostavno još punio
podatke, pa je dio igrača već imao treće kolo, a dio ne.

Otud tri stvari:

- Kad tablica i rang-liste govore različito, prvo se pogleda SAT. Puni
  zapisnici ne znače da su rang-liste gotove; one zaostaju i sat i više.
- Rang-liste se pri svakom prolazu prepisuju u cijelosti (upsert po
  sezoni, natjecanju i tipu), pa je lijek uvijek isti i besplatan: novo
  pokretanje. Ništa se ne popravlja ručno i ništa se ne mijenja u kodu.
- Ponedjeljak ujutro (cron 06:00 UTC) upravo zato postoji. Ovaj slučaj
  je njegova prva potvrđena korist: da nitko ništa nije dirao, ljestvica
  bi se sama posložila u ponedjeljak.

Lista kartona pritom nije bila u krivu iako je izgledala nepromijenjeno.
Poredak ide po crvenima pa po žutima, a u 3. kolu nije bilo nijednog
crvenog, pa je na vrhu ostao isti igrač. Promjene su bile niže na
listi. Nepromijenjen vrh liste nije dokaz da lista nije osvježena.

DOPUNJENO 15.09.2026.: strijelci i kartoni se od tada ne čekaju od HNS-a
nego se ZBRAJAJU IZ ZAPISNIKA koji su već u bazi. Podatak je cijelo
vrijeme bio kod nas, u postavama, uz svakog igrača i njegove događaje;
nitko ga nije zbrojio. Sada ljestvice budu ažurne u istom trenutku kad i
rezultati, a ne sat i više kasnije.

Kako radi (`ucinci_iz_zapisnika` u `scraper_supabase.py`):

- igrač pripada momčadi u čijoj je POSTAVI, a ime kluba se uzima s retka
  utakmice, dakle isto ono koje stranica već koristi za poveznice
- autogol ne ulazi u golove, ni onaj koji scraper sam prepozna ni onaj iz
  ručnog stupca `utakmice.autogolovi`
- drugi žuti karton broji se kao crveni, a žuti prije njega se od
  24.10.2026. NE broji (članak 24 Disciplinskog pravilnika, vidi "Pravilo
  za žute kartone"). Kočnica zato kod žutih oprašta manjak do broja tako
  izostavljenih žutih (`zuti_uz_iskljucenje`), jer ih HNS na stranici
  natjecanja zna brojati
- vratar koji zabije ima gol. To nije proturječje s pravilom da se vratari
  izbacuju iz strijelaca: ono vrijedi za SASTAVE na stranici natjecanja,
  gdje stupac golova kod vratara znači primljene. U zapisniku gol znači gol.

Lista sa stranice natjecanja nije ukinuta nego ostaje kočnica: ona iz
zapisnika objavljuje se SAMO kad nigdje ne zaostaje za njom
(`zaostaje_za_sluzbenom`). Ispred smije biti, jer HNS kasni; iza ne smije,
jer to znači da nam fali zapisnik. Ispis pokretanja u oba slučaja kaže
odakle je lista koja je otišla na stranicu.

DOPUNJENO 24.09.2026.: kočnica je jednom radila naopako. HNS je nakon
20.09. ispravio zapisnik Medulin 1921 - Cres i gol u 35. minuti s Boška
Babića prepisao na Željka Tomića. Naš zbroj iz zapisnika spustio je
Babića na tri, a stranica natjecanja danima je i dalje pokazivala
četiri, pa je kočnica na stranicu vraćala HNS-ovu zastarjelu listu.
Sada se manjak GOLOVA oprašta kad ga potvrdi sam zapisnik
(`potvrdjeno_zapisnikom`): svaka odigrana utakmica ima postave u bazi,
a traka strijelaca za tog igrača kaže isto što i zbroj iz postava. Prvi
uvjet čuva slučaj kad zapisnik fali, jer tada nestanu i traka i postave
pa bi se slagale u krivom broju. Oprošteni manjak ispisuje se na kraju
pokretanja. Za kartone traka ne postoji, pa ondje kočnica ostaje ista.

DOPUNJENO 11.10.2026.: liste strijelaca i kartona spremaju se CIJELE.
Do tada su se skraćivale na prvih 40 mjesta, a stranica igrača golove i
kartone čita upravo iz tih lista. Igrač s jednim golom ili jednim žutim,
kojih u 3. NL ima preko stotinu, tako je na svojoj stranici imao nulu.
Andrej je to uočio na Marcelu Sudenu (Vinodol), koji je zabio Rudaru, a
stranica je pokazivala 0 golova. Prvi prolaz s cijelim listama spremio
je 97 strijelaca i 172 igrača s kartonima u 3. NL, 56 i 115 u 4. NL, 80
i 94 u 1. ŽNL te 34 i 44 u 2. ŽNL. Stranica lige i dalje pokazuje samo
vrh liste, uz gumb za cijelu.

Tablica poretka i nastupi se i dalje SAMO scrapaju: tablica zbog kaznenih
bodova, nastupi zato što zapisnik ne kaže koliko je tko bio na terenu.

Zbog toga je rang-liste u prolazu trebalo pomaknuti IZA zapisnika. Prije
su išle prve, pa bi se sada slagale od jučerašnjeg stanja i kolo pročitano
maloprije ušlo bi tek u sljedeći prolaz. Čuva `test_rang_liste_iz_zapisnika.py`.

DOPUNJENO 19.09.2026.: isto se dogodilo i LJESTVICI, ne samo rang-listama.
Nakon 5. kola 3. NL Zapad prolaz u 19:10 po našem, dakle odmah nakon
zadnjeg zvižduka, zatekao je tablicu u kojoj je peto kolo bilo upisano za
šest klubova koji su igrali, a za osam nije. Zapisnici svih sedam utakmica
bili su pritom potpuni i uredno pročitani.

Provjera se radi klub po klub, usporedbom broja odigranih utakmica i
golova sa zbrojem stvarnih rezultata:

```
ukljucuje 5. kolo:      Pomorac, Pazinka, Krk, Rudar, Halubjan, Naprijed
pokazuje stanje po 4.:  Kraljevica, Nehaj, Omišalj, Jadran-Poreč,
                        Buje, Rovinj, Crikvenica, Vinodol
nisu ni igrali:         Lokomotiva, Banjole
```

Tablica se scrapa i ne računa, zbog kaznenih bodova, pa je takva
polovična ušla u bazu i takva se prikazala na stranici lige. Lijek je isti
kao i za rang-liste i jednako je besplatan: novo pokretanje scrapera. Ne
dira se ni kod ni podatak ručno.

Praktična pouka je za pisanje članaka: BROJKE ZA PREGLED KOLA NE PREPISUJU
SE S LJESTVICE dok se ne provjeri da svi klubovi koji su igrali imaju isti
broj odigranih utakmica. Bodovi, gol razlika i pomaci računaju se iz
rezultata, što je aritmetika nad podacima koji su u bazi, a ne procjena.
Račun se provjerava tako da se izračuna i stanje nakon prethodnog kola i
usporedi s onim što je pisalo u najavi tog kola. Za 5. kolo je to dalo
Lokomotiva 12, Kraljevica 10, Pomorac 9, točno kao u najavi.

Otud i pravilo kad se objavljuje: pregled kola se ne objavljuje s prvog
prolaza nakon utakmica, nego se prije objave pokrene scraper još jednom i
pogleda ima li ljestvica sve klubove na istom broju kola.

DOPUNJENO 17.10.2026., na Andrejevu uputu: ako se tablica ni nakon drugog
prolaza nije poravnala, OBJAVA SE NE ČEKA. Ljestvica se izračuna iz
rezultata i članak ide van. Tablica se sama posloži sljedećim prolazom, a
stranica lige ionako pokazuje službenu.

PROMIJENJENO 24.10.2026., na Andrejev izričit zahtjev: u tekstu se NIKAD
ne piše da je ljestvica izračunata iz rezultata ni da službenoj tablici
HNS-a nešto fali. Čitatelja to ne zanima, kao ni naša baza. Ljestvica se
i dalje računa iz rezultata kad HNS kasni, ali se o tome šuti.

Povod je 7. kolo 4. NL: susret Funtane i Smoljanaca počeo je u 17:30, sat
i pol iza ostalih, pa je u prvom čitanju zapisnik bio upisan, a tablica
nije imala tu utakmicu. Sve ostalo se poklapalo klub po klub. Drugi prolaz
ju je poravnao, ali pravilo od sada vrijedi i kad se ne poravna.


**Događaj bez minute je događaj, a scraper ga je bacao.**
Prvo pokretanje s rang-listama iz zapisnika, 15.09.2026., pokazalo je da
strijelci prolaze u sve četiri lige, a kartoni u tri padaju natrag na
listu sa Semafora. Razlika je svaki put bila jedan žuti karton: Doni
Tanković i Ivan Rojnić (Pazinka), Admir Haznadar (Otočac) i Bakir Delić
(Rikard Benčić).

Uzrok se nije pogađao nego pogledao, alatom `dijagnostika_kartoni.py`
(ručni posao "Dijagnostika kartona" na GitHubu, uz kvačicu za sirovi
HTML). Karton je u zapisniku bio, ali bez minute:

```
<div class="matchEvents"><ul class="events">
  <li class="yellow"><div class="icon" title="Žuti karton"></div></li>
</ul></div>
```

Kod Haznadara je u istom bloku izmjena imala minutu, a karton nije, pa se
vidi da minuta fali samo pojedinom događaju, ne cijelom zapisniku.

Scraper je takav redak PRESKAKAO, jer je minuta bila uvjet za upis
(`if not m: continue`). Događaj je time tiho nestajao: nije ga bilo ni u
postavi na stranici utakmice, ni na stranici igrača, ni u zbroju kartona.
Sada se upisuje s praznom minutom, a prikaz tada ispiše samo ikonu.

Tri stvari uz to:

- Isto je vrijedilo i za traku strijelaca, pa je i ondje maknut uvjet.
- Nadopuna strijelaca iz postave uspoređivala je po minuti. Gol koji u
  traci ima minutu, a u postavi je bez nje, tako bi ušao dvaput. Kad
  minute nema, uspoređuje se BROJ pogodaka igrača, ne minuta. Ista
  zamka i isti popravak su i u `components/Postava.tsx`, gdje je
  sigurnosna mreža dopisivala drugu loptu.
- Kad tip događaja nije prepoznat, a minute nema, ne pogađa se ništa:
  provjera preko liste strijelaca bez minute nema po čemu raditi.

Pouka je ista kao kod autogola: kad se dva izvora ne slažu, gleda se
stvarni HTML, ne pretpostavka. I ovdje je kočnica napravila svoje, jer se
kriva lista nije objavila. Čuva `test_dogadjaj_bez_minute.py`, pisan po
stvarnom HTML-u s ta dva zapisnika.


**HNS zna odgovoriti uredno, a vratiti nepotpunu stranicu.**
23. i 24.09.2026. HNS je u više navrata vraćao stranice natjecanja bez
rasporeda i bez ljestvice, pa i zapisnike bez rezultata i postava. Nije
bilo ni isteka vremena ni greške 500, pa ponavljanje iz
`dohvati_stranicu` nije ni krenulo. Scraper je to čitao kao "nema
ničega" i svaki put završio zeleno, s porukom "Grešaka: 0":

- 23.09. navečer, provjera termina: nije osvježila ništa, a izgledalo je
  kao da promjena termina nema.
- 24.09. navečer, dva ručna puna prolaza: u bazu je upisana PRAZNA
  ljestvica i prazni nastupi, prvi put za sve četiri lige, drugi put za
  tri. Uz to su tri zapisnika 3. kola 4. NL NS Rijeka (Borac - Ližnjan,
  Klana - Funtana, Žminj - Smoljanci Sloboda) stigla bez rezultata i
  postava. Rezultat je preživio, jer se prazan ne šalje, ali postave i
  strijelci otišli su u bazu kao prazni popisi.

Popravljeno istog dana, na dva mjesta:

- `dohvati_potpunu_stranicu`: stranica natjecanja bez rasporeda, odnosno
  bez ljestvice, tretira se kao neodgovor. Pokuša se još dvaput, s istim
  pauzama (15 i 45 s), a ako ni treći put nije cijela, diže se greška.
  Liga ispada iz prolaza, NIŠTA se ne upisuje i pokretanje je crveno.
  Zadnji dobri podaci ostaju u bazi.
- `bez_praznog_kad_nema_rezultata`: kad zapisnik nema rezultata, ne šalje
  se nijedan PRAZAN stupac zapisnika (strijelci, postave, suci,
  gledatelji). Ono što jest pročitano ide normalno, pa postava upisana
  prije kraja utakmice i dalje stiže na stranicu. Zapisnik S rezultatom
  šalje se cijeli, jer 0:0 stvarno nema strijelaca.

Čuva `test_nepotpuna_stranica.py`. Šteta se popravlja jednim uspješnim
punim prolazom, jer se ljestvica, nastupi i zapisnici prepisuju svaki put.

Pouka je ista kao kod statistika koje baza odbija: prazno nije isto što i
"nema podatka". Kad izvor koji uvijek nešto ima odjednom nema ništa, to je
kvar izvora, a ne vijest, i ne smije prepisati ono što već znamo.

Uz to, nikad ne pokretati scraper više puta zaredom dok HNS šteka: svaki
prolaz sa starim kodom radio je novu štetu. Prvo zaštita, pa pokretanje.

**Ime upotrijebljeno dvaput za dvije stvari ruši scraper tek u pogonu.**
02.09.2026. pao je posao "Provjera termina" s porukom
`TypeError: 'str' object is not callable`. U petlji po utakmicama stajala
je varijabla `opis_utakmice`, isto kao funkcija dodana iznad, pa je od tog
retka to ime značilo tekst.

Testovi to nisu mogli uhvatiti: pozivaju funkciju izravno, a u suhom testu
nema veze prema bazi, pa se do spornog retka ni ne dođe. Pyflakes je to
javljao kao `redefinition of unused 'opis_utakmice' from line 690`.

Zato postoji `.github/workflows/provjere.yml`: na svaki push i pull request
pokrene pyflakes nad svim Python datotekama i one testove koji ne diraju
internet ni bazu. Verzija pyflakesa je zakovana, da novo izdanje ne
pocrveni posao samo od sebe. Testovi koji dohvaćaju Semafor
(`test_raspored.py`, `test_tablica.py`, `scraper_test.py`,
`dijagnostika_*.py`) namjerno nisu ondje: padali bi kad god HNS ne
odgovori, a to nije greška u našem kodu.

**Klub zna napustiti natjecanje, a scraper zna samo dodavati.**
NK Novalja je 02.09.2026., dan prije 1. kola, napustila 4. NL NS Rijeka.
HNS je i dalje pokazivao cijeli raspored s njom, uključujući NK Otočac -
NK Novalja u 1. kolu, pa bi stranica najavljivala susret koji se neće
odigrati.

Dublji problem je što upsert samo dodaje i mijenja. Kad HNS te utakmice
makne, u bazi bi ostale zauvijek, a kad presloži parove za ligu s jednim
klubom manje, uz nove bi se prikazivali i svi stari.

Odatle dvije stvari u `scraper_supabase.py`:

- `KLUBOVI_IZVAN_NATJECANJA`: popis odustalih klubova po natjecanju i
  sezoni. Scraper njihove utakmice preskače pri čitanju rasporeda i briše
  im retke iz baze, ali SAMO one bez rezultata. Odigrana utakmica se
  dogodila i njezin zapisnik ostaje. Ako se odluka o odustajanju pokaže
  netočnom, dovoljno je maknuti stavku s popisa: dok HNS te utakmice
  pokazuje, vratit će se same.
- `nestale_s_rasporeda`: utakmice koje su u bazi, a HNS ih na rasporedu
  više ne pokazuje, ispisuju se na kraju (`NA RASPOREDU IH VIŠE NEMA`) i
  ulaze u dnevnu obavijest. NIŠTA se ne briše samo od sebe, jer bi jedno
  loše pročitano čitanje stranice obrisalo cijelu ligu. Uspoređuju se samo
  kola koja su u tom prolazu stvarno pročitana, pa uz `--kolo` ostala kola
  ne ispadnu nestala. Kad se u prijavi vidi da im u bazi doista nije
  mjesto, briše ih `--obrisi-nestale`, i to samo one bez rezultata. U
  poslu "Provjera termina" to je kvačica pri ručnom pokretanju; dnevna
  pokretanja nikad ne brišu.

Prva takva prijava, 02.09.2026., pokazala je i staru zamku: HNS je u
1. kolu 4. NL NS Rijeka jednom pokazivao NK Medulin 1921 - NK Smoljanci
Sloboda, pa par okrenuo. Kako domaćin i gost ulaze u ključ za upsert,
okrenuti par se upisao kao NOVA utakmica, a stara je ostala kao duh. Zato
je važno da se nestale utakmice uopće prijavljuju: bez toga se to vidi tek
kao kolo s previše utakmica.

Popis klubova stoji i u `natjecanja.json`, u polju
`klubovi_izvan_natjecanja`. Čuva `test_odustali_klub.py`.

Ljestvica se ne dira: ona se scrapa s HNS-a i pokazivat će odustali klub
dok ga HNS ne makne. To je službena tablica, njezin sadržaj nije naša
procjena.

**Klub igrača se čita iz bloka kluba, ne iz najbliže poveznice.**
05.09.2026. Andrej je javio da na listama strijelaca i kartona ispod
igrača stoje krivi klubovi: Karlu Josipoviću je pisalo da igra za
Halubjan, a igra za Lokomotivu, dok su strijelci Ližnjana bili upisani kao
igrači Otočca. Usporedba sa Semaforom potvrdila je da je greška naša.

Uzrok je pravilo kojim se klub uzimao kao najbliža PRETHODNA poveznica
kluba u dokumentu. U sekciji "Klubovi u natjecanju" svaki klub ima svoj
blok u kojem prvo stoji popis NJEGOVIH utakmica, pa tek onda sastav, tako
da je najbliža poveznica zapravo protivnik iz posljednje utakmice tog
kluba. Lokomotivi je posljednja Lokomotiva - Halubjan, Ližnjanu
Ližnjan - Otočac. Zato je pogađalo otprilike svaki drugi klub: kad je
klub u posljednjoj utakmici gost, ime je slučajno ispalo točno.

Prava struktura, provjerena alatom `dijagnostika_klub_igraca.py`:

```
<div class="block w1280 clubs_in_competition">
  <li class="active" data-id="1507">NK Banjole</li>   kartice klubova
  <li data-id="2334">NK Buje</li>
  <div class="club_competition_details" data-id="1507">  blok jednog kluba
      popis njegovih utakmica, pa sastav
```

Klub se zato od sada čita iz bloka u kojem redak sastava stoji: `data-id`
bloka se preko kartica preslika u ime kluba (`klub_igraca`). Ako kartice
jednom nestanu, rezerva je redak utakmice unutar istog bloka, onaj čiji se
`data-id` poklapa s blokovim. Kad se klub ne može utvrditi, upisuje se
prazno, nikad pogađanje, a pokretanje to prijavi kao upozorenje. Čuva
`test_klub_igraca.py`, pisan po stvarnom HTML-u.

Podaci se ispravljaju sami: rang-liste se pri svakom prolazu prepisuju
(upsert po sezoni, natjecanju i tipu), pa je dovoljno jedno pokretanje
scrapera, i to `--samo-statistike`, bez diranja utakmica.

**Funkcija u bazi ne prati datoteku u repozitoriju sama od sebe.**
06.09.2026. ispis `public.pregled_kola()` pokazao je da su na Rab -
Vihor (B) 4:2 strijelci dali 3:3, uz Radićev pogodak upisan kao običan
gol Vihora. Iz toga je zaključeno da je posrijedi neoznačen autogol, kao
kod Radmana i Vrhovca, i napisan je ručni unos u stupac `autogolovi`.

Provjera stvarnog retka u bazi pokazala je da je zaključak bio kriv:
pogodak je već nosio oznaku `"autogol": true`, koju je scraper sam
prepoznao iz klase `own_goal`. Zato ni `provjeri_zbroj_golova` nije ništa
javio, i to s pravom: uz tu oznaku zbroj je bio točno 4:2. Scraper i
stranica bili su ispravni cijelo vrijeme.

Krivo je bilo posredovanje: `sql/pregled_kola.sql` je od kolovoza 2026.
naučen čitati i tu automatsku oznaku, ali datoteka nakon te izmjene nije
ponovno pokrenuta u Supabaseu, pa je ondje i dalje živjela starija
verzija koja poznaje samo ručni stupac. Isto vrijedi i za `najava_kola()`
i sve druge funkcije: izmjena u repozitoriju NIJE izmjena u bazi dok se
datoteka ne pokrene.

Otud dva pravila:

- Kad se `sql/*.sql` s definicijom funkcije promijeni, u istoj poruci
  Andreju piše da je treba ponovno pokrenuti. Inače ispis izgleda
  vjerodostojno, a zaostaje.
- Kad ispis funkcije i ponašanje scrapera govore različito, prvo se
  pogleda REDAK U BAZI, pa tek onda mijenja kod. Da je to napravljeno
  odmah, ne bi nastao suvišan ručni unos autogola.

Zbog istog povoda je `provjeri_zbroj_golova` dobila drugu razinu: kad
zapisnik nema postave, ne zna se kojoj strani koji pogodak pripada, ali
se zna koliko ih ukupno mora biti, pa se uspoređuje broj strijelaca sa
zbrojem golova iz rezultata. Tako se hvata gol koji u zapisniku fali ili
je upisan dvaput. Krivu podjelu po momčadima ta razina ne može uhvatiti,
i to je namjerno rečeno naglas, da se ne stekne dojam veće zaštite nego
što postoji. Prazan popis strijelaca i dalje ne okida uzbunu, jer
utakmica predana bez borbe ima rezultat, a nema strijelaca. Čuva
`test_zbroj_bez_postava.py`.

Uz taj popravak dotjerana je i samoprovjera strijelaca. Uspoređivala je
prva tri mjesta u NIZU, pa je javljala "NE POKLAPA SE" i kad su imena i
brojke bili isti, samo drugim redom (Durmo, Josipović, Mijić prema Durmo,
Mijić, Josipović, sva trojica s po dva gola). Sada se gleda broj golova PO
IGRAČU, za svakog sa službene liste, pa poredak i duljina naše liste ne
okidaju uzbunu, a krivo zbrojen gol ili igrač koji je ispao i dalje se
prijavljuju. Vrijedi isto pravilo kao kod ponavljanja prema HNS-u: lažna
uzbuna je skupa jednako kao propuštena. Čuva `test_provjera_strijelaca.py`.

**HNS je u blok ljestvice dodao i domaću ljestvicu.** Od 02.11.2026. iza
ukupne ljestvice u istom bloku (`div.competition_table`) stoji i
ljestvica domaćih utakmica, s istim klubovima od prvog mjesta. Scraper je
čitao sve retke, pa je 02.11. upisao 32 kluba za 3. NL Zapad, 28 za 4. NL
i 1. ŽNL te 12 za 2. ŽNL, a stranica lige prikazivala je tablicu dvaput:
nakon zadnjeg mjesta opet je išlo 1. Andrej je to javio 04.11. sa
snimkom zaslona 2. ŽNL. Sada `parsiraj_tablicu_lige` čita do prvog kluba
koji se ponovi, dakle samo ukupnu. Čuva `test_tablica_dvostruka.py`.
Pouka: broj klubova u ispisu ("tablica=32 klubova") odmah pokazuje da je
nešto krivo, jer liga ima stalan broj klubova.

Zato od 04.11.2026. postoji i KOČNICA (`provjeri_tablicu`): ljestvica u
kojoj se klub ponavlja ili u kojoj broj klubova nije onaj iz
`natjecanja.json` (popis `klubovi` plus `klubovi_izvan_natjecanja`, jer
HNS odustalu Novalju i dalje drži u tablici) NE UPISUJE SE. Diže se
greška prije ijednog upisa te lige, u bazi ostaju zadnji dobri podaci, a
pokretanje završi crveno i stigne e-pošta. Kad klub uđe ili izađe iz lige
usred sezone, popis u `natjecanja.json` se mora ispraviti, inače kočnica
zaustavi ljestvicu te lige. Broj se provjerava samo za
tekuću sezonu i adresu iz `natjecanja.json`; uz `--sezona` ili drugi
`--url` (prošla sezona, suhi test) provjerava se samo ponavljanje. Prva
verzija toga nije imala, pa je pao `test_suhi_test.py`, koji glumi
"3. NL Zapad" s tri kluba.

**Tablica poretka se scrapa, ne računa.**
Službena tablica već uključuje kaznene bodove (npr. "NK Crikvenica (-3)").
Vlastiti izračun bi bio kriv.

**Stranica natjecanja ima i sekciju "Klubovi u natjecanju"** u kojoj svaki
klub ima svoj popis utakmica BEZ naslova kola. Parsiranje rasporeda mora
stati na naslovu "Ljestvica" / "Statistika" / "Klubovi u natjecanju", inače
nastaju duplikati s krivim kolom.

Ovo se jednom već dogodilo, u kolovozu 2026.: prekida nije bilo, pa je 15.
kolo 3. NL imalo 120 redaka umjesto 8 (dvojnicima se pripisivalo zadnje
viđeno kolo, a datum je ostajao točan). Otkriveno je tek preko trake
"Sljedeće kolo" na naslovnici, koja grupira po datumu i pokazivala je 16
utakmica umjesto 8. Prekid sada čuva `test_kraj_rasporeda.py`; pokreni ga
kad god dirneš parsiranje rasporeda.

Popravak je potvrđen 24.08.2026.: nakon prvog vikenda sa scraperom koji
poštuje prekid, upit po kolima vratio je točno 8 redaka po kolu za 3. NL
Zapad i 7 za 4. NL NS Rijeka. Dvojnici više ne nastaju.

Zaštita od duplikata u scraperu ide po ključu (kolo, domaćin, gost), i to
namjerno ne po samo (domaćin, gost): male županijske lige znaju se igrati
trokružno, pa isti par ondje dvaput ima istog domaćina.

**Neodigrane utakmice nemaju poveznicu na zapisnik** — na mjestu rezultata
stoji samo `- : -`. Raspored se zato čita s retka na stranici lige.

**Utakmica se prepoznaje po ligi + sezoni + kolu + klubovima, ne po
`hns_url`.** Neodigrane utakmice nemaju adresu zapisnika, pa bi upsert po
`hns_url` napravio duplikat čim utakmica dobije zapisnik. Zato se domaćin
i gost UVIJEK uzimaju s retka rasporeda, i onda kad zapisnik postoji —
naziv kluba u naslovu zapisnika zna se sitno razlikovati, a to bi razbilo
ključ i redak bi se udvostručio umjesto nadopunio.

**Poruka "predana bez borbe" smije se prikazati samo kad utakmica IMA
rezultat, a nema zapisnik.** Prije se prikazivala za sve bez detalja, pa bi
je od uvođenja rasporeda dobila svaka buduća utakmica.

**Na stranici lige zadano kolo je zadnje ODIGRANO, ne zadnje u nizu.**
Otkad raspored ide do kraja polusezone, "zadnje kolo" je ono iz studenoga
i stranica bi se otvarala prazna.

**Performanse dolaze od sužavanja upita, ne od keširanja.**
Naslovnica je nekad dohvaćala `select("*")` bez limita (~4,4 MB po otvaranju,
uključujući postave koje ne prikazuje). Sad dohvaća samo potrebne stupce
(~100 KB), a stranica lige samo prikazano kolo. `revalidate = 300`.

**Bočni stupac se renderira na poslužitelju.** Prije se dohvaćao u pregledniku
preko `useEffect` i vidno je "uskakao" nakon učitavanja.

**Postavke veze na bazu provjeravaju se pri gradnji, u `lib/supabase.ts`.**
U kolovozu 2026., dok se postavljala domena, `NEXT_PUBLIC_SUPABASE_URL` u
Vercelu je greškom prepisan adresom same stranice. Build je prošao, objava
je uspjela, a stranica je ostala prazna: upiti su išli na
lokalarena.com/rest/v1/... i vraćali njezinu 404 stranicu, koju kod uhvati
kao grešku i vrati prazan popis. Izgledalo je kao da su podaci nestali, a
bili su netaknuti.

Zato kriva adresa, ključ koji ne izgleda kao ključ i service_role ključ u
javnoj varijabli sada ruše build. Vercel u tom slučaju ostavlja zadnju
ispravnu verziju na zraku. Adresa stranice ide u `NEXT_PUBLIC_SITE_URL`,
nikad u `NEXT_PUBLIC_SUPABASE_URL`.

DOPUNJENO 10.10.2026.: upravo zbog te provjere `npm run build` NE MOŽE
proći do kraja u Claudeovoj sesiji u oblaku. Tamo nema datoteke
`.env.local`, pa gradnja stane na koraku "Collecting page data" s
porukom da `NEXT_PUBLIC_SUPABASE_URL` nije postavljen. To nije greška u
kodu i ne znači da nešto ne radi.

Zato se u takvoj sesiji čita ISPIS, ne samo zadnji redak:

- "Compiled successfully" i "Finished TypeScript" znače da je prošlo ono
  zbog čega pravilo 3 i postoji, dakle greške tipova.
- Pad na "Collecting page data" uz tu poruku je nedostatak adrese baze u
  tom spremniku, ne naša greška.
- Kad gradnja padne IZNAD tih dvaju redaka, to je prava greška i ne smije
  se gurati dalje.

Isto tako se ne piše "build je prošao" kad je prošla samo prva polovica.
Pravo mjerilo je gradnja na Vercelu, koja ima prave vrijednosti.

**Fotografija se ne prilagođava stranici, stranica se prilagođava njoj.**
Fotografije uz članke stižu s mobitela, u svakom omjeru, najčešće
uspravne. Prije 05.09.2026. slika se u članku prikazivala cijela, u svom
omjeru, pa je uspravna zauzimala gotovo cijeli ekran, a na kartici je bila
odrezana na 16:9 iz sredine, često baš preko onoga što je važno. Andrej je
zbog toga svaku fotografiju morao rezati prije učitavanja.

Od tada slika u članku ide u okvir stalnog omjera 3:2, s rezanjem viška
(`object-cover`), kao što je na kartici već bilo 16:9. Znači svejedno je u
kojem se formatu fotografija učita: stranica je sama uklopi i nijedna ne
može zauzeti pola ekrana ni razbiti red kartica.

Reže se iz sredine, a kad je važno ono gore ili dolje, okomiti kadar se
pomiče stupcem `clanci.slika_kadar` ("vrh", "sredina", "dno" ili broj 0 do
100). Isti kadar vrijedi i u članku i na kartici, pa se namjesti jednom.
Računa ga `lib/slike.ts`, upute su u `sql/slika_kadar.sql`.

Alat `alati/izrezi_sliku.py` i posao "Izreži sliku" time postaju
neobavezni. Korisni su i dalje, kad se želi točno odabrani kadar ili
manja datoteka, ali stranica bez njih izgleda uredno.

**Fotografija ide na stranicu jednim potezom, ne kroz dashboard.**
Do 07.09.2026. je uz svaku fotografiju išlo: otvori Supabase na
računalu, Storage, spremnik clanci, učitaj, kopiraj adresu, zalijepi u
SQL, pokreni SQL. Andrej objavljuje petkom, subotom i nedjeljom navečer,
često s mobitela, pa je to bilo predugo i tražilo računalo.

Sada to radi posao "Fotografija za članak"
(`.github/workflows/fotografija.yml`, alat `alati/fotografija.py`):
skine fotografiju s adrese, uspravi je, smanji na širinu 1600 i do
300 KB, učita u Storage pod `godina/mjesec/slug.jpg` i, ako je zadan
slug, odmah upiše `slika_url`, `slika_opis`, `slika_potpis` i
`slika_kadar` u članak.

Adresa fotografije s mobitela dobiva se preko GitHuba: Issues, New
issue, fotografija se povuče u polje za tekst, GitHub je odmah učita i
ubaci cijeli redak oblika `![ime](https://github.com/user-attachments/
assets/...)`, a obrazac se zatvori bez otvaranja prijave. Repozitorij je
javan, pa je ta poveznica javno dohvatljiva i posao je može skinuti.

PRIJAVA SE MORA OTVORITI, gumbom Create. Dok nije otvorena, fotografija
je nacrt vidljiv samo onome tko je učitava, a poslu vraća 404. Najlakše
je nakon otvaranja desnom tipkom kliknuti na sliku i odabrati "Kopiraj
adresu slike"; prima se i cijeli redak `<img ... />`.

Prvi dan, 07.09.2026., alat je pao četiri puta zaredom, i svaki put iz
drugog razloga: dva znaka s kraja adrese završila su na početku pri
označavanju mišem; GitHub ubacuje HTML oznaku bez navodnika, ne markdown
redak; prijava nije bila otvorena pa je adresa vraćala 404; zalijepljena
je adresa STRANICE prijave umjesto adrese slike.

Zajednička pouka nije o korisniku nego o alatu: svaka uputa koja traži
da se mišem pogodi točan komad teksta je poziv na grešku. Zato
`procisti_adresu` prihvaća što god je zalijepljeno i iz toga izvuče prvu
adresu, a kad je nema, poruka kaže što se očekivalo, umjesto dotadašnjeg
`No connection adapters were found`.

Druga pouka je o redoslijedu rada: alat je bio pušten u upotrebu a da
nijednom nije pokrenut od početka do kraja. Testovi su pokrivali dijelove,
ali nijedan nije mogao dodirnuti Storage, pa su greške izlazile jedna po
jedna, i to preko korisnika. Kad se gradi ovakav lanac, prvo pokretanje
radi se sa svoje grane i svojim podacima, pa tek onda predaje.

Dvije stvari koje su se pokazale bitnima:

- EXIF ORIJENTACIJA. Mobitel bočno snimljenu fotografiju sprema uspravno
  uz oznaku "zakreni pri prikazu". Alat koji tu oznaku ne poštuje dobije
  sliku položenu na stranu, pa `pripremi` radi `ImageOps.exif_transpose`.
- IME DATOTEKE. Nastavak se skida PRIJE čišćenja imena, inače točka iz
  ".jpg" postane spojnica i ime završi kao "...-jpg.jpg". To je uhvatio
  test pri prvom pokretanju, prije nego je alat ijednom upotrijebljen.
- SMANJIVANJE IDE PO DUŽOJ STRANICI, ne po širini. Uspravna fotografija
  1500x2000 ima širinu ispod granice od 1600, pa je s pravilom po širini
  prolazila nesmanjena i završavala na 322 KB, iznad ograničenja.
- STORAGE TRAŽI OBA ZAGLAVLJA s ključem, `apikey` i `Authorization`. Bez
  prvog odgovara s 403 "Invalid Compact JWS", što zvuči kao da je ključ
  neispravan, a zapravo fali zaglavlje.

Rezanje se i dalje ne radi unaprijed: stranica sama uklopi sliku, a
`slika_kadar` govori koji se dio po visini zadrži. Čuva
`test_fotografija.py`, koji slike stvara u memoriji, bez interneta.

**Članak ide u bazu bez Supabasea i bez laptopa.** Do 02.10.2026.
svaki se članak upisivao kroz SQL Editor u Supabaseu. Na mobitelu se
dugačak SQL teško točno kopira, a Andrej preglede kola često radi kad
nije doma (prvi povod: svadba u subotu 03.10.).

Sada Claude članak piše u datoteku `clanci/<slug>.txt` (zaglavlje
"ključ: vrijednost", redak `---`, pa tekst), spremi je na main i sam
pokrene posao "Članak u bazu" (`.github/workflows/clanak.yml`, alat
`alati/clanak_u_bazu.py`). Andrej u razgovoru kaže "objavi" i Claude
pokrene radnju `objavi`. Ispravak se radi izmjenom datoteke i novim
`upis`. Pravila alata, čuva ih `test_clanak_u_bazu.py`:

- novi članak ulazi NEOBJAVLJEN, a ispravak postojećeg ne dira
  objavljenost ni datum objave
- objava neobjavljenog članka upisuje TRENUTAK OBJAVE kao datum objave
  (od 11.10.2026.); prije je ostajao trenutak prvog upisa, pa je članak
  koji je čekao odobrenje na kartici i u RSS feedu izgledao starije.
  Ponovna objava već objavljenog i skidanje datum ne diraju
- datoteka s dugom ili srednjom crtom se ne upisuje (pravilo 6)
- slug u datoteci mora biti jednak imenu datoteke
- objavljeni članak se ne briše; prvo `skini`

Isproban je od početka do kraja na pravoj bazi prije predaje (upis,
ispravak, skidanje, brisanje probnog neobjavljenog članka), po pouci s
fotografijama. Posao ne pokreće gradnju na Vercelu, jer `clanci/` i
`alati/` nisu na popisu u `vercel-preskoci-build.sh`. Workflow mora
biti na mainu da bi se uopće dao pokrenuti; datoteka članka mora biti
na grani s koje se pokreće.

DOPUNJENO 04.10.2026.: isti posao upisuje i SAŽETAK UZ ZAPISNIK
(`utakmice.tekst_clanka`) i oznaku derbija. Datoteka tada umjesto sluga
ima ključ utakmice (natjecanje, sezona, kolo, domacin, gost, s imenima
klubova točno kako stoje u bazi) i neobavezno `derbi: da`. Sažetak nema
oznaku objave, pa se vidi čim je upisan; zato se upisuje tek kad ga
Andrej odobri. Utakmica koja se ne nađe jednoznačno javlja grešku,
umjesto da se tiho ne upiše ništa. Primjer je
`clanci/sazetak-mune-lovran-5-kolo-1-znl-2627.txt`.

DOPUNJENO 08.10.2026.: derbi kola označava se PRIJE utakmice, a sažetak
se piše poslije. Zato datoteka sažetka smije imati samo `derbi: da` i
ništa ispod crte; tada posao dira samo oznaku derbija (`skini` je makne),
a sažetak ostaje kakav jest. Poslije utakmice se u ISTU datoteku dopiše
tekst i pokrene novi `upis`. Primjer je
`clanci/sazetak-pomorac-krk-8-kolo-3-nl-2627.txt`.

Blok "Derbiji vikenda" u lijevom stupcu naslovnice od 09.10.2026.
pokazuje po ligi SAMO derbije iz najnovijeg kola s derbijem, i to dok
to kolo nije starije od zadnjeg odigranog (`derbijiLige` u
`lib/kolo.ts`). Prije je skupljao sve derbije sezone. Oznaka u bazi se
pritom ne dira: stranica utakmice i lige i dalje pokazuju derbi.

SQL datoteke u `sql/` i dalje vrijede za funkcije i jednokratne zahvate,
a SQL Editor ostaje rezerva i za članke i za sažetke.

**Za objavu na Facebooku s opisom i označavanjem ne koristi se naš gumb.**
03.09.2026. najava 1. kola 4. NL nije se dala objaviti: Facebookov
prozorčić ostao je na vrtećem krugu desetak minuta. Članak se pritom
uredno otvarao u anonimnom prozoru, a Facebookov alat za provjeru
(`developers.facebook.com/tools/debug/`) javljao je samo da nedostaje
`fb:app_id`. Ta oznaka služi aplikacijama koje koriste Facebook prijavu i
statistiku, za dijeljenje ne treba i nije bila uzrok.

Gumb u `components/Dijeljenje.tsx` šalje najjednostavniji mogući oblik,
samo adresu (`sharer.php?u=...`), i s naše strane nema se što zaglaviti.
Zaglavio se Facebookov skraćeni uređivač: u njemu je pisan opis i označen
klub, a označavanje ondje zna ostati na vrtećem krugu. Objava izravno s
Facebooka prošla je iz prve.

Pravilo je otud: naš gumb služi za brzo dijeljenje bez opisa. Kad objava
ima tekst ili označene klubove, ide se u pravi uređivač na Facebooku:
zalijepi se adresa, pričeka pregled sa slikom, obriše zalijepljeni tekst
adrese, pa se piše opis i označava.

Druga zamka je Facebookovo pamćenje. Neobjavljen članak stranica ne
prikazuje (RLS pušta samo `objavljen = true`), pa adresa vraća "nije
pronađeno". Ako Facebook stranicu pročita u tom trenutku, to zapamti i
kasnija objava ne pomaže sama od sebe. Rješenje je gumb "Scrape Again" u
gornjem alatu, koji ga natjera da pročita iznova. Isto vrijedi kad se
zamijeni slika, a ime datoteke ostane isto.

**Vercelov Deployment Storage mjeri potrosnju kroz trideset dana, ne
trenutacno stanje.** 08.09.2026. je stigla obavijest da je popunjeno 75
posto od 10 GB, a 11.09. je brojka bila 10,48 GB, i to nakon sto su
rucno obrisani svi deploymenti stariji od 28.08. Brisanje nije pomoglo
jer na stranici Usage stoji raspon "Last 30 Days": ono sto je
potroseno nekog dana ostaje u brojci dok taj dan ne ispadne iz prozora.
Brisanjem se ne vraca unatrag.

IZMJERENO 13.09.2026., da se vise ne pokusava: obrisano je petnaestak
deploymenata i brojka se NIJE pomaknula ni za megabajt. Vercel to i sam
pise u prozoru koji trazi potvrdu brisanja: "Deployments that are not
actively receiving any traffic do not generate any costs nor count
towards any limits." Dakle stari deploymenti u tu brojku uopce ne ulaze
i brisanje je cisto gubljenje vremena.

Zavodi na krivi put racunica koja se lijepo poklopi: 248 buildova u
trideset dana puta cetrdesetak megabajta po Next.js buildu daje upravo
onih 10,5 GB. Poklapanje je slucajno i ne znaci da brojka prati ono sto
stoji spremljeno. Ona mjeri potrosnju kroz prozor od trideset dana.

Jedino sto brojku spusta je da skupi dani ispadnu iz prozora. Za 2026.
to je znacilo da se pad ceka od 27. rujna, jer je sve skupljeno izmedu
28. kolovoza i 9. rujna.

Pri brisanju, ako se svejedno brise radi urednosti: NIKAD deployment s
oznakom Current, jer on jedini drzi stranicu na zraku. Uz njega je
pametno ostaviti i jedan noviji ispravan, kao rezervu za povratak.

Uzrok nije velicina stranice (cijeli `public` je 2,7 MB, repozitorij s
poviescu 6,5 MB) nego broj buildova. Isti ekran je pokazivao i Build CPU
Minutes 13 h 44 u trideset dana. Svaki push na bilo koju granu radio je
deployment, a vecina pusheva mijenja samo `sql/`, `alati/` i tekstove.

Lijek je zato jedini moguci: praviti manje buildova. `vercel.json` ima
`ignoreCommand` koji pokrece `vercel-preskoci-build.sh`, a ta skripta
gradi samo kad je grana `main` I kad je izmedu proslog objavljenog i
ovog commita dirnuto nesto od `app`, `components`, `lib`, `public`,
`package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`,
`postcss.config.mjs`, `eslint.config.mjs`, `next-env.d.ts`, `proxy.ts`,
`vercel.json` i same skripte.

Skripta vraca iskljucivo 0 (preskoci) ili 1 (gradi), jer Vercel druge
kodove ne priznaje, i svaka nejasnoca zavrsava gradnjom: preskocen build
ostavlja zadnju objavljenu verziju na zraku, a propusten build znaci
zastarjelu stranicu, sto je gore.

Time se gubi preview build na radnoj grani, koji je bio mreza za greske
tipova. Nadoknaduje ga pravilo 3 (prije svakog pusha `npm run build`), a
i kad bi nesto proslo, Vercel pri padu ostavlja zadnju ispravnu verziju.
Gasi se brisanjem `vercel.json`.

Prvi pokusaj je pao jer je cijela naredba bila upisana u `vercel.json`:
`ignoreCommand` smije imati najvise 256 znakova, a imala je oko 330.
Poruka Vercela je to rekla doslovno. Otud i skripta.

Pouka sire od ovog slucaja: kad brojka na tudjem sustavu ne reagira na
ono sto radis, prvo pogledaj na koje se RAZDOBLJE odnosi, pa tek onda
trazi uzrok u svom radu.

**Vercel ima DVA ograničenja i ne miješaju se.** Deployment Storage
troši GRADNJA, a Fluid Active CPU troši POSLUŽIVANJE stranica
posjetiteljima. Kad stigne obavijest, prvo se pročita koje je od ta dva,
jer lijek nema ništa zajedničko. Skripta `vercel-preskoci-build.sh`
pomaže samo kod prvoga.

13.09.2026. je stigla obavijest o 75 posto potrošenih besplatnih četiri
sata Fluid Active CPU, a pri sto posto Vercel zaustavlja projekt.
Observability je za dvanaest sati pokazao 2800 zahtjeva, 1700 pokretanja
funkcija i 2400 pokretanja middlewarea. Stotinjak tisuća renderiranja
mjesečno, uz desetinku sekunde procesora po komadu, daje upravo ta tri
sata.

Uzroci su bila dva, oba glupa:

- `revalidate = 0` na stranici članka. Nula znači "nikad ne keširaj", pa
  se svako otvaranje renderiralo iznova. Ta je stranica jedina koja NE
  čita parametre iz adrese, dakle nula ju je jedina držala dinamičnom, a
  ujedno je to stranica koja se dijeli na Facebooku i dobiva tisuće
  otvaranja u nekoliko sati. Sada je 60 sekundi. Novi članak se i dalje
  pojavljuje odmah, jer njegov slug nije u popisu unaprijed pripremljenih
  stranica; tih 60 sekundi tiče se samo izmjena već objavljenog članka i
  odgovora "nije pronađeno" ako netko adresu otvori prije objave.
- `proxy.ts`, koji je preusmjeravao staru vercel.app adresu. Pokretao se
  na gotovo svakom zahtjevu da bi u svim slučajevima osim jednoga ne
  napravio ništa. Isto preusmjeravanje sada stoji u `next.config.ts` među
  `redirects`, uz uvjet `has: [{ type: "host", ... }]`, pa ga rješava
  Vercelov usmjerivač bez ijednog pokretanja funkcije. Provjereno nakon
  objave: stara adresa i dalje vodi na domenu.

Uz to su produljeni intervali ondje gdje se podaci mijenjaju najviše
dvaput dnevno, koliko puta ide scraper: naslovnica 15 minuta, stranica
utakmice i stranica igrača sat vremena. Tih zadnjih je najviše
(nekoliko stotina utakmica i nekoliko tisuća igrača), sve su u sitemapu
i tražilice ih redom obilaze.

Dvije pouke šire od ovog slučaja:

- ISPIS `npm run build` KAŽE ŠTO SE RENDERIRA. Oznaka `ƒ` znači da se
  stranica renderira pri svakom otvaranju, `○` i `●` da je gotova
  unaprijed. To je najjeftinija provjera i radi se prije objave, ne
  poslije računa.
- STRANICA KOJA ČITA `searchParams` JE UVIJEK DINAMIČNA, koliko god
  `revalidate` bio. Zato `/liga/[slug]` i `/novosti` i dalje stoje na
  `ƒ`: čitaju `kolo`, `sezonu` i `ligu` iz adrese. Ako potrošnja ikad
  opet naraste, ondje se traži dalje, a lijek nije brojka nego
  preseljenje biranja kola u preglednik.

  NAPRAVLJENO 25.09.2026., ali ne u pregledniku nego u PUTANJI: svako
  kolo ima svoju adresu (`/liga/3-nl-zapad/kolo/6`, starije sezone
  `/liga/3-nl-zapad/sezona/2025-26/kolo/6`, vidi `adresaLige` u
  `lib/lige.ts`). U pregledniku bi stranica morala odjednom dobiti sva
  kola sezone s postavama, a to su na kraju sezone megabajti po
  otvaranju. Ovako je svako kolo gotova stranica (`●`), a stare adrese
  s `?kolo=` i `?sezona=` trajno preusmjerava `next.config.ts`.
  Spojeno 28.09.2026.

  ISTO NAPRAVLJENO I ZA POPIS NOVOSTI I ZA STRANICU KLUBA, 28.09.2026.
  To su bile posljednje dvije rute s `ƒ`: popis novosti je čitao
  `?liga=`, a stranica kluba `?sezona=`. Sada su filtar i sezona u
  putanji (`/novosti/liga/3-nl-zapad`, `/klub/nk-rab/sezona/2025-26`,
  vidi `adresaNovosti` u `lib/lige.ts` i `adresaKluba` u
  `lib/klubovi.ts`), sadržaj je izdvojen u `components/StranicaNovosti.tsx`
  i `components/StranicaKluba.tsx`, po uzoru na `StranicaLige.tsx`, a
  stare adrese preusmjerava `next.config.ts`. U ispisu gradnje otad nema
  nijednog `ƒ`.

  PREUSMJERAVANJE UVIJEK VUČE STARI UPIT ZA SOBOM. Prvi posjet staroj
  adresi nakon objave završio je na
  `/novosti/liga/3-nl-zapad?liga=3.%20NL%20Zapad`: stranica ispravna,
  adresa ružna. Next.js pri `redirects` prenosi upit na odredište i to se
  ne da isključiti; isprobana su četiri oblika odredišta (obično, s "?",
  s praznom vrijednošću, s punom adresom) i svi su ga zadržali. Zato rep
  miče `components/OcistiStariUpit.tsx`, preko `history.replaceState`, u
  pregledniku i bez novog učitavanja. Briše samo `kolo`, `sezona` i
  `liga`, nikad cijeli upit. Vrijedi za sve tri stranice, i za onu lige.

  Kod novosti se filtar u adresi ne piše nazivom natjecanja nego SLUGOM.
  Naziv ima razmake i slovo Ž, pa bi preusmjeravanje sa starog upita
  ovisilo o tome kako je adresa kodirana. Zato ta pravila u
  `next.config.ts` gledaju samo broj na početku naziva ("3.", "4.",
  "1.", "2."), koji je među našim ligama jedinstven.

  TEKUĆA SEZONA NEMA SEZONU U ADRESI. Prvog dana je Andrej primijetio da
  poveznica sa stranice utakmice vodi na `/sezona/2026-27/kolo/5`, dakle
  na dužu adresu iste stranice kao `/kolo/5`. Stranica utakmice sada
  pita koja je sezona najnovija (`najnovijaSezona` u `lib/utakmice.ts`),
  a `StranicaLige` dugu adresu tekuće sezone trajno preusmjerava na
  kratku. Svaka nova poveznica na kolo mora poštovati isto pravilo.

  Uz spajanje je zbunio status "Canceled by Ignored Build Step" na
  GitHubu. Kad se isti commit gurne i na main i na radnu granu, Vercel
  napravi dva deploymenta, a status s grane (preskočen namjerno) prepiše
  onaj s maina. Pravo stanje produkcije stoji u popisu deploymenata
  (environment Production), ne u zadnjem statusu commita.

  Isti dan je iz ispisa gradnje ispalo da je i STRANICA UTAKMICE bila
  `ƒ`, iako ne čita ništa iz adrese: ruta s parametrom u putanji
  (`[slug]`) bez `generateStaticParams` renderira se pri svakom
  otvaranju, a `revalidate` tada ne radi ništa. Lijek je
  `generateStaticParams` koji vraća prazan popis: tada se stranica slaže
  pri prvom otvaranju i drži kao gotova. Pravilo za svaku novu rutu s
  parametrom u putanji: ili popis unaprijed, ili prazan popis, nikad
  bez funkcije.

**Od 19.09.2026. projekt je na Vercelovom Pro planu.**
Andrej ga je kupio za 25 eura mjesečno (dvadeset dolara plus hrvatski
PDV), svojom odlukom, da ne mora pratiti brojke usred vikenda i da se
nove mogućnosti ne vagaju prema minutama procesora.

Što se time NE mijenja:

- Sve izmjene odozgo ostaju. Naslovnica je na 30 minuta, stranica članka
  na 180 sekundi, stranica utakmice i kluba na sat, stranica igrača i
  sitemap na dan. Te su brojke i bez ograničenja razumne, jer scraper
  ide najviše dvaput dnevno.

  PROMIJENJENO 25.09.2026., na Andrejev zahtjev: naslovnica, stranica
  utakmice i stranica kluba na 5 minuta, članak na 60 sekundi, igrač na
  sat, sitemap ostaje na dan. Razlog nije scraper nego RUČNE izmjene iz
  SQL Editora (derbi, sažetak uz zapisnik, obrisan termin odgođene
  utakmice): Andrej ih pokrene i očekuje da se vide odmah, a naslovnica
  ih je pokazivala tek nakon pola sata, pa je izgledalo da upit nije
  prošao. Oznaka derbija Kraljevica - Krk bila je povod. Potrošnja se
  prati na nadolazećem računu (Settings, Billing, Invoices); ako ikad
  naraste, prvo se produlji stranica utakmice i igrača, jer njih
  tražilice obilaze u tisućama.
- `vercel-preskoci-build.sh` ostaje. Manje buildova je uredno samo po
  sebi i čuva povijest objava preglednom.
- Pravilo 3 i dalje vrijedi: prije svakog pusha `npm run build`.
- Ispis buildova se i dalje čita. Oznaka `ƒ` i dalje znači renderiranje
  pri svakom otvaranju i dalje je to podatak, samo više nije alarm.

Što se mijenja: `/liga/[slug]` više nije hitan slučaj. Preseljenje
biranja kola u preglednik ostaje dobra ideja, ali se radi kad dođe na
red, a ne pod pritiskom. (Napravljeno 25.09.2026., kolo je sada u
putanji, vidi gore uz Fluid Active CPU.)

Brojke pri kupnji, da se zna od čega se krenulo: Fluid Active CPU 3h31
od besplatnih 4h, Deployment Storage 10,92 GB od 10 GB, ISR Writes 111K
od 200K, sve mjereno kroz prozor od trideset dana.

**Upozorenje ne nestaje čim se plati.** Istog dana, nekoliko sati nakon
kupnje, na Usage stranici je i dalje stajalo 3h33 od 4h, pa je
izgledalo da plaćanje nije primljeno. Bilo je primljeno.

Dvije stvari otud, obje se provjeravaju tim redom:

- PLAN IDE UZ SCOPE (TIM), NE UZ PROJEKT. Gore lijevo, pokraj imena
  scopea, stoji oznaka plana. Kod nas ondje piše MakiLFC i Pro, a
  projekt je unutar tog scopea, pa je sve na svom mjestu. Kad bi ondje
  pisalo Hobby, značilo bi da je Pro kupljen na drugom scopeu, a projekt
  ostao na besplatnom. To je česta zamka i prvo što treba pogledati.
- BROJKA I DALJE MJERI PROZOR OD TRIDESET DANA, pa u sebi nosi i ono
  potrošeno dok je plan bio Hobby. Ne pada zbog plaćanja, nego kad skupi
  dani ispadnu iz prozora, dakle od 27.09. nadalje. Isto je bilo i s
  Deployment Storageom, gdje ni brisanje deploymenata nije pomaknulo
  brojku.

Uz to, na Pro planu onih 4 sata više nisu zid. Potrošnja se vuče iz
mjesečnog kredita koji pokriva sve resurse zajedno, a preko njega se
naplaćuje po potrošnji. Sto posto zaustavlja projekt samo na Hobbyju.

Isti dan je zbunilo i to što banka nije provela transakciju i što nije
stigla potvrda e-poštom, pa je izgledalo da kupnja nije ni prošla.
Razriješila ju je stranica Settings, Billing, Invoices, i to je mjesto
na koje se ide odmah kad se sumnja u plan:

```
September 2026: Monthly Pro Plan
Total Due $20.00   [Upcoming Payment]
This invoice will continue updating until the end of your
billing period on October 19.
```

Račun je NADOLAZEĆI i naplaćuje se na kraju obračunskog razdoblja, dakle
19. listopada. Tek tada stiže i teret na kartici i potvrda e-poštom.
Izostanak jednog i drugog u danu kupnje nije znak da nešto nije u redu.
Razlika između dvadeset dolara na računu i 25 eura viđenih pri kupnji je
PDV.

Na istom računu stoji i potrošnja od kupnje naovamo, dakle mjerena po
Pro uvjetima: 189 zahtjeva, 927 pokretanja funkcija, 630 milisekundi
dodatnog procesora, ukupno dva centa i to pokriveno kreditom. To je
prava mjera koliko stranica košta. Kartica Usage na naslovnici scopea i
dalje gleda unatrag kroz trideset dana i miješa Hobby razdoblje, pa
zbunjuje. Kad treba stvarna slika, gleda se nadolazeći račun, ne ona
kartica.

Pouka je ista kao kod Deployment Storagea: kad brojka na tuđem sustavu
ne reagira na ono što si napravio, prvo se pogleda na koje se RAZDOBLJE
odnosi, pa tek onda traži uzrok.

**Poslužitelj mora biti blizu baze, ne blizu nas.** Do 30.09.2026.
Vercel je sve renderiranje radio u Washingtonu (`iad1`), jer je to
zadana regija svakog novog projekta. Supabase projekt je u Frankfurtu
(`eu-central-1`, provjereno u Supabaseu pod Project Settings, General,
Region), pa je svaki upit prema bazi prelazio Atlantik i vraćao se. Jedno
otvaranje stranice napravi više upita, pa se to zbraja.

Od 30.09.2026. `vercel.json` ima `"regions": ["fra1"]`, dakle Frankfurt.
Na besplatnom planu smije se odabrati jedna regija, na Pro planu do pet.

Što to NE ubrzava: gotove stranice (`○` i `●`) i dalje stižu s Vercelove
mreže, koja je i prije bila blizu posjetitelja. Dobitak je samo ondje gdje
se u tom trenutku čita baza: prvo slaganje stranice koja još nije
napravljena i osvježavanje po isteku `revalidate`. Otkad su sve rute
gotove unaprijed (28.09.), to je manji dio posla nego prije, ali je
besplatno i nema razloga da stoji krivo.

Taj ekran na Vercelu (Project Settings, Functions, Function Region) i
dalje pokazuje kvačicu na Washingtonu i to zbunjuje. Mjerodavna je
narančasta oznaka "Overridden" uz naslov; pokazivanjem miša na nju piše:
"This setting is overridden by a vercel.json file in the current
production deployment." Dakle kvačica je ostatak stare postavke koja
više ne vrijedi, a regija dolazi iz datoteke. Ne treba je ondje
ispravljati; kad bi se jednom htjelo mijenjati s tog ekrana, prvo se mora
maknuti redak iz `vercel.json`, inače promjena nema učinka.

**RSS feed (/rss.xml) smije nositi samo naslov, opis, datum i poveznicu.**
Napravljen 11.10.2026. za vanjsku aplikaciju HR Nogomet, kojoj je Andrej
dopustio prikaz NASLOVA, KRATKOG OPISA (`sazetak`), DATUMA I POVEZNICE,
uz ligu kao kategoriju. To je uvjet dopuštenja, ne tehnička odluka: u
feed ne idu puni tekst, slike ni rezultate, i tko ga proširuje prvo pita
Andreja. Feed slaže `lib/rss.ts`, a poslužuje `app/rss.xml/route.ts`
(zadnjih 30 objavljenih, javni anon klijent, samo potrebni stupci,
`revalidate = 300`). Članak bez sažetka ide bez opisa, nikad s komadom
teksta. Oznaku za otkrivanje feeda nose layout, popis novosti i stranica
članka (`RSS_ALTERNATE`); stranice sa svojim `alternates` ne nasljeđuju
onu iz layouta, pa je treba dodati i ondje. Pravi feed na stranici
provjerava ručni posao "Provjera RSS-a" (`alati/provjera_rss.py`): ispiše
prve dvije stavke, pita W3C validator i pada kad se u feedu pojavi išta
izvan dopuštenja.

**U sitemapu redoslijed odlučuje što će tražilica stići pročitati.**
16.10.2026. je Google javio "Novi razlog zbog kojeg se stranice ne mogu
indeksirati: Nije pronađeno (404)". Provjera je pokazala da 404 nije bio
ništa: JEDNA adresa, `/liga/3-nl-zapad?kolo=29`, stara poveznica iz
sezone koja je imala 30 kola, dok ih tekuća ima 15. Takva stranica s
pravom ne postoji i Google je sam izbaci.

Pravi nalaz je bio u izvještaju "Otkriveno, trenutačno nije
indeksirano": 210 adresa, od toga 137 igrača, 32 utakmice i 41 ČLANAK,
sve s datumom zadnjeg posjeta `1970-01-01`, što u Googleovu izvozu znači
nijednom. Dakle praktički svaka najava, pregled i osvrt sezone 2026/27
Googleu nisu bili ni otvoreni, dok je stranica inače imala 2,67 tisuća
indeksiranih stranica.

Uzrok je bio redoslijed u `app/sitemap.ts`: statične adrese, klubovi,
IGRAČI, pa tek onda članci. Tražilica popis čita redom i svakoj stranici
daje ograničeno vrijeme, pa je ispred svakog teksta stajalo dvije tisuće
stranica igrača. Od 16.10.2026. članci idu odmah iza statičnih adresa i
imaju važnost 0,9.

Tri stvari uz to:

- "Otkriveno, trenutačno nije indeksirano" NIJE kvar i nema prekidač.
  To je tražiličina odluka o redu čekanja. Pomaže se redoslijedom,
  internim poveznicama i, za pojedinu adresu, ručno preko "Pregled
  URL-a" pa "Zatraži indeksiranje" (ograničeno na desetak dnevno).
- Stranice igrača i utakmica time ništa ne gube. Njih je tisuće, slične
  su jedna drugoj i obilaze se mjesecima; članak je jedini sadržaj koji
  netko napiše.
- Preostaje i drugi dio posla, dogovoren ali neodrađen: članci su
  dosegljivi s premalo mjesta na stranici (naslovnica i novosti). Sa
  stranice utakmice trebalo bi voditi na pregled tog kola, a sa stranice
  kluba na članke u kojima se klub spominje.

Pouka je ista kao kod Vercelovih brojki: kad stigne obavijest, prvo se
pogleda IZVJEŠTAJ, a ne naslov obavijesti. Naslov je govorio o 404, a
404 je bio jedan i bezopasan.

**Supabase ima treće ograničenje, odlazni promet, i ono nema veze s
Vercelom.** 19.10.2026. je stigla poruka da je organizacija MakiLFC
prijeđla kvotu besplatnog plana, uz jedinu konkretnu brojku: "Reduce
your egress bandwidth below 5.5 GB". Tekuće razdoblje puštaju, a od
18.11.2026. vrijedi Fair Use Policy, dakle mogu usporiti ili ograničiti
projekt.

Egress je sve što baza POŠALJE prema stranici: svaki `select`, svako
osvježavanje po isteku `revalidate` i svaka gradnja koja unaprijed
složi stranice. Ne miješa se ni s Deployment Storageom ni s Fluid
Active CPU na Vercelu; ta tri ograničenja mjere tri različite stvari i
svako ima svoj lijek.

Prvi rez, 20.10.2026.: popisi članaka više ne vuku TEKST. Do tada je
`dohvatiClanke` išao preko `select("*")`, a popis novosti nema
ograničenje broja, pa je svako otvaranje povlačilo cijele tekstove svih
članaka sezone da bi ispisalo kartice na kojima teksta nema. Isto je
radio i popis adresa pri gradnji (`generateStaticParams` na stranici
članka), koji je trebao samo slugove. Sada postoje `STUPCI_KARTICE` i
`slugoviClanaka` u `lib/clanci.ts`, a tip popisa je `ClanakKartica`
(članak bez teksta).

RAŠČLAMBA JE SRUŠILA PRVU SUMNJU. Pretpostavka je bila da su uzrok
fotografije uz članke. Supabase pod Usage, pa Egress, daje raščlambu po
danu: 18.10.2026. je PostgREST Egress bio 384 MB (98,7 posto), a
Storage Egress 5 MB (1,3 posto). Dakle slike nisu bile ni blizu, sve je
bilo u upitima. Cijela baza je pritom 32 MB, a Storage 7 MB, pa je
jasno da se isti mali sadržaj vukao iznova.

Pravi uzrok je bila STRANICA IGRAČA. `dohvatiIgraca` je zvao
`dohvatiIgrace`, a taj dohvaća rang-liste SVIH liga i OBIJU sezona
(oko 3850 stavki), pa se tek u kodu tražio jedan igrač. Isto su radile
stranica utakmice i stranica lige preko `slugoviIgracaLige`, kojima
treba samo popis imena koja smiju biti poveznica.

Graf po danima to potvrđuje dvama skokovima, oba naše izmjene:

- 28.09.2026., imena igrača postala su poveznice i na stranici utakmice
  i lige, pa te stranice od tada pri svakom osvježavanju vuku rang-liste
  svoje lige, s nastupima
- 11.10.2026., rang-liste se počele spremati cijele umjesto prvih 40
  mjesta, pa je svaki takav dohvat postao višestruko veći (popis
  nastupa 3. NL skočio je s 40 na 406 stavki)

Obje izmjene su bile ispravne i ostaju. Popravljeno je ono što je bilo
krivo: da se za jednog igrača vuče cijela liga.

RJEŠENJE, 20.10.2026.: dvije funkcije u bazi, `sql/igraci_rpc.sql`.
`ucinci_igraca(slug)` vraća samo stavke tog igrača, a
`imena_igraca_lige(natjecanje, sezona)` samo imena za poveznice.
Uz njih ide i `slug_imena(text)`, koja u SQL-u radi isto što `slugKluba`
radi u `lib/slug.ts`.

Dvije stvari su namjerno napravljene ovako:

- `imena_igraca_lige` vraća IMENA, ne slugove. Slug i dalje računa kod,
  istom funkcijom kojom nastaje i adresa stranice igrača, pa se dvije
  strane ne mogu raziđi u tome što je čija adresa.
- Oba brza puta imaju REZERVU: kad funkcije u bazi nema, kad javi grešku
  ili ne nađe nikoga, ide se starim putem. Zato je svejedno objavi li se
  prvo kod ili prvo SQL, i zato razlika u slugiranju ne može proizvesti
  praznu stranicu, nego samo skuplji dohvat.

Interval od sat vremena na stranici igrača NIJE diran, jer je Andrejeva
odluka od 25.09.2026., a i nije bio uzrok: uzrok je bila cijena jednog
otvaranja, ne njihov broj.

PROVJERENO ODMAH NAKON POKRETANJA, 20.10.2026.:

- `ucinci_igraca('marcelo-suden')` vraća ČETIRI retka, a prije je ista
  stranica vukla oko 3850 stavki
- `imena_igraca_lige('3. NL Zapad', '2026/27')` vraća 405 imena
- slugovi iz baze i iz koda poklapaju se bez ijedne razlike. Supabasov
  editor skida samo prikazanih stotinu redaka, pa se puni popis ne da
  lako izvesti; umjesto toga je pokrenut upit koji traži imena sa
  znakom izvan hrvatske abecede (regularni izraz
  `[^A-Za-zčćžšđČĆŽŠĐ ''\-\.]`) i nije vratio nijedan redak. Dakle
  nema imena na kojem bi se dvije izvedbe mogle raziđi.

MJERENO 26.10.2026., u novom ciklusu (počeo 22.10.): 0,62 GB u pet
dana, prekoračenje nula, dakle oko 125 MB dnevno prema prijašnjih 218.
Pad od oko 40 posto i projekcija oko 3,8 GB od 5 GB. Dovoljno da se
ostane ispod kvote, ali ne udobno, jer u studenome ima više kola.
Raščlamba se nije promijenila: 25.10. je PostgREST bio 188,9 MB (98,8
posto), Storage 2,2 MB (1,2 posto).

DRUGI REZ, ISTI DAN: `dohvatiNastupe` je povlačio RETKE UTAKMICA, a s
njima obje pune postave, da bi pokazao događaje jednog igrača. Za igrača
s petnaest nastupa to je petnaest cijelih zapisnika, iz kojih se koristi
po jedan redak. Sada to radi `nastupi_igraca(ime)` iz
`sql/nastupi_rpc.sql`, koja vraća po jedan redak po nastupu.

Dvije stvari uz nju:

- Utakmica se vraća kao `jsonb` (`jsonb_build_object`), a ne kao stupci.
  Tako funkcija ne ovisi o tipovima stupaca u tablici, pa je buduća
  promjena sheme ne ruši.
- Rezerva je ista kao kod `ucinci_igraca`, ali s jednom razlikom koja je
  rečena naglas u kodu: prazan odgovor se ne može razlikovati od
  "igrač nema nastupa", pa takav igrač jednom plati i skuplji dohvat.
  Takvih je malo, a alternativa bi bila da se tiho izgubi popis
  utakmica.

PROVJERENO 26.10.2026., odmah nakon pokretanja:
`nastupi_igraca('Marcelo Suden')` vraća 35 redaka, po jedan za svaki
nastup kroz obje sezone, bez duplikata. Pričuva se razlikuje od
početnika, događaji su na mjestu, a prazan niz stoji ondje gdje igrač
nije imao nijedan događaj. Prazan `datum` kod sezone 2025/26 je uredan:
te utakmice su u bazi od prije uvođenja rasporeda.

Uz tu provjeru su razjašnjene dvije stvari koje su isprva izgledale kao
greška:

- PRVI POSJETITELJ NAKON ISTEKA DOBIJE STARU STRANICU. Andrej je odmah
  nakon objave otvorio stranicu igrača i vidio 33 utakmice, a baza ih je
  imala 35. Nije bio kvar: stranica se po isteku `revalidate` ne gradi
  dok netko ne dođe, a taj prvi dobije zadnju spremljenu verziju, dok se
  nova slaže u pozadini. Drugo otvaranje pokazalo je 35. Kad se provjera
  radi odmah nakon objave ili nakon scrapera, stranica se otvori DVAPUT.
- 35 UTAKMICA I 33 NASTUPA NISU PROTURJEČJE. Gore stoji službeni broj
  nastupa iz rang-liste, a dolje popis utakmica u kojima je igrač bio u
  POSTAVI. Suden je u dvije bio pričuva i nije ušao (Vinodol - Lokomotiva
  9. kolo i Pomorac - Vinodol 27. kolo 2025/26); uz njih na stranici piše
  "na klupi". Razliku računa `jeIgrao` u `lib/igraci.ts`.

MJERENO 29.10.2026., dva dana nakon drugog reza: 0,739 GB od 5 (15
posto), prekoračenje nula, osmi dan ciklusa. Prva dva CIJELA dana pod oba
reza, 27. i 28.10., najniži su puni dani ciklusa, oko 30 do 40 MB svaki,
prema 105 do 130 MB na usporedivim radnim danima prije reza (22. do
24.10.) i 191 MB u nedjelju 25.10. Dakle pad od oko 70 posto. Projekcija
je time oko 1,8 GB od 5 umjesto prijašnjih 3,8, pa treći rez (stranica
lige i stranica utakmice) zasad nije potreban. Prava provjera je prvi
vikend s kolom, 31.10. i 01.11., jer je 25.10. bio najskuplji dan
ciklusa.

Napomena "Your grace period has started" na Usage stranici pritom i dalje
stoji i to NIJE znak da pad nije primljen: odnosi se na PROŠLI ciklus,
onaj koji je završio 22.10. s 6,53 GB. Ne miče je ovaj pad nego istek
grace perioda 18.11., i to bez posljedica dok je tekući ciklus ispod
kvote. Ista pouka kao kod Vercelovih brojki: prvo se pogleda na koje se
RAZDOBLJE brojka odnosi.

POTVRĐENO 03.11.2026., nakon prvog vikenda s kolom pod oba reza: 1,091 GB
od 5 (22 posto), prekoračenje nula, trinaesti dan ciklusa. Od mjerenja
29.10. do tada potrošeno je 0,352 GB u pet dana, u kojima je stao cijeli
vikend s kolom, dakle oko 70 MB dnevno prema oko 210 MB dnevno u prošlom
ciklusu, onom koji je probio kvotu. Nedjelja 01.11. je po grafu oko 60 MB,
prema 191 MB na nedjelju 25.10.; subota 31.10. je ostala najviši dan nakon
reza, oko 100 MB. Brojke po danima čitaju se s grafa i nepouzdane su na
desetak megabajta, ispisana je samo ukupna.

Projekcija je time oko 2,4 GB od 5 do kraja ciklusa, a oko 2,1 GB na dan
isteka grace perioda (18.11.), pa Fair Use Policy nema na što primijeniti.
TREĆI REZ (stranica lige i stranica utakmice) NIJE POTREBAN i ova je
stavka zatvorena.

Pouka je ista kao i dosad: prvo se pogleda raščlamba, pa se mijenja ono
što stvarno troši. Da se krenulo po prvoj sumnji, preselile bi se slike
i riješio jedan posto problema.

OSTAJEMO NA BESPLATNOM SUPABASE PLANU, Andrejeva odluka od 31.12.2026.
Supabase je e-poštom nudio 75 dolara kredita, ali se on troši tek na
Pro planu (25 dolara mjesečno), uz dodavanje kartice, i vrijedi 93
dana. Odbijeno jer besplatni plan pokriva potrošnju (oko 2,4 GB od 5),
jer se nakon isteka kredita počinje naplaćivati, i jer Pro plan
prekoračenje NAPLAĆUJE, dok ga besplatni samo usporava. Dakle kartica
na računu otvara trošak kojeg sada nema. Ne predlagati Pro plan
Supabasea dok potrošnja stvarno ne stane na put, i tada reći i ovu
cijenu.

**Vercel ima i ČETVRTO ograničenje: CDN zahtjeve.** 12.12.2026. je
stigla obavijest da je tim prešao paket Flat Rate CDN, pa od 19.12.
prelazi na veći, koji stoji 20 dolara mjesečno više. Andrej je 13.12.
rekao da taj trošak ne želi.

Ovo se NE MIJEŠA s prijašnja tri. Deployment Storage troši gradnja,
Fluid Active CPU troši renderiranje, Supabaseov egress troši baza, a
ovo broji koliko datoteka CDN posluži. Svako ima svoj lijek.

Paketi, s Vercelove stranice `vercel.com/docs/pricing/flat-rate-cdn`:

```
uz Pro, bez doplate    1 mil. zahtjeva    1 TB prijenosa
20 USD mjesecno       10 mil. zahtjeva   50 TB
100 USD mjesecno      50 mil. zahtjeva   50 TB
300 USD mjesecno     150 mil. zahtjeva   50 TB
```

Milijun mjesečno je oko 33 tisuće dnevno, a pojedini dan smije biti i
viši bez doplate. Naše stanje 13.12.2026.: 20 tisuća zahtjeva u 12
sati, dakle oko 40 tisuća dnevno i 1,4 milijuna u ciklusu. Prijenos je
12,7 GB od 1 TB, dakle na jedan posto, pa je prešao SAMO broj zahtjeva.

Prosjek od 9 KB po zahtjevu bio je ključ: toliko su veliki komadići
stranica, ne slike.

UZROK, NAĐEN U KODU: UNAPRIJEDNO SKIDANJE STRANICA. Next svaku
poveznicu koja se pojavi na ekranu skine u pozadini, da bi klik bio
trenutačan, a kako su sve naše rute gotove unaprijed (`●`), skine je
cijelu. Stranica utakmice ima tridesetak imena igrača u postavama, pa
jedno otvaranje povuče tridesetak stranica igrača koje nitko nije
tražio. Isto rade rezultati na naslovnici i tablica na stranici lige.

Napravljeno 13.12.2026.: `prefetch={false}` na SVAKOJ poveznici u
`app/` i `components/`, njih 35. Jedina posljedica je da se klik otvori
djelić sekunde sporije. Napomena zašto je tako stoji u
`PoveznicaIgraca.tsx` i `PoveznicaKluba.tsx`, da se ne vrati natrag.

OD 22.12.2026. TO ČUVA PROVJERA. `alati/provjera_prefetch.py` prođe
kroz `app/` i `components/`, nađe svaku otvorenu oznaku `<Link` (i onu
razvučenu kroz više redaka) i padne ako joj fali `prefetch={false}`.
Pokreće je posao "Provjere koda" na svaki push i pull request. Povod je
Andrejevo pitanje kolike su šanse da se doplata ponovi: najveći rizik
nije sezona nego jedna nova poveznica bez te oznake, jer se to ne vidi
nigdje dok ne stigne račun. Prvi prolaz: 35 poveznica, sve ispravne.

NAVIGACIJA I PODNOŽJE SU ISPRVA BILI IZUZETI, i to je bila greška.
Mišljenje je bilo da je šest stalnih poveznica zanemarivo. Raščlamba po
rutama istog dana pokazala je suprotno, i to aritmetički:

```
/liga/[slug]   4,3 tis.   navigacija nudi cetiri lige
/novosti       1,0 tis.   navigacija
/kontakt       534        podnozje
/impresum      527        podnozje
```

Impresum i kontakt imaju gotovo jednak broj, a njih nitko ne otvara
petsto puta u pola dana: to su poveznice koje se skidaju same. Ako
novosti dolaze iz navigacije jednom po otvaranju, u tih 12 sati je bilo
oko tisuću otvaranja, pa četiri lige daju oko četiri tisuće, a stoji
4,3. Dakle navigacija i podnožje sami su radili oko 5,4 tisuće od 20
tisuća zahtjeva.

Pouka: poveznica koja stoji na SVAKOJ stranici nije zanemariva nego
najskuplja, jer se množi s brojem otvaranja. Kad se broji potrošnja,
gleda se koliko se puta nešto pojavi, ne koliko ih ima na popisu.

ROBOTI NISU BILI UZROK. Raščlamba po user agentu pokazala je da
imenovani roboti (SportsAPIResearchBot 254, RiverBot 114) rade ispod
dva posto. Zabrana u `robots.txt` zato nije napravljena. Pazi i na to
da se po user agentu ne smije zaključivati o botovima napamet: vrh
liste je "Chrome 145 na Windowsima" s 11 tisuća, ali tu istu oznaku
dijele svi takvi posjetitelji, pa to nije jedan posjetitelj.

Tri stvari koje piše Vercelova stranica, a treba ih znati:

- Na veći paket se prelazi POČETKOM SLJEDEĆEG CIKLUSA, ne odmah, i
  povremeni skokovi ga ne okidaju. Paket se mijenja i ručno, gumbom
  Configure pod Billing, a i ta promjena vrijedi od sljedećeg ciklusa.
  Dakle ako potrošnja padne ispod milijuna, paket se vraća na
  uključeni, ali se to mora napraviti ručno.
- Flat Rate CDN se može i ugasiti (Billing, prekidač, pa potvrda).
  Tada se od sljedećeg ciklusa plaća po potrošnji. Cijene po jedinici
  stoje na stranici "CDN pricing and usage" i NISU provjerene.
- Flat Rate CDN nije namijenjen masovnoj isporuci datoteka ni CDN-u
  kao spremištu. Nas se to ne tiče, stranica je obična.

UKLJUČENI PAKET SE NE DA VRATITI DOK JE POTROŠNJA VISOKA. Isti dan je
pokušano u Configure odabrati uključeni paket od milijun, a kružić je
bio zaključan, uz objašnjenje "Recent CDN usage exceeds this capacity".
Dakle zakazani prelazak na 20 dolara se ne otkazuje unaprijed; mogućnost
se otvori tek kad potrošnja padne. Plan je zato: izmjena je objavljena
13.12., jedan ciklus (19.12. do 19.01.) plaća se 20 dolara više, a čim
se uključeni paket da odabrati, odabere se, i vrijedi od sljedećeg
ciklusa. PAYGO se ne dira, jer je paket fiksna cijena bez računa po
komadu, pa ostanak na njemu ne može iznenaditi.

Vercelova podrška je 13.12.2026. na upit odgovorila ovako, i to je
najtočnije što o tome imamo:

- Zakazani prelazak se ne može spriječiti ni ručno otključati, ali
  račun koji to pokazuje nije konačan.
- Uključeni paket se otključa SAM, čim potrošnja u ZADNJIH 30 DANA
  UNATRAG padne ispod milijun zahtjeva I ispod 1 TB prijenosa. Tada se
  odabere u Billing, Flat Rate CDN, Configure, i vrijedi od sljedećeg
  ciklusa. Samo se ne spušta.
- Gašenje paketa prije sljedećeg ciklusa prebacuje na plaćanje po
  potrošnji, s manje predvidivim troškom.

Prozor od 30 dana unatrag znači da se čeka da skupi dani ispadnu iz
njega. Uz 40 tisuća zahtjeva dnevno prije izmjene i petnaestak tisuća
poslije, prag se prelazi otprilike osam do deset dana nakon objave,
dakle oko 22. do 24.12.2026. Tada se paket smije odabrati, a vrijedi od
19.01.2027.

Pouka je ista kao kod Vercelovih i Supabaseovih brojki ranije: prvo se
pita na koje se RAZDOBLJE brojka odnosi. Ovdje nije bio ni dan ni
obračunski ciklus nego prozor od trideset dana unatrag, i o tome ovisi
kad se što smije napraviti.

POTVRĐENO 14.12.2026., dan nakon izmjene, isti raspon od 12 sati i isto
grupiranje po rutama:

```
                      13.12.     14.12.
/igrac/[slug]         5,2 tis.   1,2 tis.
/liga/[slug]          4,3 tis.   ispod 60
/utakmica/[slug]      2,6 tis.   620
/klub/[slug]          2,5 tis.   52
/                     963        196
/impresum, /kontakt   527 i 534  ispali iz prvih deset
/novosti/[slug]       422        70
zbroj prvih deset    18,3 tis.   3,2 tis.
prijenos (12 sati)    180 MB     85 MB
```

Dakle oko osam do deset tisuća zahtjeva dnevno umjesto četrdeset, što je
mjesečno oko 270 tisuća od dopuštenog milijuna.

DVIJE STVARI KOJE TREBA ZNATI UZ TU USPOREDBU:

- `/novosti/[slug]` je TAKOĐER pao, s 422 na 70, iako je predviđeno da
  ostane isti jer su to pravi čitatelji. Predviđanje je bilo krivo: i
  kartice članaka na naslovnici i u novostima skidale su se unaprijed,
  pa je i ondje većina bila prefetch. Pravih otvaranja članka ima
  sedamdesetak u pola dana.
- 13.12. je bila nedjelja, a 14.12. ponedjeljak, pa je dio pada i običan
  tjedni ritam. To ne objašnjava da su impresum i kontakt nestali s
  popisa ni da je klub pao s 2,5 tisuće na 52; to može samo prestanak
  unaprijednog skidanja.

Pouka je ista kao i dosad, i ovdje je opet potvrđena: brojka se nije
tumačila napamet nego se gledalo što je čime. Prosjek po zahtjevu je
rekao da nisu slike, a kod je rekao tko ih onda traži.

**GRAF "USAGE COSTS" U SPEND MANAGEMENTU NOSI I PRETPLATU, PA ZAVARA.**
22.12.2026. je ondje pisalo da je ovaj ciklus 5,87 dolara, a prošli u
istoj točki 4,17, pa je izgledalo da potrošnja raste iako smo je upravo
prepolovili. Nije rasla potrošnja nego pretplata: od 19.12. je uz Pro
(20) došao i CDN paket (20), dakle 40 kroz 31 dan je 1,29 dnevno, puta
četiri dana je 5,16, plus 0,71 mjerene potrošnje daje točno 5,87.

Prava raščlamba stoji na stranici Usage (gumb View Usage), gdje je
trošak razložen po resursima. Ondje se 22.12. vidjelo i ovo, četiri
dana u ciklus:

```
CDN zahtjevi      43,57 tis.   oko 11 tisuca dnevno
prijenos          977 MB
ISR Writes        47,63 tis.   0,25 USD, najveca mjerena stavka
mjereno ukupno    0,71 USD od 20 ukljucenog kredita
racun             40 USD, i to su samo dvije pretplate
```

Dakle potrošnja je oko trećine uključenog paketa od milijun, a sve
mjereno stane u kredit. Pouka je ista kao i dosad: kad brojka iznenadi,
gleda se raščlamba, a ne graf koji zbraja više vrsta troška.

**OBSERVABILITY I OBRAČUN NE BROJE ISTO, I ZA KRUŽIĆ VRIJEDI OBRAČUN.**
22.12.2026. je Observability za zadnjih 30 dana pokazivao 876 tisuća
CDN zahtjeva, dakle ispod milijuna, a kružić uz uključeni paket bio je
i dalje zaključan. Iz toga je prvo zaključeno da Vercel kasni s
osvježavanjem. Krivo. Vercelov agent (vercel.com/help, odabir
"Vercel", pa pitanje u polje) pogledao je obračunske podatke i rekao
da ih je 1.340.280, dakle iznad milijuna, te da zaključavanje gleda
potrošnju CIJELOG TIMA kroz zadnjih 30 dana unatrag, a ne obračunski
ciklus. Razliku od oko 460 tisuća ni on nije znao objasniti.

PREVIEWI NISU RAZLIKA, provjereno istog dana: filtar na ekranu
Observabilityja prebačen je s "Production" na "All Environments", uz
isti raspon od 30 dana, i brojka je ostala 876 tisuća, u znak za znak.
Isti omjer vidio se i na kraćem rasponu (2,9 tisuća u 12 sati prema
oko 11 tisuća dnevno po obračunu), pa je zaključeno da Observability
dosljedno pokazuje oko dvije trećine, vjerojatno zbog uzorkovanja.

TAJ ZAKLJUČAK NE STOJI, provjereno 31.12.2026. Za prozor 1. do 31.12.
agent je iz Observabilityja pročitao 734.793, a iz obračuna 734.956,
dakle gotovo isto. Razlika od 22.12. (876 tisuća prema 1.340.280)
ostaje neobjašnjena i ne tumači se kao uzorkovanje. Ostaje samo ono
što je sigurno: za odluku o paketu mjerodavna je obračunska brojka, a
čita je agent. Pouka: objašnjenje koje se poklopi na dva mjerenja nije
dokazano, nego samo nije oboreno.

Prijenos pritom nije ni blizu granice: 11,6 GB u 30 dana od 1 TB.
Zaključava samo broj zahtjeva.

Pouka: Observabilityjeva brojka je dobra za traženje uzroka, kao kod
prefetcha, ali NIJE mjerilo po kojem Vercel odlučuje. Kad se čeka da
se nešto otključa ili da potrošnja padne ispod praga, pita se agent
za obračunsku brojku, jer je ona mjerodavna i nije vidljiva u
sučelju.

**UPOZORENJE JE POSTOJALO, ALI NIJE BILO DOSTAVLJENO.** Riješeno
22.12.2026. Vercel je skok CDN zahtjeva primijetio sam, 12.12., i
napravio upozorenje "CDN edge request volume spike". Andrej za njega
nije znao dok ga nismo našli na stranici Alerts, pod "Other".

Uzrok je bio jedan odjeljak: Settings, Alerts, monitor "Default Alert
Rule", kartica Notifications, polje **Notification Severity**. Ondje je
bio označen samo **High**, a izbor uključuje odabranu razinu i sve
teže. Upozorenje o CDN-u je razine Medium, pa nikad nije ni krenulo.
Sada je označen i Medium. Kanali su bili uredni i prije: pod "Your
Notifications" stoje kvačice na Web i Email, a Vercelova e-pošta do
Andreja stiže.

Provjereno gumbom **Test Notification** na istom ekranu: probna poruka
je stigla. To nije formalnost nego pravilo:

KANAL ZA OBAVIJESTI NIJE POSTAVLJEN DOK PROBNA PORUKA NIJE STIGLA. Dva
puta u prosincu 2026. je isto zakazalo: podsjetnici su se pokretali i
issue je bio otvoren, ali poruka nije dolazila, a ovdje je upozorenje
postojalo mjesec dana i nije bilo dostavljeno. Kad se postavlja bilo
kakva obavijest, pošalje se proba i pita se je li stigla, prije nego se
kaže da je gotovo.

Zbog toga vlastiti monitor s pragom NIJE napravljen: ugrađeno
upozorenje već postoji i proradilo je u pravom trenutku, falilo je samo
dostavljanje. Ako potrošnja ikad počne rasti polako, a ne skokom, takav
prag ima smisla dodati (Observability, Alerts, Blank Monitor), jer
detektor skoka spori rast ne mora uhvatiti.

**U CSS-u svi `@import` moraju biti prije `@import "tailwindcss"`.**
Tailwind se razmota u stotine redaka i svaki `@import` iza njega ruši build.

---

## Dizajn

Paleta **"Lučka"** — riječka lučko-industrijska scena, ne generički zeleni
travnjak. Sve boje su CSS varijable u `globals.css`:

- `--pitch` `#0d3b40` duboka petrolej-tirkizna (glavna)
- `--chalk` `#dde2db` kamena podloga
- `--paper` `#f7faf6` kartice
- `--oxide` `#b5502a` hrđa (naglasak, koristi se štedljivo)
- `--oxide-light` `#e08a55` hrđa za tamne podloge
- `--card-yellow` / `--card-red` kartoni

Tipografija: **Archivo** (naslovi, težina 800, stisnut razmak), **Inter**
(tekst), **JetBrains Mono** (brojke), **Playfair Display italic** samo za
jednu naglašenu riječ u velikom naslovu (klasa `.naglasak`).

Potpisi stranice: grb = mini teren s kožnom loptom (`Grb.tsx`, lopta pada
1,8 s nakon učitavanja), animirani naslov Lokal–Arena, rezultat kao pločica
semafora (`.semafor`), nadnaslovi sekcija (`.oznaka-sekcije`), otkrivanje
sadržaja pri skrolanju (`Otkrivanje.tsx`), brojke koje se odbroje
(`Brojka.tsx`).

**Ikone moraju biti čitljive na 11–14 px** — pune plohe i jak kontrast.
Tanki potezi ispod ~1 px se na telefonima izglade i ikona postane kružić.

Prije promjena izgleda provjeri kontrast. Ranije su kartica i podloga imale
omjer 1,02 (praktički ista boja), pa je sve djelovalo plošno.

---

## Sezone

HNS svake sezone generira NOVE ID-jeve natjecanja (slug završava npr. `-2627`).
Prijelaz na novu sezonu:

1. semafor.hns.family → **Sezona: 2026/27 (ovo prvo!)** → Razina → Natjecanje → Traži
2. provjeri da su na stranici naši klubovi
3. upiši u `NATJECANJA` i `SEZONA` u `scraper_supabase.py`
4. promijeni sezonu u `derbi_tjedni_predlozak.sql`
5. ažuriraj `natjecanja.json`

Stara sezona ostaje u bazi. Naslovnica sama prepoznaje najnoviju sezonu i
broji samo odigrane utakmice, a stranica lige nudi birač sezona.

**Stanje 27.08.2026.:** sve četiri lige upisane su u scraper za 26/27.
3. NL Zapad (`114647051`, 15 kola) i 4. NL NS Rijeka (`114651788`, 13 kola)
imaju cijeli raspored u bazi, prvo kolo 3. NL 29.08.2026., a 4. NL
04.09.2026. Bilo je 211 utakmica; od 03.09.2026. ih je 198, jer je NK
Novalja napustila 4. NL NS Rijeka i njezinih 13 utakmica je obrisano.
Županijske su objavljene 27.08.2026.: 1. ŽNL PGŽ (`115499925`, 14 klubova)
i 2. ŽNL PGŽ (`115502657`, 6 klubova). Popisi klubova stoje u
`natjecanja.json` i po njima se natjecanje potvrđuje.

Migracija baze (`raspored_migracija.sql`) vrijedi za cijelu tablicu i ne
ponavlja se.

---

## U planu

Dogovoreno 19.09.2026., ovim redoslijedom. Prve dvije stvari idu čim se
Andrej vrati s puta, u četvrtak ili petak.

**1. Klik na rezultat na naslovnici.** Sada je klikabilan samo derbi, i
to vodi na kolo na stranici lige. Svaki redak rezultata treba voditi
izravno na stranicu TE utakmice, gdje već stoji zapisnik s postavama.
To je bolje od vođenja na ligu, jer ne traži drugo traženje. Posao je
mali i ne košta ništa, jer je stranica utakmice pripremljena unaprijed.
NAPRAVLJENO 28.09.2026. (`app/page.tsx`). Usput je `utakmiceKola` u
`lib/kolo.ts` postala generička: vraćala je uži tip `UtakmicaMin`, u
kojem `id` nije obavezan broj, pa gradnja nije prolazila. Ista zamka kao
u pravilu 3, uhvaćena lokalnim `npm run build` prije pusha.

**2. Imena igrača u postavama kao poveznice.** `PoveznicaIgraca` već
postoji, ali se u `components/Postava.tsx` ime ispisuje kao običan
tekst. Stranicu ima gotovo svaki igrač, jer se popis gradi i iz rang
liste nastupa (250 do 500 imena po ligi). VAŽNO: ime se pretvara u
poveznicu samo kad stranica stvarno postoji, inače ostaje običan tekst.
Bez te provjere se s vremenom nakupe mrtve poveznice, jer se igrač
prepoznaje po imenu.
NAPRAVLJENO 28.09.2026., na STRANICI UTAKMICE. Provjera je
`slugoviIgracaLige` u `lib/igraci.ts`: čita rang-liste strijelaca,
kartona i nastupa samo za ligu i sezonu te utakmice, dakle iste liste iz
kojih nastaje stranica igrača, pa poveznica ne može voditi na "nije
pronađeno". Isto vrijedi i na STRANICI LIGE (`slugoviIzStatistika`):
ondje je popis nastupa 14.09.2026. bio maknut radi štednje, a na Pro
planu je vraćen upravo za ovo. U bočni stupac, koji radi u pregledniku,
nastupi se i dalje NE šalju, da ne putuju uz svaku stranicu.

**Scraper ne broji žuti prije drugog žutog.** Dogovoreno za ponedjeljak
26.10.2026., a na Andrejevu uputu NAPRAVLJENO odmah, u subotu 24.10.
`ucinci_iz_zapisnika` takav žuti preskače i pamti ga u
`zuti_uz_iskljucenje`, a kočnica (`zaostaje_za_sluzbenom`) kod žutih
oprašta manjak do tog broja, isto kao što za golove oprašta preko
`potvrdjeno_zapisnikom`. Ispis pokretanja javlja kad HNS na stranici
natjecanja broji više. Prvi suhi prolaz s novim kodom, isti dan, nije
javio nijednu takvu razliku ni u jednoj od tri lige, a lista iz zapisnika
otišla je na stranicu: dakle ni HNS na stranici natjecanja te žute ne
broji, i naš je zbroj do tada bio jedini koji ih je brojao. Oproštaj u
kočnici ostaje kao zaštita. `najava_kola()` i `pregled_kola()` u `na_pragu`
sada pokazuju igrače s tri, sedam i jedanaest žutih, ne samo s tri.
Čuva `test_rang_liste_iz_zapisnika.py`, s Buršićevim slučajem.

**Članci dosegljivi s više mjesta na stranici.** Drugi dio posla oko
indeksiranja, prvi je bio redoslijed u sitemapu (vidi gore,
16.10.2026.). Tražilice idu za poveznicama, a stariji članak nije bio
dosegljiv gotovo niotkud: s naslovnice se vide zadnji, dalje treba
otvoriti novosti. Dvije stvari:

- sa stranice utakmice poveznica na PREGLED TOG KOLA, ako postoji.
  NAPRAVLJENO 26.10.2026. Slug najave i pregleda nosi i ligu i sezonu
  (`pregled-7-kola-3-nl-zapad-2627`), pa se SLAŽE umjesto da se dohvaća
  popis članaka lige i traži u kodu; `clanciKola` u `lib/clanci.ts`
  vraća nula do dva retka s dva stupca. Nakon odigranog kola poveznica
  vodi na pregled, prije njega na najavu, a kad ni jednog ni drugog
  nema, nema ni poveznice.
- sa stranice kluba poveznica na članke u kojima se taj klub spominje.
  NIJE NAPRAVLJENO, i to ne zbog vremena nego zbog nalaza.

KLUBOVI SE U TEKSTOVIMA PIŠU BEZ PREFIKSA. Provjereno 26.10.2026. nad
mapom `clanci/`: "NK Vinodol" se pojavljuje JEDNOM, a "Vinodol" 57 puta.
U bazi klub stoji punim imenom, pa bi traženje po imenu iz baze
(`ilike` nad tekstom) promašilo gotovo sve.

Skraćivanje imena nije trivijalno i ne smije se pogoditi napamet:

```
NK Vinodol          -> Vinodol          prva riječ je dovoljna
NK Pazinka-Pazin    -> Pazinka          u tekstu i Pazinka i Pazinka-Pazin
NK Jadran-Poreč     -> Jadran           nalazi i puni oblik
NK Naprijed (H)     -> Naprijed         zagrada se mora maknuti
NK OŠK Omišalj      -> prva riječ daje OŠK, a treba Omišalj
NK Stari grad Rijeka-> prva riječ daje Stari
```

Kriva pravila ovdje ne daju praznu stranicu nego KRIVE POVEZNICE, na
članke koji taj klub ne spominju, a to je gore od nijedne. Zato se prije
pisanja koda mora napraviti popis kratkih imena po klubu i provjeriti ga
nad stvarnim tekstovima. Jeftina i sigurna međuvarijanta, ako se žuri:
na stranici kluba prikazati članke NJEGOVE LIGE, kao što ih već prikazuje
bočni stupac stranice lige.

Vrijedi isto pravilo kao kod imena igrača u postavama: poveznica se
ispisuje samo kad članak stvarno postoji, nikad napamet, da se s
vremenom ne nakupe mrtve poveznice. Pola alata već postoji:
`koloNajave` i `koloPregleda` u `lib/clanci.ts` čitaju broj kola iz
sluga, zasad samo za naslovnicu (`components/OvajVikend.tsx`). Vezu
članka i kola svejedno provjeri u bazi prije pisanja koda, ne pogađaj
po nazivu.

**3. Tražilica na naslovnici**, za igrače i klubove. Popis se priprema
pri gradnji kao jedna datoteka, a pretraživanje ide u pregledniku, pa
ne troši ništa na poslužitelju. Datoteka je stotinjak kilobajta, pa se
učitava tek kad korisnik klikne u polje, ne odmah s naslovnicom.
NAPRAVLJENO 01.10.2026. Popis je `app/pretraga.json/route.ts` (gotova
datoteka, osvježava se najviše jednom na sat), slaže se iz istih
funkcija kao stranice kluba i igrača (`dohvatiKlubove`, `dohvatiIgrace`),
pa nijedan pogodak ne vodi na "nije pronađeno". Polje je
`components/Trazilica.tsx`, u Herou ispod uvodne rečenice. Traži se po
početku riječi, bilo kojim redom i bez kvačica ("jos kar", "zminj").
Kad baza pri osvježavanju ne vrati ništa, ruta baci grešku, pa Next
zadrži zadnji ispravan popis umjesto da sat vremena poslužuje prazan.

**4. Momčad kola, ponedjeljkom.** Izvedivo, ali NE automatski. U bazi
nema ocjena igrača, obrana ni asistencija, pa računalo ne može znati
tko je bio najbolji; automatski izbor bi bio popis strijelaca
pobjedničkih momčadi, što nije isto. Zato se radi ovako: iz podataka se
pripremi popis KANDIDATA (strijelci kola, vratari momčadi bez
primljenog gola, igrači pobjedničkih momčadi, isključeni otpadaju),
Andrej odabere jedanaestoricu, a stranica ih prikaže na terenu u
formaciji, s grbovima i poveznicama na igrače. Ovo je jedini od četiri
zahvata koji traži novu tablicu u bazi.

NOVA TABLICA TREBA GRANT. Supabase je 23.09.2026. javio e-poštom da od
30.10.2026. nove tablice u shemi `public` više ne dobivaju pristup
preko Data API-ja sami od sebe. Postojeće tablice ostaju kakve jesu.
Bez `grant` naredbe stranica i scraper novu tablicu ne vide (API vraća
"permission denied"). Zato u ISTU datoteku koja stvara tablicu ide i:

```
grant select on public.<tablica> to anon, authenticated;
grant select, insert, update, delete on public.<tablica> to service_role;
```

Primjer iz Supabaseova maila daje i `insert, update, delete` ulozi
`authenticated`. To se kod nas namjerno NE radi: na stranicu se nitko
ne prijavljuje, upis ide samo kroz SQL Editor ili scraper
(`service_role`), pa pravo pisanja ne treba otvarati nikome drugom.
Uz grant ide i RLS s politikom samo za čitanje, kao kod `clanci`.

Nijedna od ove četiri stvari nije tražila Pro plan. Zapisano da se
kasnije ne pomiješa: Pro je kupljen radi mira, a ne zato što se ovo
drukčije ne bi dalo napraviti.

- Proširenje na druge lokalne sportove

Trofej Terzić-Strukan (ljestvica strijelaca svih liga) više nije u planu;
Andrej ga je 24.08.2026. skinuo s popisa. Ne predlagati ga ponovno.

**Veće izmjene se ne objavljuju subotom i nedjeljom**, dok se igra.
Ponedjeljak ili utorak, da eventualna greška ne padne usred kola.

## Pisanje najava i pregleda

**Grbovi klubova na slikama najava i pregleda: Andrejeva odluka.**
28.09.2026. Andrej je odlučio da se na tim slikama koriste PRAVI grbovi
klubova, s vlastitom obradom (okvir, izbočenje, sjena), izričito na svoju
odgovornost. Prije toga je upozoren da grbovi nisu dio dopuštenja koje je
dao HNS i da je izmijenjen grb i dalje znak kluba. Odluka vrijedi samo za
te slike; na samoj stranici grbova i dalje nema dok on ne kaže drukčije.
Grbove skida posao "Grbovi klubova" (`alati/najave/preuzmi_grbove.py`).
Izgled je odabrao isti dan: grb uz ime, s bijelim okvirom po obrisu,
izbočenjem i sjenom, BEZ podloge u obliku štita (i ta je probana i
odbijena). Od tada su grbovi zadani na svim novim slikama najava i
pregleda; pojedino kolo ih gasi poljem `"grbovi": false`.

**Nova sezona je zanimljivija od prošle.** Do 07.09.2026. su najave bile
pretrpane međusobnim ogledima iz prošle sezone. Andrej je tražio obrnuto:
težište je na dosadašnjim rezultatima momčadi u tekućoj sezoni, a
prošlosezonski susreti se spominju samo kad stvarno nešto govore. Ne mora
biti riječ o međusobnim ogledima.

**Najava gleda UNAPRIJED, ne prepričava prošlo kolo.** 25.09.2026.
Andrej je prvu verziju najave 4. kola 1. ŽNL vratio s napomenom da
odlomci "ispadaju kao pregled a ne najava": svaki je počinjao nizanjem
rezultata i strijelaca iz prošlog kola. Prepisana verzija je prošla uz
"takve najave piši i ubuduće u tom stilu". Kako izgleda:

- Odlomak počinje onim što je NA KOCKI u tom susretu: što pobjeda znači
  za poredak ("pobjedom bi preskočio gosta", "može pobjeći na pet
  bodova", "izravan dvoboj za gornju polovicu").
- Forma se daje kao UČINAK KOD KUĆE ILI U GOSTIMA, izračunat iz rezultata
  sezone ("na Gradskom stadionu ove sezone ne gubi: dvije utakmice, dvije
  pobjede, uz gol razliku 6:1", "jedinu pobjedu upisala je upravo u
  gostima"). To je aritmetika nad bazom, ne procjena.
- Prošlo kolo ide najviše jednom rečenicom, i to kao povod ("dolazi
  nabrijan nakon prve pobjede, izborene u trećoj minuti nadoknade").
- Kad netko ne igra (slobodan, odgođeno), kaže se što to znači za
  ostale ("dok Rab ovaj vikend ne igra").
- I dalje vrijedi pravilo 5: ništa što nije u bazi ili od Andreja.
- Precizno kod usporedbi: dva kluba s istim brojem pobjeda nisu "isti"
  ako jedan ima bod više, pa se to kaže ("po jednu pobjedu, a Risnjak
  bod više").

Primjer je `sql/najava_4_kola_1_znl_2627.sql`.

**Ne piše se tko je jedan žuti karton od kazne.** Andrejeva uputa od
19.11.2026., da tekst bude kraći: u najavama i pregledima više nema
rečenica "X i Y jedan su žuti karton od kazne", ni onih o igračima sa
sedam žutih. Piše se samo tko PAUZIRA (isključenje, četvrti žuti) i tko
se vraća nakon odrađene kazne. Polje `na_pragu` i dalje se čita, ali
samo zato da se usporedbom nađe tko je u kolu dobio četvrti žuti.

**Vodeći strijelac iz `najava_kola()` nije cijela slika.** Ta funkcija po
klubu vraća SAMO JEDNOG igrača, onog s najviše pogodaka. Kraljevica je
07.09.2026. imala trojicu s po dva pogotka (Znamenaček, Bosančić,
Čabrijan), a najava je spomenula samo prvoga, pa je ispalo neprecizno.
Puni popis strijelaca po klubu stoji u `pregled_kola()`, u polju
`strijelci.poredak`, i odande se uzima.

Iz istog razloga se ne tvrdi da je netko "jedini strijelac" kluba: najava
o tome nema podatak.

**Polje `suspendirani` u `najava_kola()` je uvijek prazno.** Funkcija
gleda unaprijed i ne može znati isključenja. Isključeni igrači za sljedeće
kolo dolaze iz `pregled_kola()` prošlog kola, iz
`posljedice_za_sljedece_kolo`.

**U ligi s neparnim brojem klubova reci tko je slobodan.** Otkad je NK
Novalja napustila 4. NL NS Rijeka, ostalo je trinaest klubova, pa svako
kolo jedan ne igra. Najava 2. kola 2026/27 to nije spomenula, iako je
Otoččevo slobodno prvo kolo bilo tema. Slobodan klub se vidi tako da se
iz popisa klubova lige izbaci onih dvanaest koji su na rasporedu tog
kola. U 2. kolu je slobodan bio NK Žminj.

**Mjesto u lokativu: "u Baški", ne "u Baškoj".** 11.10.2026. je u
pregledu 6. kola 1. ŽNL i u članku o derbiju pisalo "u Baškoj", a Andrej
je to ispravio. Vihor igra u Baški (SRC Zablaće). Kod imena mjesta koja
nisu pridjevi ne pogađa se pridjevski nastavak: Baška, u Baški; Draga, u
Dragi; Krk, u Krku. Kad nisi siguran, pogledaj kako je mjesto napisano u
ranijim člancima ili pitaj.

**Andrejevi nogometni izrazi prepisuju se doslovno.** Kad Andrej pošalje
bilješke s utakmice (prvi put 11.10.2026., Stari grad Rijeka - Mune), od
njih se slaže tekst, ali se njegovi stručni izrazi NE zamjenjuju
sinonimima. "Lopta u prostor" ostaje "lopta u prostor", a ne "pustio",
"uposlio" ili "namjestio". Isto vrijedi za svaki drugi izraz kojim
opisuje akciju: on zna kako se to na terenu kaže, a prepričani izraz
zvuči kao da je pisao netko tko utakmicu nije gledao. Mijenja se samo
red riječi i padež, da rečenica bude cijela.

**Kazne se provjeravaju u glasniku saveza, poslom "Glasnik saveza".**
Semafor kazne ne prikazuje. Izriče ih stegovni sudac Nogometnog saveza
PGŽ i objavljuje u tjednom glasniku na nspgz.hr (PDF ugrađen u stranicu),
a na kraju svakog glasnika stoji tablica "Neodrađene suspenzije" s brojem
utakmica koje igrač još mora odraditi. Sesija s Claudeom do nspgz.hr ne
doseže, pa glasnike čita posao "Glasnik saveza" (`.github/workflows/
glasnik.yml`, alat `alati/glasnik.py`): zadaju se imena, a on ispiše
svaki red u kojem se pojavljuju. Za 2. ŽNL u polje adrese ide popis
`https://www.nspgz.hr/glasnik/2-zupanijska-nogometna/`.

GLASNIKA ZA 4. NL NA NSPGZ.HR NEMA. 26.11.2026. je posao četiri puta
zaredom pao s greškom 404, na četiri pogođene adrese
(`4-nogometna-liga`, `4-nl-ns-rijeka`, `cetvrta-nogometna-liga`,
`4-nogometna-liga-ns-rijeka`). Nijedna ne postoji, jer je nspgz.hr
stranica županijskog saveza i nosi glasnike SVOJIH natjecanja, dakle
županijskih liga. Adresa se ne pogađa: svako palo pokretanje šalje
Andreju e-poštu, pa četiri pokušaja znače četiri maila.

ZA 4. NL ANDREJ GLASNIK POŠALJE KAO PDF U RAZGOVOR, i to je dogovoreni
put od 26.11.2026. On ga nađe i preuzme sam, a Claude ga pročita
izravno iz razgovora, bez pokretanja posla. Isto vrijedi za svaki
glasnik koji posao ne može dohvatiti. Razlika prema poslu je u tome što
posao pretražuje imena kroz više glasnika odjednom, a ovako se vidi
samo ono što je poslano, pa se pita kad treba i raniji broj.

Prva provjera, 16.10.2026., potvrdila je Žunića (Vihor), kojem je nakon
6. kola ostala još jedna utakmica, i otkrila dvije kazne kojih u
podacima sa Semafora nema: Mateo Vukelja (Vrbovsko) pauzira zbog
četvrtog žutog kartona, a Sanel Kuši (Stari grad Rijeka) ima suspenziju
do 31.10.2026. Vukelja pokazuje da je i u 1. ŽNL prag četiri žuta, što
je 24.10.2026. potvrdio i pravilnik HNS-a (vidi "Pravilo za žute
kartone" niže). Prije svake najave 1. i 2. ŽNL pokreni ovaj posao s imenima
isključenih i igrača s tri ili više žutih.

**GLASNIK 4. NL NS RIJEKA STIŽE OD ANDREJA, NE S WEBA.** Dogovoreno
26.11.2026. Glasnik te lige izdaje NS Primorsko-goranske županije
(potpisuju ga povjerenik natjecanja Robi Fonović i disciplinski sudac
Darko Banić), ali na nspgz.hr nije dosegljiv s adrese koju znamo:
popis `/glasnik/` izlistava samo 1. ŽNL, a `/glasnik/4-nl-ns-rijeka/`,
`/glasnik/cetvrta-nogometna-liga/` i `/glasnik/4-nogometna-liga-ns-rijeka/`
vraćaju 404 (provjereno 26.11.2026. poslom "Glasnik saveza"). Zato
Andrej glasnik ŠALJE KAO PDF u razgovor, prije svake najave.

PRIJE SVAKE NAJAVE 4. NL PITAJ ZA GLASNIK ako nije stigao. Bez njega se
kazne mogu izvesti samo iz zapisnika, dakle samo automatske (četvrti
žuti, isključenje), a to NIJE cijela slika. Najava 13. kola napisana je
26.11.2026. bez glasnika i promašila je dvojicu: Robin Krota i Filip
Prodan (obojica Umag-CC Umago) imali su neodrađenu kaznu iz ranijih kola,
a Umag je prošlo kolo bio slobodan, pa se iz zapisnika 12. kola nisu
vidjeli. Uz to je Roku Čargonji (Borac) izrečena zabrana na DVIJE
utakmice, a iz crvenog kartona se pretpostavlja jedna.

Što glasnik ima, a zapisnik nema:

```
tablica "NEODRADENE SUSPENZIJE"   tko jos ima kaznu i koliko utakmica
                                  (crveno = iskljucenje, zuto = 4. zuti)
zapisnik disciplinskog suca       razlog i duljina svake kazne
rezultati i tablica kola          sluzbena potvrda nasih brojki
lista strijelaca i autogolova     isto, za provjeru rang-lista
```

KAZNA IZ RANIJEG KOLA PREŽIVI SLOBODNO KOLO. Klub koji je bio slobodan
ne odrađuje ništa, pa mu igrači ostaju na popisu. Zato se popis
neodrađenih suspenzija čita CIJELI, ne samo redci klubova koji su
prošlo kolo igrali.

Glasnik 13 (25.11.2026.) potvrdio je i da se naša izračunata tablica
nakon 12. kola poklapa sa službenom u svemu, klub po klub, uključujući
Umagovih -3 i broj odigranih utakmica. Isto i lista strijelaca.

KAD SE SEMAFOR I GLASNIK RAZIĐU, VRIJEDI GLASNIK. Andrejeva odluka od
26.11.2026. Povod: crveni karton Roka Čargonje u Mladost Fažana - Borac
(12. kolo). Semafor ga je u zapisniku stavio u 72. minutu, a glasnik
kaže 55., uz obrazloženje da je isključen zbog vrijeđanja glavnog suca.
Zapisnik u bazi i pregled 12. kola ispravljeni su na 55'. Kod Marka
Krznarića se oba izvora slažu (50' i 55'), pa razlaz nije bio pomak
cijelog zapisnika nego jedan podatak.

**Isključenje zna trajati više od jednog kola.** Ante Žunić (Vihor),
isključen u 5. kolu 1. ŽNL 2026/27, propustio je 6. i 7. kolo, a to je
Andrej rekao, ne zapisnik. Duljinu kazne zapisnik ne kaže, pa se za
isključene piše samo da propuštaju sljedeće kolo, a dulju kaznu samo kad
je Andrej javi. Prije pisanja pregleda pogledaj i isključene iz
prethodnih kola koji u ovom kolu nisu igrali.

**Ne piše se "žuto-crveni karton".** Taj izraz Andrej ne koristi; kaže
da ne postoji. Drugi žuti karton opisuje se onako kako se i govori:
"nakon drugog žutog kartona" ili "igrač je isključen". Funkcija
`pregled_kola()` u polju `crveni_kartoni` vraća vrstu "žuto-crveni
karton", ali to je oznaka u podacima, a ne tekst za stranicu, pa se pri
pisanju prevodi.

**Žuti kartoni po pojedinoj utakmici ne izlaze iz `pregled_kola()`.**
Ona vraća samo isključenja, a žute daje kao zbroj za cijelu sezonu, u
`statistike`. Za sažetak jedne utakmice čitaju se iz postava, upitom nad
`postava_domacin` i `postava_gost` (primjer stoji na dnu datoteke
`sql/sazetak_vrbovsko_goranin_2_kolo.sql`).

**Pravilo za žute kartone: kazna nakon SVAKOG četvrtog, u svim ligama.**
Andrej je prag od četiri za 3. NL Zapad potvrdio 24.09.2026., a cijelo
pravilo pronađeno je 24.10.2026. u Disciplinskom pravilniku HNS-a
(hns.family/files/documents/32918) i u propozicijama 3. NL za 2026/27
(Glasnik HNS-a 32/2026). Oba je pročitao posao "Glasnik saveza", kojem se
u polje adrese može dati i izravna adresa PDF-a.

- Članak 21: automatska kazna zabrane igranja jedne utakmice "nastaje
  poslije svake četvrte sudačke opomene", na bilo kojem stupnju
  natjecanja. Dakle kazna ide uz 4., 8. i 12. žuti. Peti, šesti i sedmi
  ne donose ništa; sedmi znači "jedan od kazne", kao i treći.
- Vrijedi za SVE četiri lige, ne samo za 3. NL. Vukelja (Vrbovsko,
  1. ŽNL) je to već pokazao.
- Kazna se odrađuje na prvoj sljedećoj prvenstvenoj utakmici istog
  natjecanja (članak 23). Prvenstvo i kup broje se ODVOJENO, pa žuti iz
  kupa ne ulaze u prvenstveni zbroj.
- Opomene se ne prenose u sljedeću sezonu.
- Članak 24: igraču isključenom nakon dva žuta na istoj utakmici te se
  dvije opomene NE upisuju, upisuje se samo isključenje. Žuti prije
  drugog žutog zato se ne broji prema pragu.

Članak 24 je potvrđen i u praksi: Gabriel Buršić (Pazinka) je po našem
zbroju četvrti žuti dobio u 7. kolu, a igrao je u 8. i 9. kolu. Njegov
žuti s Naprijeda (5. kolo, kad je isključen nakon drugog žutog) HNS nije
brojao. Pravi četvrti dobio je tek u 10. kolu, protiv Krka.

Naš zbroj u bazi taj žuti je do 24.10.2026. brojao, pa su brojke u
ranijim tekstovima kod tih igrača za jedan veće. Od tada ga ne broji (vidi
"U planu"), pa se brojke iz baze uzimaju kakve jesu. Igrači kojih se to
ticalo, u 2026/27 do 10. kola:
3. NL Zapad Jurešić (Krk), Simonaj (Halubjan), Buršić (Pazinka), Depeder,
Šupraha i Znamenaček (Kraljevica), Kalizan (Buje), Tomljanović (Nehaj),
Mohorovičić (Lokomotiva) i Radman (Jadran-Poreč); 1. ŽNL Kordić (Rab),
Štefša, Yankelevych i Delić (Rikard Benčić) te Kinkela (Draga); 2. ŽNL
Knaus (Polet); 4. NL NS Rijeka (do 8. kola) Peteh i Mršić (Funtana),
Urošević (Mladost Fažana), Borić (Umag-CC Umago), Kolega (Cres) i Laginja
(Klana). U 4. NL nijedan od njih nije bio blizu praga, a objavljeni
tekstovi o toj ligi spominju ih samo kao isključene, što je točno, pa
ondje ispravaka nije bilo. Popis se dobije poslom "Ispis kola" s kolom
"sve" i traženjem `karton_zutocrveni`. Zbog toga je 24.10.2026. ispravljen
pregled 10. kola 3. NL: Buršić pauzira, a Depeder i Šupraha nisu jedan
žuti od kazne nego dva.

Pazi i na to da polje `na_pragu` u `pregled_kola()` pokazuje samo igrače
s TRI žuta; oni koji su baš u tom kolu dobili četvrti ne ulaze ni u
`na_pragu` ni u `suspendirani`, pa ih treba naći usporedbom s prošlom
najavom ili pregledom.

Kazne koje izrekne stegovni sudac (isključenja, suspenzije) i dalje se
provjeravaju u glasniku, kako stoji gore.

**10. KOLO 2. ŽNL PGŽ ODIGRANO JE 22.11.2026., OSIM GOMIRJE - GORANKA.**
Ta je utakmica i dalje odgođena, bez novog termina (u bazi ODG.). Pregled
10. kola objavljen je 22.11.2026.; Mrkopalj je tom pobjedom jesenski prvak
(Andrejeva formulacija). Kad Gomirje - Goranka dobije termin ili se
odigra, ovu stavku obriši.

**ZAOSTALE UTAKMICE 1. ŽNL PGŽ, STANJE 05.12.2026.** Rab - Goranin
(4. kolo) odigrana je 5.12.2026., 1:2, i Goranin je s 31 bodom jesenski
prvak. Turbina - Stari grad Rijeka (12. kolo) odigrana je 6.12.2026., 2:1, a
Stari grad je od 28. minute igrao s dvojicom manje (Bakula i Kuši
isključeni). Članak o njoj Andrej nije tražio. Bez termina, u bazi
kao ODG.: Vrbovsko - Zamet, Rab - Draga, Omladinac Vrata - Rikard Benčić i
Zamet - Rab (13. kolo). Ni glasnik ih ne zakazuje: Glasnik 14 (1. ŽNL)
ima tablicu "RASPORED ZAOSTALIH UTAKMICA" i u njoj su samo Rab - Goranin
i Turbina - Stari grad Rijeka (provjereno poslom "Glasnik saveza"
04.12.2026.). U 2. ŽNL Glasnik 12 za Gomirje - Goranka piše samo
"odgođena", bez termina. Kad se koja odigra ili dobije termin, ispravi
ovu stavku.

**NEHAJ - PAZINKA-PAZIN I KRALJEVICA - JADRAN-POREČ, 15. KOLO 3. NL
ZAPAD, ODGOĐENE ZBOG ORKANSKE BURE (28.11.2026.).** Obje se igraju u
SUBOTU 20.02.2027. U 14:30, tjedan dana prije nastavka prvenstva: Nehaj -
Pazinka-Pazin u Senju, Kraljevica - Jadran-Poreč na Minti. Termine je
Andrej pročitao na Semaforu 04.12.2026. i upisani su poslom "Termin u
bazu" uz odgoda "da". Kad se odigraju, ovu stavku obriši.

**GLASNIK 3. NL ZAPAD IZDAJE HNS SREDIŠTE RIJEKA, NE NS PGŽ.** Na nspgz.hr
ga nema, pa ga posao "Glasnik saveza" s popisa ne nalazi. Objavljuje se
na hns.family kao PDF ("Glasnik N.pdf", npr. broj 9 je
hns.family/files/documents/33561/), svaki broj pod svojim brojem
dokumenta koji se ne da pogoditi. Zato ga Andrej pošalje u razgovor ili
da adresu PDF-a. DOGOVORENO 26.11.2026.: prije svake najave 3. NL Andrej
pošalje najnoviji glasnik kao PDF, a Claude iz njega uzme isključenja,
duljinu kazni i četvrte žute. Za 1. i 2. ŽNL to ne treba, glasnik čita
posao "Glasnik saveza". Izlazi nakon svakog kola i ima rezultate, akumulirane
opomene i odluke disciplinskog suca za to kolo. Glasnik 15 (25.11.2026.):
Elvis Krasniqi (Banjole), isključen u 14. kolu, kažnjen je zabranom
igranja na TRI prvenstvene ili kup utakmice, od 15.11.2026., dakle
propušta 15. kolo, Lokomotiva - Banjole (5.12.) i jednu utakmicu u
proljeće. Glasnik 14 (19.11.2026.): Karlo Josipović (Lokomotiva),
isključen u 13. kolu nakon dva žuta, kažnjen je jednom utakmicom, koju
je odradio u 14. kolu na Pušći.

**ZAOSTALE UTAKMICE 4. NL NS RIJEKA, TERMINI UPISANI 04.12.2026.** Andrej
je poslao snimke zaslona Semafora za 6., 11. i 13. kolo, pa su svi novi
termini upisani poslom "Termin u bazu" uz odgoda "da". Stranica im zato
piše ODG. i novi termin.

```
11. kolo   Borac (Ba) - Zminj       27.02.2027. 15:00   Krasica
13. kolo   Stinjan - Cres           27.02.2027. 15:00   Fortin, Stinjan
13. kolo   Borac (Ba) - Rjecina     30.03.2027. 17:00   Krasica
```

Tri stvari uz taj upis:

- NIJEDNA NIJE PROMAKLA. Provjera istog dana (posao "Preračunaj
  ljestvice", radnja `provjeri`) kaže: 78 utakmica u bazi, 74 s
  rezultatom. Dakle neodigrane su točno ove četiri. To je jeftina
  kočnica i radi se svaki put kad se nabraja što je zaostalo, umjesto
  da se nabraja napamet.
- CRES - MLADOST FAŽANA JE U BAZI STAJAO NA 13:30, a Semafor pokazuje
  13:15, pa je vrijeme ispravljeno. Termin koji je jednom upisan ne
  znači da se nije promijenio.
- ŠTINJAN - CRES SE VRAĆA NA FORTIN. Prije odgode bio je premješten na
  SRC Valkane u Pulu, jer je Fortin bio poplavljen, i tako je stajao u
  bazi. Novi termin ga vraća kući, pa se o Valkanama u tekstovima više
  ne piše.

Obje odgode 13. kola bile su zbog orkanske bure, i to se smije napisati
(Andrejeva uputa od 28.11.2026., iznimka od pravila 5): Borac (Ba) -
Rječina zbog bure na Krasici, a Štinjan - Cres zato što Cres nije mogao
otputovati, jer su trajektne linije zbog iste bure bile obustavljene.

Kad se koja utakmica odigra, njezin redak se briše iz ovog popisa.

**VIJESTI IZVAN BAZE, ZA ZIMSKE ČLANKE O 4. NL.** Zimi se pišu članci o
prijelaznom roku (predložak i slike su u `alati/transferi/`), pa Andrej
usput šalje objave klubova i portala. Sve ispod je od njega izričito, pa
se smije napisati (pravilo 5). Svaka stavka se briše kad uđe u tekst.
Nasljednici, odredišta i iznosi se NIKAD ne pogađaju; piše se samo ono
što u objavi stoji.

- DAMIR BURŠIĆ VIŠE NIJE TRENER SMOLJANACA SLOBODE. Objava IstraSporta
  (istrasport.eu), Andrej poslao 02.12.2026.: klub iz Svetvinčenta i
  dosadašnji trener prve momčadi sporazumno su završili suradnju, mirno i
  zajedničkim dogovorom, nakon jesenskog dijela prvenstva. Buršić je kao
  trener Smoljanaca stajao i u zapisniku 13. kola, 28.11.2026., pa je
  rastanak nakon toga. Nasljednik nije poznat.
- LEON ČIČAK ODLAZI IZ UMAGA-CC UMAGO. Objava samog kluba na Facebooku,
  Andrej poslao 04.12.2026.: vratar odlazi nakon razdoblja u kojem je
  branio boje kluba, uz zahvalu i poruku da su mu vrata kluba uvijek
  otvorena. Novi klub nije naveden. Kod nas stoji u zapisniku 11. kola
  (Ližnjan - Umag), s brojem 30, kao vratar.
- DEAN MANOJLOVSKI POJAČAO MLADOST FAŽANU. Objava koju je Andrej poslao
  27.12.2026.: klub je tijekom zimske stanke krenuo s osnaživanjem
  kadra, a novo ime u svlačionici momčadi trenera Zorana Peruška je
  iskusni 37-godišnji Manojlovski, rođen 24.03.1989. u Kotoru. Poznato
  je lice na istarskim travnjacima, a dosad je nosio, između ostalih,
  dresove Velog Vrha, Vodnjana i Muntića, kojem je bio i kapetan. U
  prošloj sezoni za Muntić je upisao 25 prvenstvenih nastupa, svaki put
  u početnih jedanaest, uz sedam pogodaka; ove jeseni je odigrao dvije
  prvenstvene i jednu kup-utakmicu, ukupno 270 minuta. Peruško je još
  tijekom prosinca isticao potrebu za povećanjem brojnosti kadra. U
  našoj bazi Manojlovskog nema, jer Muntić nije u našim ligama, pa se
  te brojke uzimaju iz objave, a ne iz baze.

**VIJESTI IZVAN BAZE, ZA ZIMSKE ČLANKE O 3. NL ZAPAD.** Isto pravilo kao
za 4. NL gore: sve je od Andreja izričito, smije se napisati, ali objava
se NE PREPISUJE DOSLOVNO, nego se preinači i uklopi u tekst. Svaka stavka
se briše kad uđe u tekst.

- ROBERT JANDREK IZ NAPRIJEDA (H) U LOKOMOTIVU (R). Objava koju je Andrej
  poslao 28.12.2026., za budući članak o transferima, a i za jesen
  Lokomotive (čet 7.01.). 31-godišnji ofenzivac s prvoligaškim iskustvom
  prešao je u Lokomotivu dogovorom dvaju klubova, a objava kaže da je to
  početak suradnje Naprijeda i Lokomotive. Ove jeseni za Naprijed 14
  prvenstvenih nastupa i pet golova, prošle sezone 14 golova u 28
  utakmica. Rođen 30.08.1995. u Sinju. Omladinski pogon: Junak (Sinj),
  Omladinac Vranjic, Glavice, Hajduk i zagrebačka Lokomotiva, gdje je
  odradio zadnju juniorsku sezonu. Nakon seniorske afirmacije u Junaku
  vratio se u Hajduk: za drugu momčad 44 nastupa i 18 golova, za prvu
  devet prvoligaških nastupa. Igrao je još za Dugopolje, Hrvace, Krško
  (Slovenija), Ilzer SV (Austrija) i Posušje (prva liga BiH), a prije
  dolaska na Hreljin u ljeto 2025. za Omiš, 18 prvenstvenih utakmica i
  šest golova. Objava ističe brzinu, polivalentnost, iskustvo iz najviših
  rangova triju država i dobru realizaciju. Brojke iz baze (nastupi i
  golovi za Naprijed) provjeriti poslom "Igrači kluba" prije pisanja.

**ZIMSKA SERIJA KLUBOVA, OD 14.12.2026. DO 19.02.2027.** Andrejev plan od
13.12.2026.: do proljeća jedan članak po klubu, klub i njegov pregled
polusezone, svih 49 klubova (16 iz 3. NL, 13 iz 4. NL, 14 iz 1. ŽNL i 6
iz 2. ŽNL), uz pauzu 24. do 26.12. te 31.12. i 1.1. Na Andrejevu uputu
serija je razvučena do 19.02.2027., dan prije prve utakmice proljeća
(Nehaj - Pazinka-Pazin i Kraljevica - Jadran-Poreč, 20.02.), pa razmaci
nisu jednaki: 49 članaka u 63 dana, otprilike svaki četvrti dan bez
objave. Raspored po danima stoji u `planovi/zimska-serija-klubova.txt`:
lige redom 3. NL (14.12. do 7.1.), 4. NL (9.1. do 24.1.), 1. ŽNL (25.1.
do 11.2.) i 2. ŽNL (13.2. do 19.2.), a unutar lige od dna prema vrhu
jesenske ljestvice.

**Nakon objavljenog pregleda ide provjera promjena u ljestvicama.** Posao
"Preračunaj ljestvice", radnja `promjene`, s upisanim brojem kola. Ispiše
komu je u tom kolu narastao broj golova ili kartona i provjeri zbroj
golova. Ne mijenja ništa u bazi. Puni opis stoji gore, u odjeljku o tome
što se nakon prijepisa računa samo.

**Sažetak uz zapisnik NIJE članak.** Kratak osvrt na pojedinu utakmicu,
onaj koji stoji ispod zapisnika na stranici utakmice, ide u stupac
`utakmice.tekst_clanka`, dakle u redak te utakmice. Tablica `clanci` je
za novosti, koje imaju svoju stranicu i karticu. Ovo je 13.09.2026.
jednom već zamijenjeno, pa je osvrt na derbi bio napisan kao zaseban
članak umjesto kao sažetak uz utakmicu.

**Nemoj pisati "klubovi se u našoj bazi dosad nisu sastali".** Čitatelja
naša baza ne zanima. Kad međusobnih susreta nema, o njima se jednostavno
ne piše, ili se, ako je klub nov u rangu, to kaže kao vijest.

**Posao je podijeljen po ligama, po sesijama.** 10.10.2026. Andrej je
rekao da ovu sesiju koristi ISKLJUČIVO za 4. NL NS Rijeka: scrapanje,
najave kola, preglede kola, slike kola i objavu članaka za tu ligu. To
je sesija koja je istog dana napisala i objavila pregled 6. kola 4. NL
(`clanci/pregled-6-kola-4-nl-ns-rijeka-2627.txt`). Ostale tri lige
(3. NL Zapad, 1. ŽNL PGŽ i 2. ŽNL PGŽ) radi druga sesija, ona koju
Andrej zove "glavna sesija".

Praktične posljedice:

- Kad u ovoj sesiji kaže "pokreni scraper" ili "napiši pregled kola",
  bez imena lige, misli na 4. NL NS Rijeka.
- Prije pisanja se pogleda je li za to kolo članak već napisan: druga
  sesija je jednom već napisala pregled 5. kola 4. NL, pa ga ne treba
  pisati dvaput. Provjera je popis u mapi `clanci/` i radnja `provjeri`
  u poslu "Članak u bazu".
- Izmjene koda i stranice nisu nečije; svaka sesija radi sve što treba.
  Dijele se SAMO tekstovi i objave po ligama.
- IZNIMKA 04.12.2026., na Andrejevu uputu: najavu svih zaostalih
  utakmica 5. i 6. prosinca, UKLJUČUJUĆI Cres - Mladost Fažana iz 4. NL,
  napisala je glavna sesija (`clanci/najava-zaostale-5-6-prosinca-2627.txt`).
  Sesija za 4. NL tu utakmicu zato ne najavljuje posebno.

## Stil rada s korisnikom

Andrej nije programer. Objašnjavaj bez žargona i uvijek reci **u koju točno
mapu ide koja datoteka** (tri različite datoteke se zovu `page.tsx`).
Kad nešto ne radi, prvo dijagnosticiraj pa tek onda mijenjaj — nekoliko puta
se dogodilo da je "popravak" bez dijagnoze pokvario drugu stvar.

**Fotografija poslana u razgovor bez ikakvog teksta vraća se kao datoteka.**
Andrej tako prenosi fotografije s mobitela na laptop: učita je u razgovor
s Claudeom, pa je na laptopu preuzme. Dogovoreno 27.09.2026. Kad stigne
samo slika, bez ijedne riječi, ne pita se uz koji članak ide, ne mijenja
se, ne smanjuje i ne sprema u repozitorij, nego se odmah vrati kao
datoteka za preuzimanje (izvornik, nepromijenjen). Ako uz sliku stoji
uputa, radi se po uputi.
