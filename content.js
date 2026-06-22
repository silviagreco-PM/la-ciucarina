/* =========================================================================
   CONTENUTI CASA  —  LA CIUCARINA
   -------------------------------------------------------------------------
   Questo e' l'UNICO file da modificare per una nuova casa.
   Copia la cartella, cambia i testi qui sotto, sostituisci cover.jpg e le
   icone, e hai una nuova guida. La grafica e le funzioni stanno in index.html
   e non vanno toccate.
   Ogni testo ha due lingue: { it: "...", en: "..." }.
   Nei campi "body" puoi usare HTML (es. <strong>, <ul><li>).
   ========================================================================= */
window.CASA = {

  /* --- IDENTITA' --- */
  brand: "The Grape Escape",
  name: "La Ciucarina",
  whatsapp: "393478236240",            // numero senza + e senza spazi
  themeColor: "#0c0906",
  place: { it: "Camagna Monferrato · Piemonte UNESCO",
           en: "Camagna Monferrato · Piedmont UNESCO" },

  /* --- COPERTINA --- */
  hero: {
    image: "cover.jpg",
    title:    { it: "Benvenuti", en: "Welcome" },
    titleEm:  { it: "a casa",    en: "home" },
    lead: {
      it: "Siete nel cuore del Monferrato, tra vigne e colline patrimonio UNESCO. Questa guida ha tutto quello che vi serve.",
      en: "You are in the heart of Monferrato, among vineyards and UNESCO heritage hills. This guide has everything you need."
    }
  },

  /* --- ARRIVO --- */
  arrival: {
    intro: {
      it: "Siete in <strong>Via dei Martiri 43, Camagna Monferrato</strong>. Check-in dalle 16:00, se avete esigenze di orario scrivetemi, quasi sempre trovo una soluzione.",
      en: "You are at <strong>Via dei Martiri 43, Camagna Monferrato</strong>. Check-in from 4 pm, if you need flexibility just message me."
    },
    mapsAddress: "Via+dei+Martiri+43+Camagna+Monferrato",
    cards: [
      { icon: "📍", style: "",
        title: { it: "Indirizzo", en: "Address" },
        body:  { it: "Via dei Martiri 43, Camagna Monferrato (AL)",
                 en: "Via dei Martiri 43, Camagna Monferrato (AL)" },
        link:  { url: "https://www.google.com/maps/search/?api=1&query=Via+dei+Martiri+43+Camagna+Monferrato",
                 label: { it: "Apri in Maps", en: "Open in Maps" } } },
      { icon: "🚗", style: "",
        title: { it: "Parcheggio", en: "Parking" },
        body:  { it: "Pochi metri da casa, sulla destra. Lasciate liberi i passaggi dei residenti.",
                 en: "A few metres from the house, on the right. Keep residents' access clear." } },
      { icon: "🗝️", style: "card--dark",
        title: { it: "Check-in", en: "Check-in" },
        body:  { it: "Di norma vengo ad accogliervi di persona. Se non fosse possibile, trovate la chiave nel locker all'ingresso: vi mando il PIN al momento giusto.",
                 en: "I usually welcome you in person. If not, the key is in the lockbox at the entrance, I'll send you the PIN at the right time." } },
      { icon: "🔑", style: "",
        title: { it: "La chiave", en: "The key" },
        body:  { it: "Ne avrete una per voi. Al check-out toglietela dal portachiavi prima del locker, la fisica ha i suoi limiti.",
                 en: "You'll have one key. At check-out, remove it from the keyring before the lockbox, physics has its limits." } }
    ]
  },

  /* --- WIFI --- */
  wifi: {
    network: "La Ciucarina",
    password: "LetsDrinkWine",          // <-- VERIFICARE che sia quella reale
    intro: {
      it: "Rete buona su tutta la casa e la terrazza. Se non funzionasse, chiamatemi, niente riti propiziatori sul router.",
      en: "Good signal throughout the house and terrace. If it doesn't work, call me, no router rituals needed."
    },
    note: {
      it: "Toccate il bottone: la password va direttamente negli appunti.",
      en: "Tap the button: the password goes straight to your clipboard."
    }
  },

  /* --- LA CASA: tre blocchi --- */
  houseIntro: {
    it: "Ho diviso le informazioni in tre blocchi: le cose importanti da non ignorare, le regole della casa, e le piccole accortezze che vi chiedo come favore.",
    en: "I've split things into three blocks: what's important not to ignore, the house rules, and small courtesies I'd appreciate."
  },
  houseBlocks: [
    {
      kind: "alert", icon: "⚠️",
      label: { it: "Da non ignorare", en: "Please read carefully" },
      sub:   { it: "Cose che possono causare danni", en: "Things that can cause damage" },
      items: [
        { icon: "🚰",
          title: { it: "Scarichi cucina e lavanderia", en: "Kitchen and laundry drains" },
          body:  { it: "Funzionano con una <strong>pompa delicata e costosa</strong>. Nei lavelli va solo acqua e sapone. <strong>Non versate mai</strong>: olio, grassi, fondi di caffe, cibo, residui solidi, candeggina o solventi. Danni da uso improprio possono essere addebitati.",
                   en: "They run on a <strong>delicate and expensive pump</strong>. Only water and soap go in the sinks. <strong>Never pour</strong>: oil, grease, coffee grounds, food, solid residues, bleach or solvents. Damage from misuse may be charged." } },
        { icon: "🏚️",
          title: { it: "Cantina, porta aperta quando siete in casa", en: "Cellar, keep door open when you're in" },
          body:  { it: "La cantina e' naturalmente umida. Quando siete in casa, tenete sempre aperta la porta-finestra del portico: permette all'aria di circolare e protegge gli spazi.",
                   en: "The cellar is naturally humid. When you're in, always keep the porch French door open: it allows air to circulate and protects the spaces." } },
        { icon: "⚡",
          title: { it: "Se salta la corrente", en: "If the power trips" },
          body:  { it: "Il quadro e' all'inizio della scala verso le camere. Se non basta, fuori casa sul muro della strada c'e' uno sportellino rosso.",
                   en: "The panel is at the start of the staircase to the bedrooms. If needed, there's also a red hatch outside on the street wall." } }
      ]
    },
    {
      kind: "rules", icon: "📋",
      label: { it: "Regole della casa", en: "House rules" },
      sub:   { it: "Come si vive qui", en: "How we live here" },
      items: [
        { icon: "☂️",
          title: { it: "Terrazza e ombrellone", en: "Terrace and parasol" },
          body:  { it: "Godetevi la terrazza, e' il pezzo forte della casa. Quando uscite o se arriva vento, abbassate l'ombrellone.",
                   en: "Enjoy the terrace, it's the best part of the house. When you leave or if wind picks up, please lower the parasol." } },
        { icon: "🔒",
          title: { it: "Finestre e persiane quando uscite", en: "Windows and shutters when you go out" },
          body:  { it: "Quando uscite per la giornata o la sera, chiudete finestre e persiane, soprattutto se il cielo si fa grigio.",
                   en: "When you go out for the day or evening, close windows and shutters, especially if the sky turns grey." } },
        { icon: "🚭",
          title: { it: "Fumo", en: "Smoking" },
          body:  { it: "Non si fuma in casa. Fuori si', con attenzione a mozziconi e cenere.",
                   en: "No smoking inside. Outside only, please be careful with ash and cigarette ends." } },
        { icon: "🌙",
          title: { it: "Silenzio 22:00 - 9:00", en: "Quiet hours 10 pm - 9 am" },
          body:  { it: "Voci e musica basse dopo le 22. I vicini ci tengono, e anch'io.",
                   en: "Low voices and music after 10 pm. The neighbours appreciate it, as do I." } },
        { icon: "🐾",
          title: { it: "Animali", en: "Pets" },
          body:  { it: "Per ora non li accogliamo. Mi dispiace davvero.",
                   en: "We don't accommodate pets for now. Truly sorry." } },
        { icon: "🔥",
          title: { it: "Camino", en: "Fireplace" },
          body:  { it: "Solo su richiesta, scrivetemi e vi mando le istruzioni specifiche.",
                   en: "On request only, message me and I'll send the specific instructions." } }
      ]
    },
    {
      kind: "gentle", icon: "🤝",
      label: { it: "Piccole accortezze", en: "Small courtesies" },
      sub:   { it: "Non obbligatorio, ma molto apprezzato", en: "Not mandatory, but very appreciated" },
      items: [
        { icon: "💧",
          title: { it: "Deumidificatore in cantina", en: "Dehumidifier in the cellar" },
          body:  { it: "Si spegne da solo quando e' pieno. Se lo svuotate e lo riaccendete, vi saro' eternamente grata, piccola cosa, grande aiuto.",
                   en: "It turns off automatically when full. If you empty it and switch it back on, I'll be eternally grateful, small thing, big help." } },
        { icon: "🌿",
          title: { it: "Le piante", en: "The plants" },
          body:  { it: "Se vedete la terra asciutta e vi va, una innaffiata e' sempre benvenuta. Non e' un obbligo, solo un gesto gentile.",
                   en: "If the soil looks dry and you feel like watering, it's always welcome. Not mandatory, just a kind gesture." } },
        { icon: "💡",
          title: { it: "Luci dimmerabili in salotto", en: "Dimmable lights in the living room" },
          body:  { it: "<ul><li><strong>Luce sopra il tavolo:</strong> rotellina sul muro all'ingresso del salotto.</li><li><strong>Luce con ventilatore:</strong> prima accendete l'interruttore sul muro, poi usate il telecomando grigio vicino al divano. Il tastino giallo regola l'intensita'.</li></ul>",
                   en: "<ul><li><strong>Table light:</strong> dimmer wheel on the wall at the living room entrance.</li><li><strong>Fan light:</strong> first switch on the wall switch, then use the grey remote near the sofa. The yellow button adjusts the brightness.</li></ul>" } },
        { icon: "👕",
          title: { it: "Lavatrice, asciugatrice, lavastoviglie", en: "Washing machine, dryer, dishwasher" },
          body:  { it: "Disponibili, usatele liberamente, lasciatele pulite dopo l'uso.",
                   en: "Available, use them freely, please leave them clean after." } },
        { icon: "🛏️",
          title: { it: "Biancheria e insetti", en: "Linen and insects" },
          body:  { it: "Lenzuola e asciugamani sono puliti e curati, non li stireremo per ridurre i consumi, qualche piega e' normale. La casa e' immersa nel verde: qualche piccolo insetto puo' entrare, e' normale in campagna.",
                   en: "Sheets and towels are clean and carefully prepared, we don't iron them to reduce energy use, so a few creases are normal. The house is surrounded by nature: small insects may occasionally come in, perfectly normal in the countryside." } },
        { icon: "🏚️",
          title: { it: "Infernot, liberi e visitabili", en: "Infernot, free to visit" },
          body:  { it: "Uno dei pezzi forti della casa. Scendete, esplorate, portate gli amici. Sono li' per voi.",
                   en: "One of the highlights of the house. Go down, explore, bring your friends. They're there for you." } }
      ]
    }
  ],

  /* --- RIFIUTI --- */
  waste: {
    intro: {
      it: "Camagna fa la differenziata sul serio. Il bidone va esposto <strong>la sera prima</strong> sulla via principale davanti a casa, appoggiato alla ringhiera bianca.",
      en: "Camagna takes recycling seriously. Put the bin out <strong>the evening before</strong> on the main street in front of the house, against the white railing."
    },
    checkoutNote: {
      it: "<strong>Al check-out:</strong> lasciate umido e indifferenziato nei bidoni fuori, anche fuori dai giorni di raccolta.",
      en: "<strong>At check-out:</strong> leave food waste and general waste in the outdoor bins, even if it's not collection day."
    },
    outHeader: { it: "Umido e indifferenziato, bidoni fuori casa", en: "Food waste & general waste, outdoor bins" },
    outRows: [
      { icon: "🟤", type: { it: "Umido", en: "Food waste" },
        when: { it: "Raccolta lun + gio<br><strong>Esponete dom + mer sera</strong>", en: "Collected Mon + Thu<br><strong>Put out Sun + Wed eve</strong>" } },
      { icon: "🖤", type: { it: "Indifferenziato", en: "General waste" },
        when: { it: "Raccolta venerdi<br><strong>Esponete giovedi sera</strong>", en: "Collected Friday<br><strong>Put out Thursday eve</strong>" } }
    ],
    inHeader: { it: "Plastica, carta e vetro, bidoni in terrazza", en: "Plastic, paper & glass, bins on the terrace" },
    inText: {
      it: "Usate i bidoni in terrazza. Quando sono pieni, portateli ai cassonetti comunali: uscendo da casa girate a destra, poi alla prima a sinistra, i bidoni sono a pochi metri sulla destra.",
      en: "Use the bins on the terrace. When full, take them to the communal containers: leaving the house turn right, then first left, bins are a few metres ahead on the right."
    }
  },

  /* --- CHECK-OUT --- */
  checkout: {
    title: { it: "Check-out", en: "Check-out" },
    titleEm: { it: "entro le 10", en: "by 10 am" },
    intro: { it: "Cinque cose e avete finito. Promesso.", en: "Five things and you're done. Promise." },
    steps: [
      { t: { it: "Asciugamani", en: "Towels" }, s: { it: "Lasciateli usati sul pavimento del bagno.", en: "Leave used towels on the bathroom floor." } },
      { t: { it: "Cucina", en: "Kitchen" }, s: { it: "Piatti lavati, niente avanzi, frigo e freezer controllati.", en: "Dishes washed, no food left around, fridge and freezer checked." } },
      { t: { it: "Spazzatura", en: "Waste" }, s: { it: "Umido e indifferenziato nei bidoni fuori, anche se non e' giorno di raccolta.", en: "Food waste and general waste in the outside bins, even if not collection day." } },
      { t: { it: "Luci, aria, elettrodomestici", en: "Lights, AC, appliances" }, s: { it: "Tutto spento. Finestre e persiane chiuse.", en: "Everything off. Windows and shutters closed." } },
      { t: { it: "Chiave", en: "Key" }, s: { it: "Separata dal portachiavi, porta chiusa, chiave nel locker. Fatto.", en: "Off the keyring, door locked, key in the lockbox. Done." } }
    ]
  },

  /* --- NEI DINTORNI (pratici) --- */
  nearbyIntro: {
    it: "Spesa, benzina, farmacia, bancomat, ospedale, tutto il pratico a portata di mano.",
    en: "Groceries, fuel, pharmacy, ATM, hospital, everything practical within reach."
  },
  nearby: [
    { icon: "🛒", wide: false,
      title: { it: "Spesa", en: "Groceries" },
      body: { it: "<strong>La Bottega di Camagna</strong>, a due passi, prodotti locali e l'essenziale.<br><br><strong>Panetteria Reale</strong>, pane fresco ogni mattina. Andate presto.<br><br><strong>Gulliver Supermercato</strong>, Vignale Monferrato, gastronomia e macelleria.",
             en: "<strong>La Bottega di Camagna</strong>, steps away, local products and essentials.<br><br><strong>Panetteria Reale</strong>, fresh bread every morning. Go early.<br><br><strong>Gulliver Supermarket</strong>, Vignale Monferrato, deli and butcher." },
      maps: "https://www.google.com/maps/search/?api=1&query=supermercato+Camagna+Monferrato" },
    { icon: "💊", wide: false,
      title: { it: "Farmacia", en: "Pharmacy" },
      body: { it: "<strong>Farmacia Santa Rita</strong>, la farmacia di Camagna, pochi minuti a piedi.",
             en: "<strong>Farmacia Santa Rita</strong>, Camagna's pharmacy, a few minutes on foot." },
      maps: "https://www.google.com/maps/search/?api=1&query=Farmacia+Santa+Rita+Camagna+Monferrato" },
    { icon: "⛽", wide: false,
      title: { it: "Benzina", en: "Fuel" },
      body: { it: "<strong>Tamoil Vignale Monferrato</strong>, Viale Cantamessa 15, aperto 24 ore su 24.",
             en: "<strong>Tamoil Vignale Monferrato</strong>, Viale Cantamessa 15, open 24/7." },
      maps: "https://www.google.com/maps/search/?api=1&query=Tamoil+Viale+Cantamessa+Vignale+Monferrato" },
    { icon: "🏧", wide: false,
      title: { it: "Bancomat", en: "ATM" },
      body: { it: "Il piu vicino e' a Vignale Monferrato, cercatelo su Maps dalla vostra posizione.",
             en: "The nearest is in Vignale Monferrato, search on Maps from your location." },
      maps: "https://www.google.com/maps/search/?api=1&query=bancomat+Vignale+Monferrato" },
    { icon: "🏥", wide: true,
      title: { it: "Pronto Soccorso", en: "Emergency Room" },
      body: { it: "<strong>Ospedale Santo Spirito, Casale Monferrato</strong><br>Viale Giolitti 2 · Tel. 0142 434111 · ~20 minuti di auto",
             en: "<strong>Ospedale Santo Spirito, Casale Monferrato</strong><br>Viale Giolitti 2 · Tel. 0142 434111 · ~20 min by car" },
      maps: "https://www.google.com/maps/search/?api=1&query=Ospedale+Santo+Spirito+Viale+Giolitti+2+Casale+Monferrato" }
  ],

  /* --- GODERSI IL MONFERRATO --- */
  monferratoIntro: {
    it: "Posti che conosco e che mi piacciono davvero. Niente di generico.",
    en: "Places I know and genuinely love. Nothing generic."
  },
  monferratoCats: [
    { key: "Tutto",     label: { it: "Tutto", en: "All" } },
    { key: "Mangiare",  label: { it: "Mangiare", en: "Eat" } },
    { key: "Aperitivo", label: { it: "Aperitivo", en: "Aperitivo" } },
    { key: "Piscina",   label: { it: "Piscina", en: "Pool" } },
    { key: "Cantine",   label: { it: "Cantine", en: "Wineries" } },
    { key: "Borghi",    label: { it: "Borghi", en: "Villages" } },
    { key: "Curiosità", label: { it: "Curiosità", en: "Curiosities" } }
  ],
  searchPlaceholder: { it: "vino, ristorante, piscina, infernot…", en: "wine, restaurant, pool, infernot…" },
  places: [
    { cat: "Mangiare", loc: "Camagna", name: "La Rocca di Camagna",
      desc: { it: "Cucina piemontese tradizionale con una vista sulle colline che vale da sola. Vicinissima.",
              en: "Traditional Piedmontese food with a view that's worth the visit alone. Very close." },
      maps: "https://www.google.com/maps/search/?api=1&query=La+Rocca+di+Camagna+Monferrato",
      s: "mangiare camagna la rocca cucina piemontese vista colline vicinissima" },
    { cat: "Mangiare", loc: "Camagna", name: "Cascina Cerola",
      desc: { it: "Agriturismo nel verde, cucina monferrina autentica. Prenotate in anticipo.",
              en: "Farmhouse in the countryside, authentic Monferrato cuisine. Book ahead." },
      maps: "https://www.google.com/maps/search/?api=1&query=Cascina+Cerola+Camagna+Monferrato",
      s: "mangiare camagna cascina cerola agriturismo monferrina prenotare" },
    { cat: "Mangiare", loc: "Vignale Monferrato", name: "Trattoria Sarroc",
      desc: { it: "Cucina casalinga piemontese e terrazza panoramica. Genuino nel senso piu bello.",
              en: "Home-style Piedmontese food and a panoramic terrace. Genuine in the best sense." },
      maps: "https://www.google.com/maps/search/?api=1&query=Trattoria+Panoramica+Sarroc+Vignale+Monferrato",
      s: "mangiare vignale sarroc panoramica piemontese casalinga terrazza" },
    { cat: "Mangiare", loc: "Vignale Monferrato", name: "Osteria della Luna",
      desc: { it: "Piccolo, curato, carta vini notevole. Il mio tipo di posto per una cena vera.",
              en: "Small, refined, great wine list. My kind of place for a proper dinner." },
      maps: "https://www.google.com/maps/search/?api=1&query=Osteria+della+Luna+Vignale+Monferrato",
      s: "mangiare vignale osteria luna ristorante vini carta serenella" },
    { cat: "Aperitivo", loc: "Moleto di Ottiglio", name: "Barchiuso",
      desc: { it: "Cocktail bar panoramico, musica live d'estate. Uno dei posti piu belli, andate almeno una sera.",
              en: "Panoramic cocktail bar, live music in summer. One of the most beautiful spots, go at least one evening." },
      maps: "https://www.google.com/maps/search/?api=1&query=Barchiuso+Moleto+di+Ottiglio",
      s: "aperitivo moleto barchiuso cocktail bar musica live panoramico serata" },
    { cat: "Aperitivo", loc: "Vignale Monferrato", name: "Bottega del Grignolino",
      desc: { it: "Wine bar con taglieri e vini del territorio. L'aperitivo lento che si merita questo posto.",
              en: "Wine bar with platters and local wines. The slow aperitivo this place deserves." },
      maps: "https://www.google.com/maps/search/?api=1&query=Bottega+del+Grignolino+Vignale+Monferrato",
      s: "aperitivo vignale bottega grignolino wine bar taglieri vini territorio lento" },
    { cat: "Piscina", loc: "Castagnole Monferrato", name: "Montalbera, Dolce Vita",
      desc: { it: "Piscina a sfioro tra i vigneti, acqua salata riscaldata. ~25€ a persona, su prenotazione. Imperdibile.",
              en: "Infinity pool among the vineyards, heated salt water. ~€25/person, reservation required. Not to be missed." },
      maps: "https://www.google.com/maps/search/?api=1&query=Montalbera+Castagnole+Monferrato",
      s: "piscina montalbera dolce vita vigneti sfioro lettini 25 euro prenotazione" },
    { cat: "Cantine", loc: "Vignale Monferrato", name: "Hic et Nunc",
      desc: { it: "Cantina contemporanea, degustazioni con vista UNESCO. Da non perdere.",
              en: "Contemporary winery, tastings with UNESCO views. Don't miss it." },
      maps: "https://www.google.com/maps/search/?api=1&query=Hic+et+Nunc+Vignale+Monferrato",
      s: "cantine vignale hic et nunc degustazioni colline unesco contemporanea" },
    { cat: "Cantine", loc: "Cella Monte", name: "Cinque Quinti",
      desc: { it: "Degustazione abbinata alla visita degli infernot UNESCO. Una delle esperienze piu belle della zona.",
              en: "Wine tasting combined with a UNESCO infernot visit. One of the best experiences around." },
      maps: "https://www.google.com/maps/search/?api=1&query=Cinque+Quinti+Cella+Monte",
      s: "cantine cella monte cinque quinti infernot degustazioni visita" },
    { cat: "Cantine", loc: "Vignale Monferrato", name: "Gaudio – Bricco Mondalino",
      desc: { it: "Storica cantina di famiglia. Grignolino e Barbera che raccontano questo territorio.",
              en: "Historic family winery. Grignolino and Barbera that tell the story of this land." },
      maps: "https://www.google.com/maps/search/?api=1&query=Gaudio+Bricco+Mondalino+Vignale+Monferrato",
      s: "cantine vignale gaudio bricco mondalino grignolino barbera famiglia storica" },
    { cat: "Borghi", loc: "Vignale Monferrato", name: "Vignale Monferrato",
      desc: { it: "Il borgo che vedete dalla terrazza ogni giorno. Viuzze medievali, Castello, giardini di Villa Barbano e cantine ovunque. Il centro del vostro Monferrato.",
              en: "The hilltop village you see from the terrace every day. Medieval lanes, the Castle, Villa Barbano gardens and wineries everywhere. The heart of your Monferrato." },
      maps: "https://www.google.com/maps/search/?api=1&query=Vignale+Monferrato",
      s: "borghi vignale monferrato castello colline medievale villa barbano cantine vista terrazza" },
    { cat: "Borghi", loc: "Cella Monte", name: "Cella Monte ★",
      desc: { it: "Ufficialmente uno dei Borghi piu Belli d'Italia. Viuzze in pietra, infernot scavati a mano, Ecomuseo della Pietra. Se andate in un solo borgo, che sia questo.",
              en: "Officially one of Italy's Most Beautiful Villages. Stone lanes, hand-carved infernot, Museum of Cantoni Stone. If you visit one village, make it this one." },
      maps: "https://www.google.com/maps/search/?api=1&query=Cella+Monte+Monferrato",
      s: "borghi cella monte piu bello italia infernot pietra cantoni ecomuseo imperdibile" },
    { cat: "Borghi", loc: "Moncalvo", name: "Moncalvo",
      desc: { it: "La citta piu piccola d'Italia. Centro medievale intatto, palazzi nobiliari, tartufo e vino. Bellissima al tramonto.",
              en: "The smallest city in Italy. Intact medieval centre, noble palaces, truffle and wine. Beautiful at sunset." },
      maps: "https://www.google.com/maps/search/?api=1&query=Moncalvo+Monferrato",
      s: "borghi moncalvo citta piu piccola italia medievale palazzi storici tartufo tramonto" },
    { cat: "Borghi", loc: "Rosignano Monferrato", name: "Rosignano Monferrato",
      desc: { it: "Il Castello di Uviglie con la torre merlata domina le colline. Visite guidate con tour delle cantine storiche, uno dei castelli piu affascinanti del Monferrato.",
              en: "The Castle of Uviglie with its battlemented tower dominates the hills. Guided tours with historic cellar visits, one of Monferrato's most fascinating castles." },
      maps: "https://www.google.com/maps/search/?api=1&query=Rosignano+Monferrato+Castello+Uviglie",
      s: "borghi rosignano castello uviglie torre merlata cantine storiche visita guidata" },
    { cat: "Borghi", loc: "Serralunga di Crea", name: "Sacro Monte di Crea",
      desc: { it: "Patrimonio UNESCO nel bosco. Silenzio, verde, panorami fino alle Alpi.",
              en: "UNESCO heritage in the woods. Silence, greenery, views to the Alps." },
      maps: "https://www.google.com/maps/search/?api=1&query=Sacro+Monte+di+Crea+Serralunga",
      s: "borghi serralunga crea sacro monte unesco bosco passeggiata silenzio alpi" },
    { cat: "Curiosità", loc: "Casorzo", name: "Bialbero di Casorzo",
      desc: { it: "Un ciliegio che cresce sopra un gelso. Una follia della natura, piccola e memorabile.",
              en: "A cherry tree growing on top of a mulberry. A small, memorable quirk of nature." },
      maps: "https://www.google.com/maps/search/?api=1&query=Bialbero+di+Casorzo",
      s: "curiosita casorzo bialbero ciliegio gelso natura deviazione" },
    { cat: "Curiosità", loc: "Camagna", name: "Panchina Gigante",
      desc: { it: "Big Bench panoramica a due passi. Al tramonto sulle vigne UNESCO e' una cosa seria.",
              en: "Panoramic Big Bench just steps away. At sunset over the UNESCO vineyards it's something special." },
      maps: "https://www.google.com/maps/search/?api=1&query=Panchina+Gigante+Camagna+Monferrato",
      s: "curiosita camagna panchina gigante big bench colline tramonto unesco vicino" },
    { cat: "Curiosità", loc: "Camagna", name: "Infernot Provera",
      desc: { it: "Storico infernot scavato nella pietra da Cantoni. La storia UNESCO e' letteralmente sotto i vostri piedi.",
              en: "Historic infernot carved in Cantoni stone. The UNESCO heritage is literally beneath your feet." },
      maps: "https://www.google.com/maps/search/?api=1&query=Infernot+Provera+Camagna+Monferrato",
      s: "curiosita camagna infernot provera cantoni storico sotto i piedi" },
    { cat: "Curiosità", loc: "Camagna", name: "Chiesa di Sant'Eusebio",
      desc: { it: "La cupola che domina Camagna. Una passeggiata di cinque minuti, al meglio nel tardo pomeriggio.",
              en: "The dome that dominates Camagna. A five-minute stroll, best in late afternoon light." },
      maps: "https://www.google.com/maps/search/?api=1&query=Chiesa+Sant+Eusebio+Camagna+Monferrato",
      s: "curiosita camagna chiesa sant eusebio cupola passeggiata luce pomeriggio" }
  ],

  /* --- ESPERIENZE ESCLUSIVE --- */
  experiencesIntro: {
    tag:   { it: "Su richiesta · Riservato agli ospiti della Ciucarina", en: "On request · Exclusively for La Ciucarina guests" },
    title: { it: "Posso organizzarvi qualcosa che non trovate altrove.", en: "I can arrange something you won't find anywhere else." },
    body:  { it: "Queste esperienze non sono aperte al pubblico. Le organizzo io, in esclusiva, attraverso professionisti locali che conosco di persona e di cui mi fido. Non sono automatiche: dipendono da date e disponibilita, quindi meglio chiedere con anticipo.",
             en: "These experiences are not open to the public. I arrange them exclusively, through local professionals I know personally and trust. They're not automatic: they depend on dates and availability, so best to ask in advance." }
  },
  experiences: [
    { featured: true, icon: "🥾",
      tag: { it: "Trekking privato · HikingTaste", en: "Private trekking · HikingTaste" },
      title: { it: "Tra vigne, borghi e infernot", en: "Through vines, villages and infernot" },
      desc: { it: "Percorsi guidati su misura nel Monferrato UNESCO con Silvia Broseghini di HikingTaste, professionista del territorio, non un'escursione qualsiasi. Si cammina tra vigneti e borghi storici, si scende negli infernot, si finisce con una degustazione in cantina. Lento e contemplativo o piu attivo: il percorso si adatta al gruppo. Solo per voi, nessun altro.",
              en: "Bespoke guided walks through UNESCO Monferrato with Silvia Broseghini of HikingTaste, a genuine local expert, not a generic tour. Walk through vineyards and historic villages, descend into the infernot, finish with a cellar tasting. Slow and contemplative or more active: the route adapts to your group. Just for you, no one else." },
      waText: "Ciao Silvia, ci interessa il trekking privato alla Ciucarina. Puoi darci info?" },
    { featured: false, icon: "👨‍🍳",
      tag: { it: "Chef privato a casa", en: "Private chef at home" },
      title: { it: "La cucina piemontese, solo per voi", en: "Piedmontese cuisine, just for you" },
      desc: { it: "Una chef professionista viene alla Ciucarina e cucina per voi, tajarin al ragu, brasato al Barolo, dolci della tradizione. Scegliete voi dove: terrazza, cantina o salotto. Nessun menu fisso, nessun altro commensale.",
              en: "A professional chef comes to La Ciucarina and cooks for you, tajarin al ragu, brasato al Barolo, traditional desserts. You choose where: terrace, cellar or living room. No set menu, no other diners." },
      waText: "Ciao Silvia, ci interessa la cena con chef privato alla Ciucarina. Puoi darci info?" },
    { featured: false, icon: "🍝",
      tag: { it: "Cooking class piemontese", en: "Piedmontese cooking class" },
      title: { it: "Cucinare come si fa qui", en: "Cook like they do here" },
      desc: { it: "Pasta fresca, risotto al Barbera, bagna cauda, con una chef locale che conosce ogni segreto di questa cucina. Una mattina che portate a casa: ricette, tecnica e qualche storia che non si trova online.",
              en: "Fresh pasta, Barbera risotto, bagna cauda, with a local chef who knows every secret of this cuisine. A morning you take home: recipes, technique and a few stories you won't find online." },
      waText: "Ciao Silvia, ci interessa la cooking class alla Ciucarina. Puoi darci info?" },
    { featured: false, icon: "🍷",
      tag: { it: "Sommelier e produttori in cantina", en: "Sommelier & producers in the cellar" },
      title: { it: "Il Monferrato nel bicchiere", en: "Monferrato in the glass" },
      desc: { it: "Un produttore locale o un sommelier professionista porta le sue bottiglie direttamente alla Ciucarina, nell'infernot o in cantina, e vi guida in una degustazione con taglieri. Grignolino, Barbera, Ruche. Il posto piu bello per berli e' gia qui.",
              en: "A local producer or professional sommelier brings their bottles directly to La Ciucarina, in the infernot or cellar, and guides you through a tasting with platters. Grignolino, Barbera, Ruche. The perfect setting is already here." },
      waText: "Ciao Silvia, ci interessa la degustazione privata alla Ciucarina. Puoi darci info?" }
  ],

  /* --- CONTATTI --- */
  contactsIntro: {
    it: "Per qualsiasi cosa, prima, durante e dopo. Rispondo sempre.",
    en: "For anything, before, during and after. I always reply."
  },
  contactHero: {
    name: "Silvia",
    body: { it: "La vostra referente per tutto. Un messaggio e ci sono.", en: "Your point of contact for everything. One message and I'm here." }
  },
  emergencyCards: [
    { icon: "🚨", title: { it: "Emergenze", en: "Emergency" }, body: { it: "Numero unico di emergenza.", en: "Single emergency number." }, tel: "112", label: { it: "Chiama 112", en: "Call 112" } },
    { icon: "🏥", title: { it: "Guardia Medica", en: "Medical helpline" }, body: { it: "Servizio medico notturno Piemonte.", en: "Night medical service Piedmont." }, tel: "116117", label: { it: "116117", en: "116117" } }
  ]
};
