import SiteNavigation from "./components/SiteNavigation";

export const metadata = {
  title: "Pelegrinus | Leer Latijn in de oorspronkelijke teksten",
  description: "Leer Latijn lezen aan de hand van oorspronkelijke teksten. Een kleinschalige online beginnerscursus voor nieuwsgierige volwassenen.",
  alternates: { canonical: "/", languages: { nl: "/", en: "/en" } },
};

export default function Home() {
  return (
    <main>
      <SiteNavigation language="nl" page="home" />
      <section className="hero hero-home">
        <p className="eyebrow">PELEGRINUS · KLASSIEKE VORMING VOOR VOLWASSENEN</p>
        <h1>Lees de klassieken<br />in hun eigen woorden.</h1>
        <p className="intro">Leer Latijn lezen met aandacht voor taal, tekst en de wereld waarin die teksten ontstonden.</p>
        <p>Je hoeft geen gymnasiumachtergrond te hebben en ook geen voorkennis van het Latijn. Met heldere uitleg en zorgvuldig opgebouwde oefeningen leer je stap voor stap hoe je een oorspronkelijke tekst benadert.</p>
        <div className="hero-actions">
          <a href="#cursus" className="button button-primary">Bekijk de beginnerscursus →</a>
          <a href="#voorbeeld" className="text-link">Bekijk een voorbeeldles ↓</a>
        </div>
      </section>

      <section id="cursus" className="course-feature">
        <div className="course-feature-copy">
          <p className="eyebrow">EERSTE CURSUSGROEP · FEBRUARI–MAART 2027</p>
          <h2>Read Latin from the Sources</h2>
          <p className="course-lead">Een eerste stap naar het zelfstandig lezen van Latijnse bronteksten.</p>
          <p>In deze online beginnerscursus maak je kennis met de grammaticale basis van het Latijn en pas je die meteen toe op authentieke teksten. Je leert zinnen ontleden, betekenisvolle keuzes maken bij het vertalen en begrijpen wat een tekst zegt — en hoe hij dat zegt.</p>
          <ul className="course-facts">
            <li><strong>Data</strong><span>Woensdag 10, 17 en 24 februari; 10, 17 en 24 maart 2027</span></li>
            <li><strong>Tijd</strong><span>19.30–21.00 uur (Nederlandse tijd)</span></li>
            <li><strong>Vorm</strong><span>Zes live online lessen via Zoom, verspreid over zeven weken</span></li>
            <li><strong>Voertaal</strong><span>Nederlands</span></li>
            <li><strong>Niveau</strong><span>Beginners; geen voorkennis nodig</span></li>
            <li><strong>Studietijd</strong><span>Ongeveer 30 minuten zelfstandige oefening per week</span></li>
            <li><strong>Prijs</strong><span>€225 voor de volledige cursus</span></li>
            <li><strong>Groep</strong><span>Minimaal 6, maximaal 8 deelnemers</span></li>
          </ul>
          <p className="cohort-note">Dit is de eerste editie van de cursus. De groep gaat door zodra minimaal zes deelnemers hun deelname hebben bevestigd en betaald. Je aanmelding is voorlopig en vrijblijvend. Zodra er voldoende belangstelling is, ontvang je bericht en informatie over de definitieve inschrijving en betaling.</p>
          <a className="button button-primary" href="mailto:silenusalcibiades@gmail.com?subject=Aanmelding%20Read%20Latin%20from%20the%20Sources&body=Beste%20David%2C%0A%0AIk%20wil%20me%20graag%20aanmelden%20voor%20Read%20Latin%20from%20the%20Sources.%0A%0AMijn%20naam%3A%20">Meld je vrijblijvend aan →</a>
          <p className="small-note">Je ontvangt persoonlijk bericht. Er wordt nog niets in rekening gebracht bij je eerste aanmelding.</p>
        </div>
        <aside className="course-aside">
          <p className="eyebrow">IN HET KORT</p>
          <p className="aside-price">€225</p>
          <p>voor zes lessen</p>
          <div className="aside-rule" />
          <p><strong>Woensdagavond</strong><br />19.30–21.00 uur</p>
          <p><strong>Online</strong><br />Kleine groep via Zoom</p>
          <p><strong>Start</strong><br />10 februari 2027</p>
        </aside>
      </section>

      <section id="uitkomst" className="content outcome-section">
        <p className="eyebrow">WAT LEER JE?</p>
        <h2>Van eerste beginselen naar aandachtig lezen.</h2>
        <p className="section-intro">Na deze eerste cursus heb je een stevige eerste kennismaking met de taal en weet je hoe je een eenvoudige Latijnse zin systematisch onderzoekt.</p>
        <div className="outcome-grid">
          <article><span className="step-number">01</span><h3>Herkennen</h3><p>Je leert de belangrijkste woordsoorten en basisvormen herkennen, en ziet welke functie woorden in een zin hebben.</p></article>
          <article><span className="step-number">02</span><h3>Ontleden</h3><p>Je leert werkwoordsvormen, naamvallen en zinsverbanden gebruiken om de betekenis van een zin te achterhalen.</p></article>
          <article><span className="step-number">03</span><h3>Lezen</h3><p>Je past je kennis toe op korte, authentieke Latijnse passages, met begeleiding bij grammatica, woordkeus en vertaling.</p></article>
        </div>
      </section>

      <section id="voorbeeld" className="content sample-section">
        <div className="sample-intro">
          <p className="eyebrow">EEN KIJKJE IN DE LES</p>
          <h2>Een Latijnse zin is een kleine puzzel.</h2>
          <p>We lezen niet alleen een vertaling voor. We onderzoeken hoe de zin in elkaar zit, welke aanwijzingen de grammatica geeft en hoe de woorden samen betekenis krijgen.</p>
        </div>
        <div className="text-study">
          <p className="source-label">CAESAR · DE BELLO GALLICO 1.1</p>
          <p className="latin-line"><span>Gallia</span> <span>est</span> <span>omnis</span> <span>divisa</span> <span>in partes tres.</span></p>
          <p className="translation-line">Heel Gallië is verdeeld in drie delen.</p>
          <div className="annotation-grid">
            <div><strong>Gallia</strong><span>Gallië — onderwerp, nominativus</span></div>
            <div><strong>est divisa</strong><span>is verdeeld — werkwoordsvorm met participium</span></div>
            <div><strong>omnis</strong><span>heel / geheel — bepaalt Gallia nader</span></div>
            <div><strong>in partes tres</strong><span>in drie delen — voorzetsel met accusativus</span></div>
          </div>
          <p className="sample-insight">Let op: <em>divisa</em> is vrouwelijk enkelvoud, net als <em>Gallia</em>. Die grammaticale overeenkomst helpt je zien welke woorden bij elkaar horen.</p>
        </div>
      </section>

      <section id="werkwijze" className="content method-section">
        <p className="eyebrow">DE WERKWIJZE VAN PELEGRINUS</p>
        <h2>Taal, context, interpretatie en gesprek.</h2>
        <p className="section-intro">Bij Pelegrinus staat de oorspronkelijke tekst centraal. We combineren nauwkeurige taaluitleg met aandacht voor de historische en literaire wereld waarin een tekst betekenis krijgt.</p>
        <div className="method-grid">
          <article><h3>01 · Taal</h3><p>Woordenschat, grammatica, zinsbouw en vertaalkeuzes.</p></article>
          <article><h3>02 · Context</h3><p>Auteur, genre, historische omstandigheden en publiek.</p></article>
          <article><h3>03 · Interpretatie</h3><p>Betekenis, beeldspraak, argumentatie en nuance.</p></article>
          <article><h3>04 · Gesprek</h3><p>Vragen stellen, samen lezen en verbanden ontdekken.</p></article>
        </div>
      </section>

      <section id="docent" className="content teacher-section">
        <p className="eyebrow">DE DOCENT</p>
        <h2>Begeleiding door een ervaren classicus.</h2>
        <p>Dr David Kromhout is docent klassieke talen en onderzoeker. Zijn werk beweegt zich op het terrein van de klassieke geesteswetenschappen en de studie van oude teksten. In zijn onderwijs staat zorgvuldig lezen centraal: niet alleen begrijpen wat een tekst betekent, maar ook leren zien hoe die betekenis tot stand komt.</p>
        <p>De kleine cursusgroep biedt ruimte voor vragen, uitleg en gezamenlijke bespreking. Je hoeft dus niet alles meteen zelf te kunnen.</p>
      </section>

      <section id="vragen" className="content faq-section">
        <p className="eyebrow">VEELGESTELDE VRAGEN</p>
        <h2>Is deze cursus iets voor mij?</h2>
        <div className="faq-list">
          <details><summary>Heb ik voorkennis van het Latijn nodig?</summary><p>Nee. De cursus begint bij de basis en is bedoeld voor beginners. Ook als je ooit Latijn op school hebt gehad maar vrijwel alles bent vergeten, kun je aansluiten.</p></details>
          <details><summary>Hoeveel tijd kost de cursus?</summary><p>Elke live les duurt 90 minuten. Daarnaast is er ongeveer 30 minuten per week voor zelfstandige oefening. Je hoeft dus geen uren per week vrij te maken.</p></details>
          <details><summary>Is de cursus in het Engels?</summary><p>Nee. De cursus wordt in het Nederlands gegeven. De titel is Engelstalig, maar uitleg, begeleiding en gesprekken zijn Nederlandstalig.</p></details>
          <details><summary>Wat kan ik na zes lessen?</summary><p>Je hebt kennisgemaakt met de belangrijkste grammaticale beginselen en geoefend met het systematisch lezen van korte authentieke passages. Het is een eerste stap; zelfstandig complexe klassieke teksten lezen vraagt uiteraard verdere studie.</p></details>
          <details><summary>Gaat de cursus zeker door?</summary><p>De groep start zodra minimaal zes deelnemers hun deelname hebben bevestigd en betaald. Je eerste aanmelding is vrijblijvend. Bij onvoldoende deelnemers gaat de cursus niet door; je ontvangt dan uiteraard geen factuur.</p></details>
          <details><summary>Hoe meld ik me aan?</summary><p>Stuur een e-mail met je naam en de vermelding dat je belangstelling hebt voor Read Latin from the Sources. Je ontvangt persoonlijk bericht over het vervolg. De betaling van €225 volgt pas na bevestiging van de cursusgroep.</p></details>
        </div>
        <a className="button button-primary" href="mailto:silenusalcibiades@gmail.com?subject=Vraag%20over%20Read%20Latin%20from%20the%20Sources">Stel een vraag of meld je aan →</a>
      </section>

      <section id="essays" className="content essays">
        <p className="eyebrow">MEER LEZEN</p>
        <h2>Ideeën, teksten en beschouwingen.</h2>
        <p>Ontdek essays en korte lessen over klassieke literatuur, taal, geschiedenis en de intellectuele tradities die onze wereld blijven vormen.</p>
        <a className="text-link" href="/blog">Bekijk het blogarchief →</a>
      </section>
      <section className="newsletter-band">
        <div>
          <p className="eyebrow">POMPEII · LATIJN VANAF HET BEGIN</p>
          <h2>Lees mee met de klassieken.</h2>
          <p>In de Engelstalige nieuwsbrief Silenus Alcibiades, PhD onderzoeken we korte Latijnse teksten, van inscripties op muren tot Romeinse dichters.</p>
        </div>
        <a className="button" href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Abonneer je op de nieuwsbrief ↗</a>
      </section>
      <section id="over" className="content">
        <p className="eyebrow">OVER PELEGRINUS</p>
        <h2>Klassieke vorming blijft altijd binnen bereik.</h2>
        <p>Serieus humanistisch onderwijs zou niet alleen voor jongeren bestemd moeten zijn, of voor mensen die een bepaald academisch traject volgen. Nieuwsgierigheid kent geen leeftijdsgrens. Het is nooit te laat om de talen en teksten te bestuderen die ons intellectuele erfgoed hebben gevormd.</p>
        <p>Pelegrinus is het onderwijsproject van Dr David Kromhout PhD, docent en onderzoeker op het gebied van de klassieke geesteswetenschappen.</p>
        <a href="#contact">Maak kennis met de oprichter →</a>
      </section>
      <footer id="contact">
        <span>PELEGRINUS</span><span>Lees de klassieken in hun eigen woorden.</span>
        <a href="/blog">Blog</a><a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Nieuwsbrief</a><a href="mailto:silenusalcibiades@gmail.com">Contact</a><a href="/privacy">Privacy</a><a href="/voorwaarden">Cursusvoorwaarden</a><a href="/herroeping">Herroepingsrecht</a>
      </footer>
    </main>
  );
}
