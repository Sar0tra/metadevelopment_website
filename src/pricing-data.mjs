export const pricingGroups = [
  {
    id: 'weby', title: 'Weby a e-shopy',
    intro: 'Vyberte podle toho, kolik toho má web říct a co na něm mají návštěvníci zvládnout.',
    services: [
      {id: 'landing-page', price: 'od 5 990 Kč', scope: 'Jedna samostatná stránka. Jednotlivé sekce představí službu, produkt nebo kampaň a vedou k jedné hlavní akci, například k poptávce.'},
      {id: 'firemni-web', price: 'od 9 990 Kč', scope: 'Orientačně 3–5 stránek včetně úvodu. Typicky představí firmu, její služby a kontakt.'},
      {id: 'business-web', price: 'od 14 990 Kč', scope: 'Orientačně 6–10 stránek včetně úvodu. Klíčové služby, produkty nebo skupiny zákazníků mají vlastní podstránky.'},
      {id: 'signature-web', price: 'od 24 990 Kč', scope: 'Orientačně 5–10 stránek včetně úvodu. Web stojí na autorském vizuálním návrhu a výrazném prvku, například vlastní galerii nebo interakci.'},
      {id: 'e-commerce', price: 'od 24 990 Kč', scope: 'Základní e-shop s katalogem, detailem produktu, košíkem a objednávkou. Počet informačních podstránek a napojení plateb či dopravy upřesníme při kalkulaci.'},
    ],
  },
  {
    id: 'redesign-a-sprava', title: 'Redesign a správa',
    intro: 'Pro weby, které už běží, i pro ty, o které se chcete po spuštění dál starat.',
    services: [
      {id: 'redesign', price: 'od 5 990 Kč', scope: 'Úprava vzhledu, struktury nebo použitelnosti stávajícího webu. Začínáme prohlídkou webu a domluvou, které stránky a prvky projdou změnou.'},
      {id: 'sprava-webu', price: 'od 490 Kč měsíčně', scope: 'Volitelná péče po spuštění. Web můžete provozovat samostatně. Podle domluvy pomůžeme s kontrolou funkčnosti, aktualizacemi nebo úpravami obsahu.'},
    ],
  },
  {
    id: 'aplikace-a-automatizace', title: 'Aplikace a automatizace',
    intro: 'Kalkulaci připravíme podle požadovaných funkcí, práce s daty a napojení na další systémy.',
    services: [
      {id: 'webove-aplikace', scope: 'Interní nástroje, klientské portály nebo digitální produkty v prohlížeči. Rozsah určují hlavní uživatelské úlohy, data, role a integrace.'},
      {id: 'mobilni-aplikace', scope: 'Aplikace pro iOS nebo Android. Základ zadání tvoří cílové platformy, klíčové obrazovky, práce s daty a požadované funkce zařízení.'},
      {id: 'ai-a-automatizace', scope: 'Automatizace opakovaných úloh nebo zapojení AI do konkrétního procesu. Upřesníme vstupy, očekávaný výsledek, potřebná napojení a místa pro lidskou kontrolu.'},
    ],
  },
]
