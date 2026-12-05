import {ArrowDownRight, ArrowUpRight, Plus} from 'lucide-react'
import {Frame} from './SubpageLayout.jsx'
import {pricingGroups} from './pricing-data.mjs'
import {pricingProjectTypes} from './project-types.mjs'
import './pricing.css'

const questions = [
  ['Kdy se dozvím závaznou cenu?', 'Po upřesnění zadání připravíme konkrétní nabídku. Závaznou cenu sjednáme individuálně podle rozsahu zakázky před zahájením prací. META-DevHouse s.r.o. není plátcem DPH.'],
  ['Co cenu ovlivňuje nejvíc?', 'Počet a typ stránek, složitost návrhu, stav podkladů, požadované funkce a napojení na další služby. U aplikací navíc řešíme uživatelské role, data a cílové platformy.'],
  ['Můžu si nechat současnou doménu a hosting?', 'Doménu můžete dál používat. Pokud původní hosting podporuje zvolené řešení, lze ho také zachovat. Kompatibilitu prověříme při upřesnění zadání.'],
  ['Musím po spuštění platit správu webu?', 'Po předání můžete web provozovat a spravovat sami. Naši správu si můžete objednat podle potřeby. Doménu, hosting a případné placené externí služby hradíte podle podmínek svých poskytovatelů.'],
  ['Co mám napsat do poptávky?', 'Stačí stručně popsat, co potřebujete, komu má projekt sloužit a jaký výsledek od něj čekáte. U redesignu přidejte odkaz na současný web a popis toho, co chcete zlepšit.'],
]

export function PricingPage() {
  return (
    <Frame activeSection="cenik">
      <div className="pricing">
        <header className="pricing-hero">
          <div className="pointer-events-none absolute inset-0 noise-overlay" aria-hidden="true"/>
          <div className="relative pricing-shell">
            <nav aria-label="Drobečková navigace" className="pricing-label pricing-breadcrumb">
              <a href="/">Úvod</a><span aria-hidden="true"> / </span><span aria-current="page">Ceník</span>
            </nav>
            <div className="pricing-masthead">
              <h1>Ceník<span aria-hidden="true">.</span></h1>
              <div className="pricing-hero-copy">
                <p>Kolik stojí web na míru? Porovnejte základní rozsah webů, e-shopů a dalších služeb.</p>
                <p className="pricing-note">Uvedené ceny jsou orientační. Závaznou cenu sjednáme individuálně podle rozsahu zakázky. META-DevHouse s.r.o. není plátcem DPH.</p>
              </div>
            </div>
            <nav aria-label="Na této stránce" className="pricing-index pricing-label">
              {pricingGroups.map(({id, title}) => <a key={id} href={`#${id}`}>{title}<ArrowDownRight aria-hidden="true"/></a>)}
              <a href="#faq">Časté dotazy<ArrowDownRight aria-hidden="true"/></a>
            </nav>
          </div>
        </header>

        <div className="pricing-groups">
          {pricingGroups.map(({id, title, intro, services}) => (
            <section key={id} id={id} className="pricing-group" aria-labelledby={`${id}-nadpis`}>
              <div className="pricing-shell">
                <div className="pricing-section-heading">
                  <h2 id={`${id}-nadpis`}>{title}</h2><p>{intro}</p>
                </div>
                <ul className="pricing-list" role="list">
                  {services.map(service => {
                    const name = pricingProjectTypes.get(service.id)
                    return (
                      <li key={service.id} className="pricing-row">
                        <h3>{name}</h3>
                        <p className="pricing-scope">{service.scope}</p>
                        <div className="pricing-offer">
                          <p className={service.price ? 'pricing-amount' : 'pricing-quote'}>{service.price ?? 'Individuální kalkulace'}</p>
                          <a className="pricing-action" href={`/kontakt/?sluzba=${service.id}#poptavka`} aria-label={`Poptat službu ${name}`} data-cursor="link">
                            Poptat <ArrowUpRight aria-hidden="true"/>
                          </a>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <div className="pricing-shell">
          <section className="pricing-editorial" aria-labelledby="rozsah-nadpis">
            <h2 id="rozsah-nadpis">Co je v ceně webu.</h2>
            <div className="pricing-columns">
              <div>
                <h3>Základní realizace</h3>
                <ul role="list">
                  <li>Návrh struktury a vzhledu podle sjednaného rozsahu.</li>
                  <li>Vývoj pro telefony i počítače a vložení domluvených podkladů.</li>
                  <li>Základní nastavení pro vyhledávače a kontrola hlavních funkcí.</li>
                  <li>Pomoc s nasazením a předání hotového webu.</li>
                </ul>
              </div>
              <div>
                <h3>Doména, hosting a externí služby</h3>
                <p>Doména i hosting jsou ve vašem vlastnictví a hradíte je vy. Pomůžeme s výběrem, konfigurací a nasazením. Pokud je současný hosting kompatibilní, můžete ho zachovat.</p>
                <p>Doména, hosting a externí placené služby nejsou automaticky součástí ceny realizace. Následnou správu si můžete objednat samostatně.</p>
              </div>
            </div>
          </section>
          <section className="pricing-editorial" aria-labelledby="starsi-web-nadpis">
            <h2 id="starsi-web-nadpis">Když už web máte.</h2>
            <div className="pricing-columns">
              <div>
                <h3>Redesign stávajícího webu</h3>
                <p>Při redesignu projdeme současný web, domluvíme se, co má smysl převzít, a naplánujeme přechod na novou verzi. Podle rozsahu řešíme i zachování stávajících adres nebo jejich přesměrování.</p>
              </div>
              <div>
                <h3>Volitelná následná správa</h3>
                <p>Po předání můžete web provozovat a spravovat sami. Průběžnou správu si můžete objednat podle potřeby, například kvůli aktualizacím nebo úpravám obsahu.</p>
              </div>
            </div>
          </section>

          <section id="faq" className="pricing-editorial pricing-faq" aria-labelledby="faq-nadpis">
            <h2 id="faq-nadpis">Časté dotazy.</h2>
            <div>{questions.map(([question, answer]) => (
              <details key={question}>
                <summary data-cursor="link">{question}<Plus aria-hidden="true"/></summary>
                <p>{answer}</p>
              </details>
            ))}</div>
          </section>

        </div>
        <section className="pricing-cta" aria-labelledby="cenik-poptavka-nadpis">
          <div className="pricing-shell pricing-cta-inner">
            <div><h2 id="cenik-poptavka-nadpis">Co spolu vytvoříme?</h2><p>Popište nám svůj projekt. Společně upřesníme rozsah a připravíme nabídku.</p></div>
            <a href="/kontakt/#poptavka" className="pricing-cta-link">Nezávazná poptávka <ArrowUpRight aria-hidden="true"/></a>
          </div>
        </section>
      </div>
    </Frame>
  )
}
