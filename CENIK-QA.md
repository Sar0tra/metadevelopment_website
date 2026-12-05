# Ceník · lokální kontrola 5. 12. 2026

Cílová cesta je `/cenik/` ve firemním projektu `legacy`. Zákazník má porovnat rozsah variant, zjistit orientační cenu a přejít do formuláře s vybranou službou.

Typografický úvod navazuje na stávající stránky Služby a O nás. Ceny jsou v otevřených řádcích se společnými osami. Na telefonu se název a cena řadí vedle sebe a pod nimi následuje popis a akce. Vysvětlení rozsahu realizace přebírá tmavé pozadí ceníku a FAQ běží jako nativní rozevírací seznam. Sdílená navigace a patička přebírají identitu firemního webu. Stránka využívá stávající rodiny písem a nemá vlastní obrázky ani novou knihovnu.

| Kontrola | Stav | Doklad |
| --- | --- | --- |
| Produkční build a náhledový build | Splněno | `npm run build` a `npm run build:preview`. Předvykreslená stránka obsahuje deset nabídek, FAQ, odkazy a metadata. |
| Lint a regresní testy | Splněno | `npm run lint`, `node --test tests/cenik.test.mjs`, `git diff --check`. Kontroly pokrývají přesné ceny, odkazy v hlavních stránkách, sitemapu a redirect bez koncového lomítka. |
| Serverová validace poptávky | Splněno | Test s náhradním SMTP transportem prošel pro všechny dosavadní i nové typy. Neznámý typ a odlišný origin byly zamítnuty. Žádný e-mail nebyl odeslán. |
| Klientské chování a Visual Quality Gate | Neověřeno | Prostředí odmítlo otevřít lokální port (`listen EPERM`). Chrome při HTTP přístupu hlásí `ERR_CONNECTION_REFUSED`. Čekají snímky 1440 × 900 a 390 × 844, kontrola okolních šířek, mobilního menu, fokusu, redukovaného pohybu, FAQ a předvýběru při přímém vstupu i po kliknutí. |
| Přístupnost a výkon v prohlížeči | Neověřeno | Čeká ruční průchod se čtečkou a laboratorní měření nad lokálním HTTP náhledem. |
| Produkční nasazení a ověření hostingu | Mimo rozsah | Předání je určeno pro lokální posouzení. |

Náhled spustíte ve složce `legacy` pomocí `npm run preview:local`. Ceník je na `http://127.0.0.1:4174/cenik/`. Statický náhled nepřipojuje Vercel funkci pro doručování. Odkaz na e-mail v náhradním stavu přebírá předmět z vybrané služby. Skutečné doručení je možné ověřit v určeném prostředí s kontaktní funkcí a testovacím SMTP.

## Revize barev a kompozice

| Prvek | Zjištění ve firemním webu | Použití v ceníku |
| --- | --- | --- |
| Paleta a plochy | Domovská stránka používá `ink` (`#0b0a08`) v úvodu, službách i kontaktu. Vybrané projekty a závěrečné výzvy služeb pracují s `panel` (`#141210`). Text nese `bone` (`#f4efe4`), podpůrný text používá `fog` nebo `bone` s průhledností. Akce a vybrané části nadpisů používají `acid` (`#d7ff3f`). | Obě varianty odvozují povrchy, text a akcenty přímo z těchto tokenů. Doprovodný text používá `bone/75` až `bone/90` po vzoru portfolia. |
| Typografie a hierarchie | Fraunces v titulcích a názvech, Space Grotesk v běžném textu, JetBrains Mono v navigaci a odkazech. Úvod služeb a portfolia dává hlavnímu titulku 72 px při šířce kolem 977 px. | Na desktopu ceník používá odpovídající stupnici Fraunces. Ceny mají vlastní kontrast a tabulární číslice. Monospace má stejnou roli jako ve službách a portfoliu. |
| Mřížka a rytmus | Hlavní stránky používají `max-w-7xl`, odsazení `px-6` a `lg:px-12`, jemné linky, široké mezery kolem hlavních sekcí a zhuštěné detailní texty. | Řádky sahají přes společnou mřížku a oddělují je linky. Spodní bloky mají kratší odstupy a na desktopu rozdělují text pod dva tematické sloupce. |
| Ovládání a podpis | Domovská stránka používá texturu `noise-overlay`, limetkové zvýraznění, pohyb hlavního vizuálu a vstupní animace. Portfolio používá monospace odkazy se šipkou a vyplněné zaoblené CTA. Služby používají obrysové zaoblené CTA a čitelné řádky. | Shodná textura úvodu, stávající rám stránky, směrové šipky a typy CTA. Pohyb je omezený na odezvu šipek a respektuje nastavení omezeného pohybu. FAQ používá nativní rozevírání. |

**A · řádkový ceník.** Dělený úvod převezme kompozici firemních podstránek, popisy a ceny mají na desktopu stálé sloupce vedle názvů. Výchozí `ink` pokračuje až k závěrečnému `panel` s obrysovým CTA. Limetková čísla navazují na práci s barvou na domovské stránce a umožňují rychle porovnat částky. Doporučená varianta a výchozí podoba `/cenik/`.

**B · skupiny s levým sloupcem.** Úvod a vybraná skupina střídají `panel` s `ink` po vzoru ploch domovského portfolia. Názvy kategorií a jejich úvody mají na široké obrazovce vlastní levý sloupec, vysvětlení je přímo pod názvem každé služby. Ceny jsou krémové a hlavní výzva je vyplněná limetkově. Skupiny se lépe oddělují, porovnání cen má delší vertikální stopu. Lokální varianta je na `/cenik/?varianta=b`.

### Visual Quality Gate revize

- V integrovaném Chromiu jsem porovnal vykreslené domovské stránky, služby a portfolio s oběma variantami. Přechody ploch, sazbu cen, pořadí textů u řádků a závěrečné CTA dokládají celostránkové snímky `cenik-varianta-a-1440.jpg`, `cenik-varianta-a-390.jpg`, `cenik-varianta-b-1440.jpg` a `cenik-varianta-b-390.jpg`. Záběry mají viewport 1440 × 900 a 390 × 844 CSS px. Šířka uloženého snímku je o 10 px menší kvůli svislému posuvníku.
- Na obou variantách byly ověřeny šířky 320, 390, 767, 768, 1023, 1024 a 1440 CSS px. Dokument i pole cen měly nulové horizontální přetečení. Varianta A měří při desktopovém snímku 3 306 px na výšku, varianta B 3 628 px.
- V mobilním náhledu šlo otevřít a zavřít FAQ klávesnicí, otevřít menu a zavřít ho pomocí Escape a přejít z řádku Redesign webu na odpovídající poptávku. Statický náhled zobrazil e-mailový odkaz s předvyplněným předmětem pro redesign. Běžný text v sazbě `bone/75` má na použitých plochách vypočtený kontrast přibližně 9,4 : 1 nebo vyšší.
- Prošly produkční i lokální build, lint, tři regresní testy a `git diff --check`. Kontrola běžela v integrovaném Chromiu. Samostatný průchod ve Firefoxu, WebKitu a se čtečkou obrazovky ani nové měření Lighthouse při této vizuální revizi neproběhly.

## Finální varianta A · Visual Quality Gate

Posuzována finální lokální produkční sestava na `http://127.0.0.1:4173/cenik/`, Chromium, 5. 12. 2026. Finální stránka používá rozložení, sazbu a zelené ceny z A. Z B přebírá jedině plné zaoblené CTA s `acid` a `ink` v závěrečném bloku na `panel`. Předchozí srovnávací snímky zůstávají dokladem obou směrů. Dočasný přepínač varianty byl po výběru odebrán.

Rozsahy nově popisují orientační celkový počet stránek včetně úvodu. Landing Page má jednu stránku, Firemní web 3–5, Business Web 6–10 a Signature Web 5–10. U e-shopu se počet informačních podstránek určí podle zadání. Níže v ceníku a ve FAQ je výslovně uvedeno, že klient může web po předání provozovat samostatně a správu si objednat podle potřeby.

| Kontrola | Stav | Doklad |
| --- | --- | --- |
| Identita, hierarchie a čitelnost | Splněno | Celostránkový průchod porovnal variantu A, firemní tokeny i plné CTA. Ověřená velikost doprovodné sazby je 14–16 px s řádkováním 22,75–26 px. Kontrast nejsvětleji zeslabeného doprovodného textu je na rovných použitých plochách přibližně 9,4 : 1 nebo vyšší. |
| Responzivita | Splněno v integrovaném Chromiu | Šířky 320, 390, 767, 768, 1023, 1024 a 1440 CSS px. U 320 px bylo opraveno přetečení dlouhého odkazu v rozcestníku o 2 px. Opakované ověření nenašlo přetečení stránky ani kontrolovaných textů. Snímky `cenik-final-desktop.jpg` a `cenik-final-mobil.jpg` zachycují šířky viewportu 1440 a 390 CSS px. |
| Odkazy a předvýběr | Splněno | Všech deset akcí „Poptat“ prošlo z řádku na příslušnou URL a pro každou byl ověřen očekávaný předmět záložního e-mailu. Ve stejné sestavě bylo všech deset hodnot potvrzeno i v poli Typ projektu s dočasnou náhradou odpovědi GET `/api/contact`, která blokovala odeslání. Dočasný soubor byl po zkoušce odstraněn. Závěrečné CTA vede na `/kontakt/#poptavka`. |
| FAQ a mobilní navigace | Splněno | Všech pět odpovědí se otevřelo Enterem a zavřelo mezerníkem. Mobilní menu se otevřelo, klávesa Escape jej zavřela a vrátila fokus na tlačítko. Odkaz Služby vedl na `/sluzby/`. |
| Build a regrese | Splněno | `npm run build`, `npm run build:preview`, `npm run lint`, `node --test tests/cenik.test.mjs` a `git diff --check`. Regresní test zkontroloval přesné schválené ceny a všech deset odkazů ve výstupním HTML. |
| Další prostředí | Neověřeno | Fyzické mobilní zařízení, Safari nebo WebKit, Firefox, čtečka obrazovky a nové měření Lighthouse nebyly součástí tohoto lokálního průchodu. Produkční nasazení je mimo rozsah. |

### Kurzory a najetí myší

Všech pět otázek FAQ při použití myši ponechává pouze firemní kurzor. Otázka se po kliknutí otevřela a Enter ji opět zavřel. Všech deset řádků sdílí stejné pravidlo jako služby na úvodní stránce. Při najetí se patkový nadpis ztlumí z `bone` na `fog` a cena si zachová `acid`. Koncová barva byla v Chromiu potvrzena u Landing Page a AI a automatizace. Efekt ztmavení je omezený na zařízení s přesným ukazatelem a přechod respektuje nastavení omezeného pohybu.
