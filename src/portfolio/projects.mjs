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
    additionalStack: ['WebP'],
    description: 'Autorský webový koncept fiktivní průmyslové společnosti. Kontrolní výkres propojuje výrobní postup a technickou poptávku.',
    challenge: 'Představit konstrukci, prototypování a CNC obrábění srozumitelně pro zákazníky, kteří přicházejí se skicou, 3D modelem nebo výrobním výkresem. Ukázat, jaké údaje potřebuje výrobce, aby mohl posoudit zakázku.',
    solution: 'Úvodní list ukazuje modelovou přírubu AX–240. Navazující schémata porovnávají polotovar, soustružený díl a díl s montážními otvory. Návštěvník vybere službu a podle výkresu přidá do poptávky kontrolu dosedací plochy, středového otvoru nebo upevňovacích otvorů. Formulář ověří vstupy a sestaví lokální shrnutí. Parametry i realizace jsou modelové a titulní příruba je AI vizualizace.',
    techniques: [
      'Statický build, responzivní WebP a autorská SVG schémata výrobních stavů',
      'Výběr služby přístupný klávesnicí a zvýraznění geometrie při otevření kontrolního bodu',
      'Přenos kontrolních bodů do zadání, validace a lokální shrnutí bez odesílání',
    ],
    audit: {
      mobile: {
        context: 'Lighthouse · jednotlivé lokální měření z 4. 12. 2026 · mobilní úvod /axiom/ s UTM parametrem. Demo má záměrný noindex.',
        scores: {'Výkon': 100, 'Přístupnost': 100, 'Osvědčené postupy': 100, 'SEO': 66},
       // metrics: {'FCP': '1,2 s', 'LCP': '1,5 s', 'TBT': '0 ms', 'CLS': '0', 'Speed Index': '1,2 s', 'Agentic Browsing': '1/2'},
      },
      desktop: {
        context: 'Lighthouse · jednotlivé lokální měření z 4. 12. 2026 · desktopový vstup /axiom/ s UTM parametrem. Demo má záměrný noindex.',
        scores: {'Výkon': 100, 'Přístupnost': 100, 'Osvědčené postupy': 100, 'SEO': 66},
        // metrics: {'FCP': '0,3 s', 'LCP': '0,4 s', 'TBT': '0 ms', 'CLS': '0', 'Speed Index': '0,5 s', 'Agentic Browsing': '1/2'},
      },
    },
    deviceSizes: {desktop: {width: 1440, height: 900}, tablet: {width: 768, height: 1024}, phone: {width: 390, height: 844}},
    screenshotDescription: 'AXIOM na počítači, tabletu a telefonu. Titulek Zakázková výroba dílů a AI vizualizace hliníkové příruby na výkresovém listu.',
  },
  {
    slug: 'obzor',
    name: 'OBZOR',
    live: true,
    additionalStack: ['WebP'],
    description: 'Autorský koncept fiktivního rezidenčního developerského projektu v podhůří Jizerek.',
    challenge: 'Umožnit zájemcům najít byt podle rozpočtu, dispozice a výhledu a pochopit, v jaké části domu leží. Výběr musí fungovat i na telefonu a s klávesnicí.',
    solution: 'Rozvinutý pohled na lodžie spojuje tři podlaží a dvanáct jednotek se seznamem bytů. Oba pohledy reagují na stejné filtry. Návštěvník otevře půdorys, porovná dva byty nebo přenese volnou jednotku do lokální simulace poptávky. Lokalita, ceny a dostupnost jsou modelové. Architekturu a interiéry ukazují označené AI vizualizace.',
    techniques: [
      'Statické HTML, responzivní WebP a autorská SVG schémata půdorysů a okolí',
      'Společný datový model pro fasádu, filtry, seznam a porovnání jednotek',
      'Přímé odkazy na detail bytu, klávesnicové ovládání a lokální shrnutí poptávky',
    ],
    audit: {
      mobile: {
        context: 'Lighthouse · jednotlivé lokální měření doložené uživatelem 5. 12. 2026 · Telefon · http://127.0.0.1:4173/obzor/. Demo má záměrný noindex.',
        scores: {'Výkon': 97, 'Přístupnost': 100, 'Osvědčené postupy': 100, 'SEO': 66},
        // metrics: {'Agentic Browsing': '2/2'},
      },
      desktop: {
        context: 'Lighthouse · jednotlivé lokální měření doložené uživatelem 5. 12. 2026 · Počítač · http://127.0.0.1:4173/obzor/. Demo má záměrný noindex.',
        scores: {'Výkon': 100, 'Přístupnost': 100, 'Osvědčené postupy': 100, 'SEO': 66},
       // metrics: {'Agentic Browsing': '2/2'},
      },
    },
    deviceSizes: {desktop: {width: 1440, height: 900}, tablet: {width: 768, height: 1024}, phone: {width: 390, height: 844}},
    screenshotDescription: 'OBZOR na počítači, tabletu a telefonu. Titulek Nad korunami stromů a AI vizualizace třípodlažní rezidence.',
    interactionImages: [
      ['vyber', 'Prostorový výběr bytů na třech podlažích'],
      ['detail', 'Detail a schematický půdorys bytu B.2'],
      ['porovnani', 'Porovnání jednotek B.2 a D.2'],
      ['poptavka', 'Lokální shrnutí simulované poptávky'],
    ],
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
