import SiteNavigation from "../../components/SiteNavigation";

export const metadata = {
  title: "Blog | Pelegrinus",
  description: "Articles and short lessons on Latin, classical literature and the ancient world.",
  alternates: { canonical: "/en/blog", languages: { nl: "/blog", en: "/en/blog" } },
};

export default function EnglishBlogIndex() {
  return (
    <main>
      <SiteNavigation language="en" page="blog" />
      <header className="page-heading">
        <p className="eyebrow">PELEGRINUS · WRITING</p>
        <h1>Blog</h1>
        <p>Texts, ideas and short lessons from the classical world. The newsletter is published in English; each article is labelled with its language.</p>
      </header>
      <section className="blog-list">
        <article className="blog-card">
          <p className="eyebrow">NEW · MARTIAL · LATIN FROM SCRATCH · ENGLISH</p>
          <a className="blog-image-link" href="/blog/the-book-is-mine-the-reading-is-yours"><img className="blog-image" src="https://substackcdn.com/image/fetch/$s_!uWKD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F95d1e18f-bde6-4d16-a992-6607c4c8fdcc_1536x1024.png" alt="" /></a>
          <h2><a href="/blog/the-book-is-mine-the-reading-is-yours">The Book Is Mine, The Reading Is Yours</a></h2>
          <p className="blog-meta">Martial, <em>Epigrams</em> 1.38 · One line of Latin, explained from scratch</p>
          <p>Someone in Rome is reciting Martial’s poems as if they were his own. Martial’s two-line reply is a very polite way to be furious.</p>
          <a className="text-link" href="/blog/the-book-is-mine-the-reading-is-yours">Read the lesson →</a>
        </article>
        <article className="blog-card">
          <p className="eyebrow">SUBSTACK · ENGLISH</p>
          <h2><a href="/blog/the-book-is-mine-the-reading-is-yours">The Book Is Mine, The Reading Is Yours</a></h2>
          <p className="blog-meta">A new essay from the Pelegrinus newsletter.</p>
          <a className="text-link" href="/blog/the-book-is-mine-the-reading-is-yours">Read the essay →</a>
        </article>
        <article className="blog-card">
          <p className="eyebrow">POMPEII · LATIN FROM SCRATCH · ENGLISH</p>
          <a className="blog-image-link" href="/blog/not-loving-you"><img className="blog-image" src="/images/martial-sabidius-pompeii.jpg" alt="Pompeii comic illustration of two Romans beside a wall inscription" /></a>
          <h2><a href="/blog/not-loving-you">I Don't Love You. I Couldn't Tell You Why.</a></h2>
          <p className="blog-meta">Martial, <em>Epigrams</em> 1.32 · Two lines of Latin, explained from scratch</p>
          <p>A Roman poet's wonderfully economical expression of dislike — and a chance to learn how Latin verbs, pronouns and infinitives work.</p>
          <a className="text-link" href="/blog/not-loving-you">Read the article →</a>
        </article>
      </section>
      <section className="newsletter-band">
        <div>
          <p className="eyebrow">SILENUS ALCIBIADES, PHD</p>
          <h2>Letters from the classical world.</h2>
          <p>Receive short Latin texts, explanations and reflections in the English-language newsletter.</p>
        </div>
        <a className="button" href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Subscribe on Substack ↗</a>
      </section>
      <footer>
        <span>PELEGRINUS</span><span>Learn Latin. Complete your education.</span>
        <a href="/en">Home</a><a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Newsletter</a><a href="mailto:silenusalcibiades@gmail.com">Contact</a>
      </footer>
    </main>
  );
}
