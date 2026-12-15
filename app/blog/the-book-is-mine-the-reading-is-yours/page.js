import SiteNavigation from "../../components/SiteNavigation";

export const metadata = {
  title: "The Book Is Mine, The Reading Is Yours | Pelegrinus",
  description: "One line of Martial, explained from scratch: Fidentinus, literary theft, Latin word order and the joke of Epigrams 1.38.",
  alternates: { canonical: "/blog/the-book-is-mine-the-reading-is-yours" },
  openGraph: {
    title: "The Book Is Mine, The Reading Is Yours",
    description: "One line of Latin, explained from scratch.",
    type: "article",
    images: ["https://substackcdn.com/image/fetch/$s_!uWKD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F95d1e18f-bde6-4d16-a992-6607c4c8fdcc_1536x1024.png"],
  },
};

export default function TheBookIsMineArticle() {
  return (
    <main>
      <SiteNavigation language="en" page="article" />
      <article className="article">
        <header className="article-header">
          <p className="eyebrow">MARTIAL · LATIN FROM SCRATCH</p>
          <h1>The Book Is Mine, The Reading Is Yours</h1>
          <p className="article-deck">One line of Latin, explained from scratch</p>
          <p className="blog-meta">Martial, <em>Epigrams</em> 1.38</p>
          <p className="blog-meta">Silenus Alcibiades, PhD</p>
        </header>
        <figure className="article-figure">
          <img src="https://substackcdn.com/image/fetch/$s_!uWKD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F95d1e18f-bde6-4d16-a992-6607c4c8fdcc_1536x1024.png" alt="" />
          <figcaption>Martial, <em>Epigrams</em> 1.38.</figcaption>
        </figure>

        <p>Last week Martial told a man he did not love him and could not say why. This week he gets more specific. Someone in Rome has been standing up at dinner parties and reciting Martial’s poems as if they were his own. Martial’s answer is two lines long, and it is a very polite way to be furious.</p>

        <h2>This week’s poem</h2>
        <blockquote className="latin-quotation">
          <p><em>Quem recitas meus est, o Fidentine, libellus:<br />sed male cum recitas, incipit esse tuus.</em></p>
          <cite>Martial, <em>Epigrams</em> 1.38</cite>
        </blockquote>
        <p>Roughly: “The little book you recite is mine, Fidentinus. But when you recite it badly, it begins to be yours.”</p>

        <ul>
          <li><strong><em>quem recitas</em></strong> means “which you recite”. <em>Recitas</em> is “you recite” (the ending <em>-s</em> means “you”), and <em>quem</em> is “which”, standing in for the book.</li>
          <li><strong><em>meus est libellus</em></strong> means “is my little book”. <em>Libellus</em> is “little book” (<em>liber</em> is “book”, and <em>-ellus</em> makes it small). <em>Meus</em> is “mine”.</li>
          <li><strong><em>o Fidentine</em></strong> is “O Fidentinus”, the same calling-out ending as <em>Sabidi</em> last week and <em>o paries</em> in Blog 2.</li>
          <li><strong><em>sed male cum recitas</em></strong> means “but when you recite badly”. <em>Male</em> is “badly”, and <em>cum</em> is “when”.</li>
          <li><strong><em>incipit esse tuus</em></strong> means “it begins to be yours”. <em>Incipit</em> is “begins”, <em>esse</em> is “to be”, and <em>tuus</em> is “yours”.</li>
        </ul>

        <h2>What to notice</h2>
        <p>The whole joke is carried by two small words, <em>meus</em> (“mine”) at the end of the first half-line and <em>tuus</em> (“yours”) at the end of the poem. The poem starts as a claim of ownership and ends as an insult: only the bad performance belongs to Fidentinus.</p>
        <p>Look also at <em>meus</em> and <em>libellus</em>. They agree through their endings (<em>-us</em> and <em>-us</em>), even though <em>o Fidentine</em> sits between them. This is why Latin word order can be so free. The endings tell you which words belong together, so the poet can place them for effect.</p>

        <h2>English is still full of this poem</h2>
        <p><em>Recitas</em> gives us “recite”, <em>male</em> gives us “malice” and “malady” (and “malediction”, literally “bad speaking”), and <em>incipit</em> gives us “incipient” (“just beginning”). Best of all, <em>libellus</em> gives us “libel”, which began as a small written text before it came to mean a damaging one.</p>

        <h2>Bonus: the word Martial gave us</h2>
        <p>In another poem (1.52), Martial calls the man who steals his verses a <em>plagiarius</em>. In Latin this meant a kidnapper, someone who steals another person’s child or slave. Martial applies it to a poem-thief, and that is where the English word “plagiarism” comes from.</p>

        <p>Next week: a doctor who became an undertaker, and Martial’s opinion of the change.</p>

        <section className="article-cta">
          <p className="eyebrow">LEARN LATIN WITH PELEGRINUS</p>
          <h2>Learn to read Latin from the sources.</h2>
          <p>I’m preparing a small live Latin course for adults. Subscribe, and I’ll tell you first when it opens.</p>
          <a className="button" href="/#cursussen">Explore the Latin course →</a>
        </section>
        <p className="article-subscribe">Enjoyed this lesson? <a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Subscribe to Silenus Alcibiades, PhD on Substack ↗</a> for the next instalment.</p>
        <p className="article-back"><a href="/en/blog">← Back to the blog archive</a></p>
      </article>
      <footer>
        <span>PELEGRINUS</span><span>Learn Latin. Complete your education.</span>
        <a href="/en/blog">Blog</a><a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Newsletter</a><a href="mailto:silenusalcibiades@gmail.com">Contact</a>
      </footer>
    </main>
  );
}
