import SiteNavigation from "../components/SiteNavigation";

export const metadata = {
  title: "Blog | Pelegrinus",
  description: "Artikelen en korte lessen over Latijn, klassieke literatuur en de oude wereld.",
  alternates: { canonical: "/blog", languages: { nl: "/blog", en: "/en/blog" } },
};

export default function BlogIndex() {
  return (
    <main>
      <SiteNavigation language="nl" page="blog" />
      <header className="page-heading">
        <p className="eyebrow">PELEGRINUS · PUBLICATIES</p>
        <h1>Blog</h1>
        <p>Teksten, ideeën en korte lessen uit de klassieke wereld. De nieuwsbrief verschijnt in het Engels; bij ieder artikel staat de taal vermeld.</p>
      </header>
      <section className="blog-list">
        <article className="blog-card">
          <p className="eyebrow">NIEUW · MARTIALIS · LATIJN VANAF HET BEGIN · NEDERLANDS</p>
          <a className="blog-image-link" href="/blog/het-boek-is-van-mij-het-voordragen-is-van-jou"><img className="blog-image" src="https://substackcdn.com/image/fetch/$s_!uWKD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F95d1e18f-bde6-4d16-a992-6607c4c8fdcc_1536x1024.png" alt="" /></a>
          <h2><a href="/blog/het-boek-is-van-mij-het-voordragen-is-van-jou">Het boek is van mij, het voordragen is van jou</a></h2>
          <p className="blog-meta">Martialis, <em>Epigrammen</em> 1.38 · Eén regel Latijn, vanaf het begin uitgelegd · Nederlands</p>
          <p>Iemand in Rome draagt de gedichten van Martialis voor alsof hij ze zelf heeft geschreven. Zijn antwoord bestaat uit twee regels en is een bijzonder beleefde manier om razend te zijn.</p>
          <a className="text-link" href="/blog/het-boek-is-van-mij-het-voordragen-is-van-jou">Lees de les in het Nederlands →</a>
        </article>
        <article className="blog-card">
          <p className="eyebrow">NIEUW · MARTIAL · LATIN FROM SCRATCH · ENGLISH</p>
          <a className="blog-image-link" href="/blog/the-book-is-mine-the-reading-is-yours"><img className="blog-image" src="https://substackcdn.com/image/fetch/$s_!uWKD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F95d1e18f-bde6-4d16-a992-6607c4c8fdcc_1536x1024.png" alt="" /></a>
          <h2><a href="/blog/the-book-is-mine-the-reading-is-yours">The Book Is Mine, The Reading Is Yours</a></h2>
          <p className="blog-meta">Martial, <em>Epigrams</em> 1.38 · One line of Latin, explained from scratch · English</p>
          <p>Someone in Rome is reciting Martial’s poems as if they were his own. Martial’s two-line reply is a very polite way to be furious.</p>
          <a className="text-link" href="/blog/the-book-is-mine-the-reading-is-yours">Read the lesson in English →</a>
        </article>
        <article className="blog-card">
          <p className="eyebrow">POMPEII · LATIJN VANAF HET BEGIN · NEDERLANDS</p>
          <a className="blog-image-link" href="/blog/ik-hou-niet-van-je"><img className="blog-image" src="/images/martial-sabidius-pompeii.jpg" alt="Humoristische Pompeii-illustratie van twee Romeinen bij een muuropschrift" /></a>
          <h2><a href="/blog/ik-hou-niet-van-je">Ik hou niet van je. Waarom? Dat kan ik niet zeggen.</a></h2>
          <p className="blog-meta">Martialis, <em>Epigrammen</em> 1.32 · Twee regels Latijn, vanaf het begin uitgelegd</p>
          <p>Een Romeinse dichter verwoordt zijn afkeer op meesterlijk beknopte wijze — en geeft ons meteen de gelegenheid om Latijnse werkwoorden, voornaamwoorden en infinitieven te leren kennen.</p>
          <a className="text-link" href="/blog/ik-hou-niet-van-je">Lees het artikel in het Nederlands →</a>
        </article>
        <article className="blog-card">
          <p className="eyebrow">POMPEII · LATIN FROM SCRATCH · ENGLISH</p>
          <h2><a href="/blog/not-loving-you">I Don't Love You. I Couldn't Tell You Why.</a></h2>
          <p className="blog-meta">Martial, <em>Epigrams</em> 1.32 · Two lines of Latin, explained from scratch</p>
          <p>A Roman poet's wonderfully economical expression of dislike — and a chance to learn how Latin verbs, pronouns and infinitives work.</p>
          <a className="text-link" href="/blog/not-loving-you">Read the article in English →</a>
        </article>
      </section>
      <section className="newsletter-band">
        <div>
          <p className="eyebrow">SILENUS ALCIBIADES, PHD</p>
          <h2>Ontvang de nieuwsbrief.</h2>
          <p>De Engelstalige nieuwsbrief brengt korte Latijnse teksten, uitleg en beschouwingen rechtstreeks in je inbox.</p>
        </div>
        <a className="button" href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Abonneer je op Substack ↗</a>
      </section>
      <footer>
        <span>PELEGRINUS</span><span>Leer Latijn. Verrijk je vorming.</span>
        <a href="/">Home</a><a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Nieuwsbrief</a><a href="mailto:silenusalcibiades@gmail.com">Contact</a>
      </footer>
    </main>
  );
}
