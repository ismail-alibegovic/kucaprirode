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

/** English version of the same three programmes, translated from the Bosnian above. */
export const detoxProgramsEn: DetoxProgram[] = [
  {
    slug: "mrsavljenje",
    name: "Weight-loss programme",
    headline: "Lose 10% of body weight in 21 days",
    rules: [
      "The programme lasts 21 days. If you follow it, you lose up to 10% of your body weight.",
      "Each day you replace two meals, breakfast and lunch, with DETOX juices (2 bottles of DETOX juice a day in total).",
      "If you are physically active, move a lot or train, you may also drink a 3rd bottle of DETOX juice of your choice.",
      "For dinner, follow only the meal plan made for the weight-loss programme, and stick to it 100% to see results.",
      "Drink 2–3 l of water a day.",
      "A 45-minute walk every day is recommended.",
      "You do not have to drink the juices in order, but drink roughly equal amounts of all 4 DETOX juices to get all the vitamins and minerals your body needs.",
    ],
    blocks: [
      {
        title: "Meal plan during the weight-loss programme",
        items: [
          "Day 1: chicken (150 g), courgette, aubergine and mushrooms (200 g), green salad with a few drops of olive oil",
          "Day 2: boiled cabbage with beef (100 g), fresh cheese (100 g), tomato, cucumber and onion salad",
          "Day 3: trout (200 g), chard (200 g), rocket salad with a few drops of olive oil",
          "Day 4: turkey (150 g), broccoli and cauliflower (200 g), cabbage salad with a few drops of olive oil",
          "Day 5: veal (100 g), courgette, aubergine and mushrooms (200 g), fresh cheese (100 g), tomato, cucumber and onion salad",
          "Day 6: salmon (200 g), avocado (50 g), chard (200 g), rocket salad with a few drops of olive oil",
          "Day 7: chicken (150 g), broccoli and cauliflower (200 g), fresh cheese (100 g), tomato, cucumber and onion salad",
          "Day 8: cod (200 g), avocado (50 g), chard (200 g), cabbage salad with a few drops of olive oil",
          "Day 9: steak (100 g), courgette, aubergine and mushrooms (200 g), tomato, cucumber and onion salad",
          "Day 10: turkey (150 g), asparagus, broccoli and cauliflower (200 g), fresh cheese (100 g), tomato, cucumber and onion salad",
          "Day 11: any dinner made from foods already on the menu; no need to watch the amounts, eat as much as you like",
          "After day 11, repeat the menu until you finish the programme.",
        ],
      },
      {
        title: "Foods to avoid",
        items: ["Cut out sugar, pasta, potatoes, rice and bread.", "Cut out alcohol and other juices.", "Use as little salt as possible.", "Cut out other seasonings.", "Fruit tea is not allowed."],
      },
      {
        title: "Other allowed foods",
        items: [
          "Vegetable soup without pasta is allowed every day.",
          "If you feel hungry during the day, eat up to a few cucumbers.",
          "Herbal tea without honey or sugar is allowed.",
          "Black coffee with nothing added and no sugar is allowed.",
          "Sugar-free chewing gum is allowed.",
          "Sugar-free mints and sugar-free probiotics are allowed.",
        ],
      },
    ],
  },
  {
    slug: "klasik",
    name: "Classic detox",
    rules: [
      "Between waking up and one hour before breakfast, drink one bottle of DETOX juice.",
      "The programme has no time limit; you can follow it without a break.",
      "For the best detox results, we recommend sticking as closely as you can to the lists of “foods to avoid” and “allowed foods”.",
      "You do not have to drink the juices in order, but drink roughly equal amounts of all 4 DETOX juices to get all the vitamins and minerals you need.",
    ],
    blocks: [
      {
        title: "Allowed foods",
        items: [
          "red meat",
          "white meat",
          "any fish",
          "eggs",
          "vegetables: avocado, cauliflower, broccoli, courgette, celery, asparagus, green olives, mushrooms, peppers, spinach, chard, pulses (50 g), all kinds of salad, tomatoes",
          "fruit: lemons, raspberries, blueberries, blackcurrants, blackberries, strawberries, sour cherries, apples, melon",
          "cottage cheese and fresh cheese",
          "butter",
          "yoghurt",
          "olive oil",
          "chocolate with 85% cocoa or more (max. 1 row a day)",
          "raw nuts (almonds, cashews, walnuts, hazelnuts…) (max. 1 handful a day)",
          "herbal tea without honey or sugar",
          "black coffee with nothing added and no sugar",
          "sugar-free chewing gum",
          "sugar-free mints",
          "sugar-free probiotics",
        ],
      },
      {
        title: "Foods to avoid",
        items: ["sugar", "bread", "potatoes", "rice", "pasta", "alcohol", "other juices", "fruit tea", "use salt and other seasonings as little as possible"],
      },
    ],
  },
  {
    slug: "napredni",
    name: "Advanced detox",
    rules: [
      "You replace all meals of the day with a full set of detox juices, that is all 4 bottles of the DETOX line.",
      "Drink the juices 3–4 hours apart.",
      "Sip the juices slowly.",
      "The programme lasts 3–9 days.",
      "If you feel hungry during the day, you may eat something besides the juices, but only foods from the “allowed foods” list.",
      "You do not have to drink the juices in order, but drink roughly equal amounts of all 4 DETOX juices to get all the vitamins and minerals your body needs.",
    ],
    blocks: [
      {
        title: "Allowed foods",
        items: [
          "a handful of nuts",
          "100 grams of fruit a day in total: raspberries, blueberries, blackcurrants, blackberries, strawberries",
          "2–3 cucumbers a day",
          "herbal tea without honey or sugar",
          "black coffee with nothing added and no sugar",
          "water",
          "chewing gum",
          "sugar-free mints",
          "sugar-free probiotics",
        ],
      },
    ],
  },
];
