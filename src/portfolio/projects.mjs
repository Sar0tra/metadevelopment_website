export const portfolioPath = '/portfolio/'
export const projectPath = slug => `${portfolioPath}${slug}/`

export const conceptLabel = 'Autorský demo koncept'

const demoOrigin = 'https://concepts.metadevhouse.cz'
const stack = ['HTML', 'CSS', 'JavaScript', 'Node.js (statický build)', 'SVG']
const role = 'Koncept, vizuální návrh a vývoj'
const devices = {
  desktop: {width: 1440, height: 900},
  tablet: {width: 1230, height: 1275},
  phone: {width: 780, height: 1688},
}

export const projects = [
  {
    slug: 'forma',
    name: 'FORMA.',
    featured: true,
    description: 'Webová prezentace fiktivního architektonického studia s výraznou typografií, černobílou fotografií a interaktivními detaily staveb.',
    challenge: 'Navrhnout přesvědčivou digitální identitu pro fiktivní architektonické studio. Web měl dát vyniknout prostoru, materiálům a světlu a zároveň umožnit snadno procházet portréty staveb i na telefonu.',
    solution: 'Spojili jsme výraznou typografii s asymetrickou galerií a černobílou fotografií. Každá z obou staveb má vlastní stránku, kde si lze porovnat fotografii s koncepční kresbou a geometrickým rozkladem. Kontaktní formulář simuluje odeslání přímo v prohlížeči.',
    techniques: [
      'Responzivní galerie s variantami fotografií pro menší displeje',
      'Přepínání fotografie, kresby a geometrie s ovládáním klávesnicí',
      'Staticky generované stránky a animace respektující omezení pohybu',
    ],
    live: true,
    audit: {
      mobile: {
        context: 'Lighthouse · mobilní simulace · produkční verze FORMA. · 2. 12. 2026. SEO skóre zahrnuje záměrně vypnutou indexaci dema.',
        scores: {
          'Výkon': 93,
          'Přístupnost': 100,
          'Osvědčené postupy': 100,
          'SEO': 66
        },
      },
      desktop: {
        context: 'Lighthouse · desktopová simulace · produkční verze FORMA. · 2. 12. 2026. SEO skóre zahrnuje záměrně vypnutou indexaci dema.',
        scores: {
          'Výkon': 100,
          'Přístupnost': 100,
          'Osvědčené postupy': 100,
          'SEO': 66
        },
      },
    },
    screenshotDescription: 'Úvodní stránka FORMA. na monitoru, tabletu a telefonu. Na všech třech je titulek „Prostor má svůj charakter.“ a černobílá fotografie betonové fasády.',
  },
  {
    slug: 'nulty-cas',
    name: 'NULTÝ ČAS',
    live: true,
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js (statický build)', 'Bodoni Moda'],
    description: 'Haute Horlogerie. Autorský webový koncept fiktivního hodinářství a jeho tří mechanických modelů.',
    challenge: 'Představit tři rozdílné modely tak, aby profil hodinek, materiály a detaily strojku zůstaly čitelné i na telefonu.',
    solution: 'Úvodní kompozice vede do fotografického salonu modelů Meridian, Nocturne a Epoch. Portréty lze ručně přepínat a pod každým otevřít produktový detail. Sekce kalibru umožňuje prozkoumat setrvačku, soukolí a můstky. Modely a kalibr zobrazují autorské AI vizualizace. Technické parametry jsou modelové.',
    techniques: [
      'Salon ovládaný šipkami, klávesnicí a dotykovým gestem',
      'Nativní produktové detaily a přepínání detailu kalibru',
      'Responzivní snímky a lokálně načítané písmo Bodoni Moda',
    ],
    audit: {
      mobile: {
        context: "PageSpeed Insights · Lighthouse 13.6.0 · produkční URL dema · medián ze 3 běhů · 4. 12. 2026. Demo má záměrný noindex.",
        scores: {"Výkon":100,"Přístupnost":100,"Osvědčené postupy":100,"SEO":66},
       // metrics: {"FCP":"0,8 s","LCP":"1,4 s","TBT":"0 ms","CLS":"0","Speed Index":"2,5 s","Agentic Browsing":"1/2"},
      },
      desktop: {
        context: "PageSpeed Insights · Lighthouse 13.6.0 · produkční URL dema · medián ze 3 běhů · 4. 12. 2026. Demo má záměrný noindex.",
        scores: {"Výkon":100,"Přístupnost":100,"Osvědčené postupy":100,"SEO":66},
        // metrics: {"FCP":"0,2 s","LCP":"0,3 s","TBT":"0 ms","CLS":"0","Speed Index":"0,6 s","Agentic Browsing":"1/2"},
      },
    },
    deviceSizes: {desktop: {width: 1440, height: 900}, tablet: {width: 768, height: 1024}, phone: {width: 390, height: 844}},
    screenshotDescription: 'Úvod NULTÝ ČAS na počítači, tabletu a telefonu. Titulek Čas není samozřejmost a autorská AI vizualizace skeletových hodinek Meridian.',
  },
  {
    slug: 'mleti',
    name: 'MLETÍ.',
    live: true,
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js (statický build)', 'Web Storage API', 'AVIF / WebP'],
    description: 'Ranní směna. Autorský e-shopový koncept fiktivní pražírny s průvodcem výběrem kávy a simulovaným nákupem.',
    challenge: 'Navrhnout osobitou značku pražírny a pomoci zákazníkovi vybrat kávu podle chuti a způsobu přípravy. Gramáž, mletí a cena musí být snadno porovnatelné i na telefonu.',
    solution: 'Každou kávu odlišuje vlastní výtvarný motiv na vizualizaci obalu. Průvodce doporučuje produkt podle zvolené přípravy a chuťového profilu. Z detailu lze vložit 250 nebo 500 g s vybraným mletím do košíku. Ten uchová varianty po obnovení stránky a umožní dokončit simulovanou objednávku bez platby a osobních údajů.',
    techniques: [
      'Chuťový průvodce, filtrování katalogu a přímé odkazy na detaily',
      'Košík s rozlišením gramáže a mletí, uchováním položek a simulací objednávky',
      'Responzivní AVIF a WebP varianty pro různé velikosti displeje',
    ],
    audit: {
      mobile: {
        context: "PageSpeed Insights · Lighthouse 13.6.0 · produkční URL dema · medián ze 3 běhů · 4. 12. 2026. Demo má záměrný noindex.",
        scores: {"Výkon":100,"Přístupnost":100,"Osvědčené postupy":100,"SEO":66},
        // metrics: {"FCP":"0,8 s","LCP":"1,1 s","TBT":"0 ms","CLS":"0","Speed Index":"0,8 s","Agentic Browsing":"2/2"},
      },
      desktop: {
        context: "PageSpeed Insights · Lighthouse 13.6.0 · produkční URL dema · medián ze 3 běhů · 4. 12. 2026. Demo má záměrný noindex.",
        scores: {"Výkon":100,"Přístupnost":100,"Osvědčené postupy":100,"SEO":66},
        // metrics: {"FCP":"0,2 s","LCP":"0,3 s","TBT":"0 ms","CLS":"0","Speed Index":"0,7 s","Agentic Browsing":"2/2"},
      },
    },
    deviceSizes: {desktop: {width: 1440, height: 900}, tablet: {width: 768, height: 1024}, phone: {width: 390, height: 844}},
    screenshotDescription: 'Úvodní stránka MLETÍ. na monitoru, tabletu a telefonu s titulkem „Dobré ráno.“ a AI vizualizací obalu Etiopie.',
  },
  {
    slug: 'axiom',
    name: 'AXIOM',
    live: true,
    description: 'Web fiktivní inženýrské firmy s technickými ilustracemi, přehledem výrobních možností a průvodcem zadáním poptávky.',
    challenge: 'Zpřehlednit technické služby a pomoci návštěvníkovi připravit srozumitelné zadání s technologií, materiálem a počtem kusů.',
    solution: 'Vizuální jazyk technického výkresu doplňují záložky pro CNC obrábění, konstrukci a prototypování. Formulář ověří povinná pole a sestaví ukázkové shrnutí přímo v prohlížeči.',
    techniques: [
      'Autorská vektorová ilustrace strojního dílu',
      'Přístupné záložky s ovládáním šipkami, Home a End',
      'Validace polí a lokální shrnutí poptávky',
    ],
    screenshotDescription: 'Úvodní stránka AXIOM na monitoru, tabletu a telefonu s konceptuálním výkresem strojního dílu a titulkem „Přesnost není náhoda.“',
  },
  {
    slug: 'obzor',
    name: 'OBZOR',
    live: true,
    description: 'Web fiktivního rezidenčního projektu s interaktivním výběrem podlaží, filtrováním bytů a schematickými půdorysy.',
    challenge: 'Zjednodušit orientaci v nabídce bytů a propojit přehled domu, informace o jednotce a možnost projevit zájem.',
    solution: 'Dvanáct ilustračních jednotek lze procházet podle podlaží, dispozice a dostupnosti. Detail ukáže půdorys a parametry a dovolí přenést vybraný byt do formuláře, který simuluje odeslání.',
    techniques: [
      'Kombinované filtry a interaktivní schéma podlaží',
      'Nativní dialogy a vlastní vektorové půdorysy',
      'Přenos vybrané jednotky do formuláře zájmu',
    ],
    screenshotDescription: 'Úvodní stránka OBZOR na monitoru, tabletu a telefonu s vektorovou ilustrací bytového domu a titulkem „O kousek blíž vlastnímu klidu.“',
  },
].map(({additionalStack = [], deviceSizes = devices, ...project}) => ({
  ...project,
  role,
  stack: project.stack ?? [...stack, ...additionalStack],
  liveUrl: project.live ? `${demoOrigin}/${project.slug}/` : undefined,
  screenshots: Object.fromEntries(Object.entries(deviceSizes).map(([device, size]) => [
    device,
    {src: `${projectPath(project.slug)}${device}.webp`, ...size},
  ])),
}))
