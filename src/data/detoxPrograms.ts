/**
 * Detox programmes, transcribed from the kucaprirode.ba home page (tabs under
 * the hero, December 2026). Wording kept as published; only obvious typos
 * fixed (paradjz, kcje, mršavijenja, iskljucivo, žvakače). Programme names
 * follow the site's own image names (mršavljenje, Klasik, Napredni).
 */
export type DetoxBlock = { title: string; items: string[] };
export type DetoxProgram = { slug: string; name: string; headline?: string; rules: string[]; blocks: DetoxBlock[] };

export const detoxPrograms: DetoxProgram[] = [
  {
    slug: "mrsavljenje",
    name: "Program mršavljenja",
    headline: "Gubljenje 10% tjelesne težine za 21 dan",
    rules: [
      "Program je u trajanju od 21 dan, nakon kojih, ukoliko se budete pridržavali programa, gubite do 10% tjelesne težine.",
      "U toku dana mijenjate dva obroka dnevno i to doručak i ručak, DETOX sokovima (dnevno ukupno 2 flaše DETOX sokova).",
      "Ako ste fizički aktivni, mnogo se krećete ili trenirate, dozvoljeno je popiti i 3. flašu DETOX soka po izboru.",
      "Za večeru primjenjivati isključivo režim ishrane koji je napravljen za program mršavljenja i pridržavati ga se 100% da biste vidjeli rezultate.",
      "Dnevno piti 2-3 l vode.",
      "Preporučena dnevna šetnja 45 min.",
      "Sokove ne trebate piti po redu, ali trebate otprilike piti sve 4 vrste detox sokova jednako, kako biste unijeli sve potrebne vitamine i minerale u organizam.",
    ],
    blocks: [
      {
        title: "Režim ishrane tokom programa mršavljenja",
        items: [
          "1. dan: piletina (150 g), tikvice, patlidžan i gljive (200 g), zelena salata sa par kapi maslinovog ulja",
          "2. dan: kuhani kupus sa junećim mesom (100 g), mladi sir (100 g), paradajz, krastavac i luk salata",
          "3. dan: pastrmka (200 g), blitva (200 g), rukola salata sa par kapi maslinovog ulja",
          "4. dan: puretina (150 g), brokule i karfiol (200 g), kupus salata sa par kapi maslinovog ulja",
          "5. dan: teletina (100 g), tikvice, patlidžan i gljive (200 g), mladi sir (100 g), paradajz, krastavac i luk salata",
          "6. dan: losos (200 g), avokado (50 g), blitva (200 g), rukola salata sa par kapi maslinovog ulja",
          "7. dan: piletina (150 g), brokule i karfiol (200 g), mladi sir (100 g), paradajz, krastavac i luk salata",
          "8. dan: bakalar (200 g), avokado (50 g), blitva (200 g), kupus salata sa par kapi maslinovog ulja",
          "9. dan: biftek (100 g), tikvice, patlidžan i gljive (200 g), paradajz, krastavac i luk salata",
          "10. dan: puretina (150 g), šparoge, brokule i karfiol (200 g), mladi sir (100 g), paradajz, krastavac i luk salata",
          "11. dan: večera po želji u okviru namirnica koje su već na meniju, ne trebate paziti na količinu namirnica, jedite koliko želite",
          "Nakon 11. dana opet ponovite meni dok ne završite program.",
        ],
      },
      {
        title: "Nedozvoljene namirnice",
        items: ["Šećer, tjesteninu, krompir, rižu i hljeb izbaciti.", "Alkohol i ostale sokove izbaciti.", "Sol koristiti minimalno.", "Ostale začine izbaciti.", "Voćni čaj nije dozvoljen."],
      },
      {
        title: "Ostale dozvoljene namirnice",
        items: [
          "Povrtna supa bez tjestenine je dozvoljena svaki dan.",
          "Ako osjetite glad u toku dana, jesti krastavac do par komada.",
          "Biljni čaj bez meda i šećera je dozvoljen.",
          "Crna kafa bez dodataka i šećera je dozvoljena.",
          "Žvakaće gume bez šećera su dozvoljene.",
          "Dozvoljene su tablete bez šećera i probiotici bez šećera.",
        ],
      },
    ],
  },
  {
    slug: "klasik",
    name: "Detoksikacija Klasik",
    rules: [
      "Od buđenja pa do sat vremena pred doručak pijete flašu DETOX soka.",
      "Program nema ograničeno vrijeme trajanja, možete ga bez prestanka primjenjivati.",
      "Za najbolje rezultate detoksikacije, preporučujemo da se što više pridržavate pravila napisanih pod nazivom „nedozvoljene namirnice” i „dozvoljene namirnice”.",
      "Sokove ne trebate piti po redu, ali trebate otprilike piti sve 4 vrste DETOX sokova jednako kako biste unijeli sve potrebne vitamine i minerale.",
    ],
    blocks: [
      {
        title: "Dozvoljene namirnice",
        items: [
          "crveno meso",
          "bijelo meso",
          "riba po želji",
          "jaja",
          "povrće i to avokado, karfiol, brokule, tikvice, celer, šparoge, zelene masline, gljive, paprike, špinat, blitva, mahunarke (50 g), sve vrste salata, paradajz",
          "voće i to limun, maline, borovnice, crne ribizle, kupine, jagode, višnje, jabuke, dinja",
          "zrnasti i mladi sir",
          "puter",
          "jogurt",
          "maslinovo ulje",
          "čokolada 85% ili više udio kakaa (max. 1 red dnevno)",
          "sirovo orašasto voće (bademi, indijski orasi, orasi, lješnjaci…) (max. 1 šaka dnevno)",
          "biljni čaj bez meda i šećera",
          "crna kafa bez dodataka i šećera",
          "žvakaće gume bez šećera",
          "tablete bez šećera",
          "probiotici bez šećera",
        ],
      },
      {
        title: "Nedozvoljene namirnice",
        items: ["šećer", "hljeb", "krompir", "riža", "tjestenina", "alkohol", "ostali sokovi", "voćni čaj", "sol i ostale začine minimalno koristiti"],
      },
    ],
  },
  {
    slug: "napredni",
    name: "Detoksikacija Napredni",
    rules: [
      "Mijenjate sve obroke dnevno sa cijelim setom detox sokova, tj. sve 4 flaše linije DETOX.",
      "Sokove pijete u razmaku od 3-4 h.",
      "Sokove pijuckati polako.",
      "Program traje od 3-9 dana.",
      "U toku dana, pored sokova smijete nešto i pojesti ukoliko osjetite glad, ali isključivo namirnice pod nazivom „dozvoljene namirnice”.",
      "Sokove ne trebate piti po redu, ali trebate otprilike piti sve 4 vrste detox sokova jednako kako biste unijeli sve potrebne vitamine i minerale u organizam.",
    ],
    blocks: [
      {
        title: "Dozvoljene namirnice",
        items: [
          "šaka orašastih plodova",
          "ukupno 100 grama voća dnevno, i to maline, borovnice, crne ribizle, kupine, jagode",
          "2-3 krastavca dnevno",
          "biljni čaj bez meda i šećera",
          "crna kafa bez dodataka i šećera",
          "voda",
          "žvakaće gume",
          "tablete bez šećera",
          "probiotici bez šećera",
        ],
      },
    ],
  },
];
