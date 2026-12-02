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
    description: 'Produktový web fiktivního hodinářství s autorskou ilustrací mechanických hodinek a interaktivním výběrem ciferníku.',
    challenge: 'Představit jediný model hodinek a dát prostor jeho detailům. Návštěvník si měl snadno porovnat varianty a vyzkoušet rezervaci soukromé prezentace.',
    solution: 'Produktový příběh doplňuje SVG ilustrace ve třech barevných provedeních. Vybraná varianta se přenese do formuláře pro soukromou prezentaci, který simuluje odeslání v prohlížeči.',
    techniques: [
      'Vlastní SVG ilustrace mechanických hodinek',
      'Přepínání variant ciferníku s viditelným stavem výběru',
      'Přenos zvolené varianty do lokálního formuláře',
    ],
    screenshotDescription: 'Úvodní stránka NULTÝ ČAS na monitoru, tabletu a telefonu s ilustrací mechanických hodinek a titulkem „Okamžik, který patří jen vám.“',
  },
  {
    slug: 'mleti',
    name: 'MLETÍ.',
    live: true,
    additionalStack: ['Web Storage API'],
    description: 'Výrazný web fiktivní pražírny s výběrem kávy, volbou mletí a funkčním demo košíkem.',
    challenge: 'Spojit osobitou značku pražírny s přehledným nákupem. Výběr kávy, typ mletí a množství měly být čitelné i na malé obrazovce.',
    solution: 'Nabídku lze filtrovat a každou kávu přidat do košíku s konkrétním mletím. Košík rozlišuje varianty, počítá součet a pamatuje si obsah po obnovení stránky. Dokončení objednávky probíhá jako lokální simulace.',
    techniques: [
      'Filtrování produktů a autorské SVG návrhy obalů',
      'Volba mletí, správa množství a přepočet košíku',
      'Uložení stavu do localStorage s náhradou v paměti',
    ],
    screenshotDescription: 'Úvodní stránka MLETÍ. na monitoru, tabletu a telefonu s výraznou barevnou ilustrací kávového obalu a titulkem „Ráno má svoji chuť.“',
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
].map(({additionalStack = [], ...project}) => ({
  ...project,
  role,
  stack: [...stack, ...additionalStack],
  liveUrl: project.live ? `${demoOrigin}/${project.slug}/` : undefined,
  screenshots: Object.fromEntries(Object.entries(devices).map(([device, size]) => [
    device,
    {src: `${projectPath(project.slug)}${device}.webp`, ...size},
  ])),
}))
