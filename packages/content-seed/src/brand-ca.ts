import type { BrandCopy } from "./brand-es";

/** The brand guide at /marca in Catalan; see `brand-es.ts`. */
export const brandCa: BrandCopy = {
  hero: {
    eyebrow: "Marca",
    heading: "La marca d'iaeste.es",
    lead: "Com es veu i com escriu la web d'IAESTE Espanya, perquè el que hi publiques i a les xarxes encaixi amb la resta. És per a qui edita la web, a l'oficina nacional o en un comitè local.",
  },
  tools: {
    posts: {
      title: "Publicacions per a xarxes",
      body: "Un post o una història d'Instagram a partir d'una experiència, un testimoni, una oferta o un esdeveniment de la web, o amb la teva pròpia foto i el teu text.",
      cta: "Crear publicació",
    },
    generator: {
      title: "Generador de logos",
      body: "El logo del teu comitè, d'un grup de treball o d'un projecte. Escriu el nom i descarrega'l en SVG o PNG.",
      cta: "Crear logo",
    },
    certificate: {
      title: "Certificats",
      body: "Un certificat de reconeixement per a voluntaris, ponents o assistents, a punt per desar en PDF.",
      cta: "Crear certificat",
    },
    covers: {
      title: "Portades de perfil",
      body: "La portada de LinkedIn, Facebook, YouTube o X del comitè, amb la vostra foto, el vostre logo i el vostre text.",
      cta: "Crear portada",
    },
  },
  logo: {
    heading: "Logo",
    lead: "El logo de la web ajunta l'emblema d'IAESTE, la paraula IAESTE i el país o el comitè. És d'IAESTE internacional i no es redibuixa. Fes servir sempre els fitxers de la pàgina de logos o el generador de logos.",
    cta: "Veure logos",
    horizontal: {
      title: "Horitzontal",
      body: "El de la capçalera i el peu de la web. Fes-lo servir en tot el que sigui més ample que alt: portades, signatures de correu i presentacions.",
    },
    vertical: {
      title: "Vertical",
      body: "Per a formats quadrats o alts, com la foto de perfil d'una xarxa social, un cartell o un roll-up.",
    },
    rules: [
      {
        title: "Espai lliure",
        body: "Deixa al voltant del logo un marge igual a l'alçada de la I d'IAESTE. Aquí no hi entra cap text ni imatge.",
      },
      {
        title: "Mida mínima",
        body: "En pantalla, 120 px d'ample l'horitzontal i 80 px el vertical. En paper, 30 mm i 20 mm. Més petit, l'emblema es converteix en una taca.",
      },
      {
        title: "Fons",
        body: "Blau marí sobre fons clar. Blanc sobre blau marí o sobre una foto fosca. Si la foto té molt detall on aniria el logo, canvia el logo de lloc.",
      },
    ],
    dontsHeading: "El que no fem",
    donts: [
      { text: "Posar-lo d'un color que no sigui blau marí, negre o blanc." },
      { text: "Estirar-lo, girar-lo o retallar-lo." },
      { text: "Afegir-hi ombres, contorns o degradats." },
      {
        text: "Escriure el nom del comitè amb una altra lletra o muntar un logo propi. Per al del teu comitè, fes servir el generador de logos.",
      },
      { text: "Posar-lo damunt de la part amb més detall d'una foto." },
    ],
  },
  colour: {
    heading: "Color",
    lead: "La web fa servir la paleta oficial d'IAESTE i res més. El blau marí és la base, el blau és per al que es prem i el blau cel per als accents. Fes-los servir igual fora de la web perquè es reconegui.",
    swatches: [
      {
        token: "navy",
        name: "Blau marí",
        use: "Logo, titulars, capçaleres i peu de la web.",
      },
      { token: "blue", name: "Blau", use: "Botons i enllaços." },
      {
        token: "blueStrong",
        name: "Blau intens",
        use: "Botons en passar el ratolí i text blau sobre blanc.",
      },
      {
        token: "blueSecondary",
        name: "Blau secundari",
        use: "Gràfics i icones al costat del blau.",
      },
      {
        token: "sky",
        name: "Blau cel",
        use: "Accents sobre blau marí, com els avantítols de les capçaleres.",
      },
      { token: "paper", name: "Paper", use: "Fons de les seccions clares." },
      { token: "line", name: "Gris clar", use: "Vores i separadors." },
      { token: "grey", name: "Gris", use: "Text secundari sobre fons blanc." },
      { token: "ink", name: "Tinta", use: "Text principal." },
    ],
    gradientsHeading: "Degradats de les ofertes",
    gradientsBody:
      "IAESTE fa servir dos degradats per a les ofertes de pràctiques. A la web i a les xarxes van només aquí, perquè una oferta es reconegui d'un cop d'ull.",
  },
  type: {
    heading: "Lletra",
    lead: "La web fa servir una sola família, Jost. Futura, la d'IAESTE, es queda al logo.",
    typeface: {
      title: "Jost",
      body: "La lletra de tota la web, dibuixada a partir de Futura. Fes-la servir també en publicacions, presentacions i documents. La frase de portada en mitjana (500), titulars en seminegreta (600), text en regular (400) o fina (300) per a l'entradeta i botons en negreta (700). És gratuïta i es descarrega de Google Fonts.",
    },
    futura: {
      title: "Futura",
      body: "És la lletra d'IAESTE i la del logo. És de pagament, per això la web fa servir Jost. No et cal: els noms dels comitès ja van dibuixats als fitxers de logos.",
    },
    sentenceCase: {
      title: "Majúscula només al principi",
      body: "Titulars, botons i etiquetes s'escriuen com una frase normal, també al tauler. Mai tot en majúscules, que en pantalla es llegeix com un crit i costa més de llegir.",
    },
    sample: "Pràctiques remunerades a més de 80 països",
  },
  voice: {
    heading: "To",
    lead: "La web parla com un estudiant que ja ha fet les pràctiques i li ho explica a un altre. Directe, concret i sense vendre fum. Escriu igual les notícies, els esdeveniments i les experiències.",
    rules: [
      {
        text: "De tu als estudiants. A les empreses, de vosaltres o pel seu nom.",
      },
      {
        text: "La dada abans que l'adjectiu. «Vuit setmanes en un laboratori de Munic» diu més que «una experiència increïble».",
      },
      {
        text: "Paraules de cada dia. Fer servir, ajudar, molts. No potenciar, facilitar ni nombrosos.",
      },
      {
        text: "Sense superlatius ni emojis en filera. Com a molt, una exclamació per text.",
      },
      {
        text: "IAESTE España en castellà, IAESTE Espanya en català, IAESTE Spain en anglès. Comitè local, no delegació.",
      },
      {
        text: "Primer en castellà. La versió en català o en anglès diu el mateix, no un resum.",
      },
    ],
    before: "Viu una experiència ÚNICA i INOBLIDABLE amb IAESTE!! 🌍✈️🔥",
    after:
      "La Marta va passar dotze setmanes dissenyant turbines a Hamburg. Les ofertes per a l'estiu que ve s'obren al novembre.",
  },
  web: {
    heading: "A la web",
    lead: "El que omples al tauler surt a diversos llocs alhora: el llistat, la pàgina, Google i la previsualització en compartir un enllaç. Aquestes pautes fan que es vegi bé a tots.",
    rules: [
      {
        title: "Títols",
        body: "Digues què passa en menys de 70 caràcters, sense punt final. És el que es llegeix a Google i a WhatsApp.",
      },
      {
        title: "Resums",
        body: "Una o dues frases que s'entenguin sense el títol. Surten al llistat i en compartir l'enllaç.",
      },
      {
        title: "Imatges de portada",
        body: "En horitzontal i d'almenys 2000 px d'ample. Marca el punt d'interès en pujar-la perquè el retall no talli cares.",
      },
      {
        title: "Text alternatiu",
        body: "Cada imatge porta una frase que descriu el que es veu. El fan servir els qui no la poden veure i Google.",
      },
      {
        title: "Enllaços",
        body: "Un enllaç diu on porta: «Consulta les ofertes», no «fes clic aquí». A les xarxes, enllaça a la pàgina de la web, no a un PDF.",
      },
      {
        title: "Idiomes",
        body: "El que no tradueixes es veu en castellà a les versions en anglès i català. Millor això que una traducció automàtica sense revisar.",
      },
    ],
  },
  photos: {
    heading: "Fotos",
    lead: "Les millors fotos de la web són les dels nostres estudiants i comitès. Una foto real amb el mòbil guanya una de banc d'imatges.",
    rules: [
      {
        text: "Persones fent alguna cosa, al laboratori, a l'obra, en una excursió del comitè. Millor que paisatges buits.",
      },
      {
        text: "Abans de publicar la cara o la història d'algú, demana-li permís per escrit. Un missatge o un correu ja serveix. El tauler no deixa publicar una experiència sense marcar-ho.",
      },
      {
        text: "Per a xarxes, demana les fotos en vertical i amb aire a dalt i a baix per al text. Per a la web, en horitzontal.",
      },
      {
        text: "Si no hi ha foto pròpia, fes servir Pexels, que és gratuït i no demana atribució. Evita les fotos de gent posant en una oficina.",
      },
      {
        text: "Si la foto és d'una altra persona, posa'n el nom al camp d'autoria de la imatge.",
      },
    ],
    filesHeading: "Fotos d'IAESTE",
    filesBody:
      "Per a quan no tinguis una foto pròpia. La versió en blau marí aguanta text blanc al damunt.",
  },
  social: {
    heading: "Xarxes socials",
    lead: "El que publiquem a les xarxes porta a la web, així que s'ha de veure com ella. Instagram és on ens troben els estudiants, i les plantilles estan fetes per a Instagram. Serveixen igual per a LinkedIn i WhatsApp.",
    feed: {
      title: "Post",
      body: "1080 × 1350 px, vertical 4:5. Ocupa més pantalla que un post quadrat.",
    },
    story: {
      title: "Història",
      body: "1080 × 1920 px, 9:16. Deixa lliures els 250 px de dalt i els 340 de baix, que tapen els botons d'Instagram.",
    },
    tagging: {
      title: "A qui etiquetar",
      body: "A @iaeste_spain en tot el que publiqui un comitè local, i a @iaeste_official quan la publicació parli del programa en general.",
    },
    alt: {
      title: "Text alternatiu",
      body: "Escriu en una frase què es veu a la imatge. El fan servir els qui no la poden veure.",
    },
    coversHeading: "Portades de perfil",
    coversBody:
      "Amb la foto i els colors de la web, a punt per pujar a la pàgina del comitè.",
  },
  documents: {
    heading: "Més fitxers",
    lead: "Altres fitxers de la marca per descarregar.",
  },
  logosPage: {
    heading: "Logos",
    lead: "El logo d'IAESTE Espanya i els d'IAESTE internacional, en SVG i PNG amb fons transparent. El d'IAESTE Espanya també és en EPS per a impremta.",
    note: "Si hi falta un logo o en veus un de malament, escriu a l'equip web.",
  },
  generatorPage: {
    heading: "Generador de logos",
    lead: "Per a un comitè, un grup de treball o un projecte. Escriu el nom i descarrega el logo en SVG o en PNG de 2000 px, amb el text ja convertit en traços.",
  },
  postsPage: {
    heading: "Publicacions per a xarxes",
    lead: "Tria una plantilla, omple-la i descarrega la imatge per a Instagram.",
    captionTip:
      "Explica en dues o tres frases què passa i què ha de fer qui ho llegeixi, amb la data o el termini. Instagram no enllaça des del text, així que digues que l'enllaç és a la bio. Etiqueta @iaeste_spain, i @iaeste_official si parles del programa en general.",
  },
  certificatePage: {
    heading: "Certificats de reconeixement",
    lead: "Per agrair la feina a voluntaris, ponents i assistents. Omple les dades, revisa la previsualització i desa el certificat com a PDF.",
  },
  coversPage: {
    heading: "Portades de perfil",
    lead: "Tria la xarxa, posa-hi la foto, el logo i el text, i descarrega la portada a la mida exacta. El logo i el text queden dins del que es veu al mòbil.",
  },
};
