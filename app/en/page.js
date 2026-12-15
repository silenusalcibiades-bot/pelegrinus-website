import SiteNavigation from "../components/SiteNavigation";

export const metadata = {
  title: "Pelegrinus | Read the classics in their original words",
  description: "A classical education for curious adults. Learn how to read Latin through guided study of original texts.",
  alternates: { canonical: "/en", languages: { nl: "/", en: "/en" } },
};

export default function EnglishHome() {
  return (
    <main>
      <SiteNavigation language="en" page="home" />
      <section className="hero hero-home">
        <p className="eyebrow">PELEGRINUS · CLASSICAL EDUCATION FOR ADULTS</p>
        <h1>Read the classics<br />in their own words.</h1>
        <p className="intro">Learn to read Latin with attention to language, text and the world in which it was written.</p>
        <p>You do not need a classical-school background or any prior knowledge of Latin. With clear explanations and carefully structured exercises, you will learn step by step how to approach an original text.</p>
        <div className="hero-actions">
          <a href="#courses" className="button button-primary">Explore the beginners' course →</a>
          <a href="#sample" className="text-link">See a sample lesson ↓</a>
        </div>
      </section>
      <section id="courses" className="course-feature">
        <div className="course-feature-copy">
          <p className="eyebrow">FIRST COHORT · FEBRUARY–MARCH 2027</p>
          <h2>Read Latin from the Sources</h2>
          <p className="course-lead">A first step towards reading Latin primary sources for yourself.</p>
          <p>This online beginners' course introduces the foundations of Latin grammar and puts them to work straight away in authentic texts. You will learn to analyse sentences, make informed choices when translating, and understand what a text says — and how it says it.</p>
          <ul className="course-facts">
            <li><strong>Dates</strong><span>Wednesdays, 10, 17 and 24 February; 10, 17 and 24 March 2027</span></li>
            <li><strong>Time</strong><span>19:30–21:00 (Netherlands time)</span></li>
            <li><strong>Format</strong><span>Six live online lessons via Zoom, across seven weeks</span></li>
            <li><strong>Course language</strong><span>Dutch</span></li>
            <li><strong>Level</strong><span>Beginners; no prior knowledge required</span></li>
            <li><strong>Study time</strong><span>Approximately 30 minutes of independent practice per week</span></li>
            <li><strong>Price</strong><span>€225 for the complete course</span></li>
            <li><strong>Group size</strong><span>Minimum 6, maximum 8 participants</span></li>
          </ul>
          <p className="cohort-note">This is the inaugural edition of the course. It will run once at least six participants have confirmed and paid for their places. Your initial expression of interest is provisional and non-binding. Once there is sufficient interest, you will receive details about final registration and payment.</p>
          <a className="button button-primary" href="mailto:silenusalcibiades@gmail.com?subject=Enquiry%20Read%20Latin%20from%20the%20Sources">Register your interest by email →</a>
          <p className="small-note">The course is taught in Dutch. Your initial enquiry does not commit you to payment.</p>
        </div>
        <aside className="course-aside">
          <p className="eyebrow">AT A GLANCE</p>
          <p className="aside-price">€225</p>
          <p>for six lessons</p>
          <div className="aside-rule" />
          <p><strong>Wednesday evenings</strong><br />19:30–21:00</p>
          <p><strong>Online</strong><br />Small group via Zoom</p>
          <p><strong>Starts</strong><br />10 February 2027</p>
        </aside>
      </section>
      <section id="outcomes" className="content outcome-section">
        <p className="eyebrow">WHAT WILL YOU LEARN?</p>
        <h2>From first principles to careful reading.</h2>
        <p className="section-intro">By the end of this introductory course, you will have a first grounding in the language and a method for approaching a simple Latin sentence systematically.</p>
        <div className="outcome-grid">
          <article><span className="step-number">01</span><h3>Recognise</h3><p>Identify the main parts of speech and basic forms, and see what role words play in a sentence.</p></article>
          <article><span className="step-number">02</span><h3>Analyse</h3><p>Use verb forms, cases and sentence structure to work out how a sentence is put together.</p></article>
          <article><span className="step-number">03</span><h3>Read</h3><p>Apply what you have learned to short, authentic Latin passages, with guidance on grammar, vocabulary and translation.</p></article>
        </div>
      </section>
      <section id="sample" className="content sample-section">
        <div className="sample-intro">
          <p className="eyebrow">A GLIMPSE INTO A LESSON</p>
          <h2>A Latin sentence is a small puzzle.</h2>
          <p>We do not simply provide a translation. We examine how the sentence works, what clues its grammar gives us, and how its words create meaning together.</p>
        </div>
        <div className="text-study">
          <p className="source-label">CAESAR · DE BELLO GALLICO 1.1</p>
          <p className="latin-line"><span>Gallia</span> <span>est</span> <span>omnis</span> <span>divisa</span> <span>in partes tres.</span></p>
          <p className="translation-line">All Gaul is divided into three parts.</p>
          <div className="annotation-grid">
            <div><strong>Gallia</strong><span>Gaul — subject, nominative</span></div>
            <div><strong>est divisa</strong><span>has been divided — verb phrase with participle</span></div>
            <div><strong>omnis</strong><span>all / whole — qualifies Gallia</span></div>
            <div><strong>in partes tres</strong><span>into three parts — preposition with accusative</span></div>
          </div>
          <p className="sample-insight">Notice: <em>divisa</em> is feminine singular, like <em>Gallia</em>. This grammatical agreement helps us see which words belong together.</p>
        </div>
      </section>
      <section id="method" className="content method-section">
        <p className="eyebrow">THE PELEGRINUS APPROACH</p>
        <h2>Language, context, interpretation and conversation.</h2>
        <p className="section-intro">At Pelegrinus, the original text is at the centre of study. We combine careful language teaching with attention to the historical and literary world in which a text acquires meaning.</p>
        <div className="method-grid">
          <article><h3>01 · Language</h3><p>Vocabulary, grammar, syntax and translation choices.</p></article>
          <article><h3>02 · Context</h3><p>Author, genre, historical circumstances and audience.</p></article>
          <article><h3>03 · Interpretation</h3><p>Meaning, imagery, argument and nuance.</p></article>
          <article><h3>04 · Conversation</h3><p>Asking questions, reading together and making connections.</p></article>
        </div>
      </section>
      <section id="about" className="content teacher-section">
        <p className="eyebrow">YOUR TEACHER</p>
        <h2>Guidance from an experienced classicist.</h2>
        <p>Dr David Kromhout is a teacher of classical languages and a researcher. His work is rooted in the classical humanities and the study of ancient texts. His teaching centres on careful reading: understanding not only what a text means, but also how that meaning is made.</p>
        <p>The small group allows time for questions, explanation and shared discussion. You are not expected to master everything on your own from the outset.</p>
      </section>
      <section id="questions" className="content faq-section">
        <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
        <h2>Is this course right for me?</h2>
        <div className="faq-list">
          <details><summary>Do I need prior knowledge of Latin?</summary><p>No. The course starts with the basics and is intended for beginners. If you studied Latin at school but have forgotten most of it, you are welcome too.</p></details>
          <details><summary>How much time will it take?</summary><p>Each live lesson lasts 90 minutes. Allow approximately 30 minutes per week for independent practice in addition to the lessons.</p></details>
          <details><summary>Is the course taught in English?</summary><p>No. The course is taught in Dutch. The course title is in English, but all teaching, guidance and discussion are in Dutch.</p></details>
          <details><summary>What will I be able to do after six lessons?</summary><p>You will have encountered the main grammatical foundations and practised a systematic approach to short authentic passages. This is a first step; reading complex classical texts independently requires further study.</p></details>
          <details><summary>Will the course definitely run?</summary><p>The group will run once at least six participants have confirmed and paid for their places. Your initial enquiry is non-binding. If the minimum is not reached, the course will not run and you will not be invoiced.</p></details>
          <details><summary>How do I register?</summary><p>Email your name and your interest in Read Latin from the Sources. You will receive a personal reply with the next steps. Payment of €225 is only requested after the cohort is confirmed.</p></details>
        </div>
        <a className="button button-primary" href="mailto:silenusalcibiades@gmail.com?subject=Question%20about%20Read%20Latin%20from%20the%20Sources">Ask a question or register your interest →</a>
      </section>
      <section id="essays" className="content essays">
        <p className="eyebrow">FURTHER READING</p>
        <h2>Ideas, texts and reflections.</h2>
        <p>Explore essays and short lessons on classical literature, language, history and the intellectual traditions that continue to shape our world.</p>
        <a className="text-link" href="/en/blog">Explore the blog archive →</a>
      </section>
      <section className="newsletter-band">
        <div>
          <p className="eyebrow">POMPEII · LATIN FROM SCRATCH</p>
          <h2>Read along with the classics.</h2>
          <p>The English-language Silenus Alcibiades, PhD newsletter explores short Latin texts, from inscriptions on ancient walls to Roman poets.</p>
        </div>
        <a className="button" href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Subscribe to the newsletter ↗</a>
      </section>
      <section className="content">
        <p className="eyebrow">ABOUT PELEGRINUS</p>
        <h2>A classical education is never out of reach.</h2>
        <p>Serious humanistic education should not be reserved for the young, or for those following a particular academic path. Curiosity has no age limit, and it is never too late to begin studying the languages and texts that have shaped our intellectual inheritance.</p>
        <p>Pelegrinus is the educational project of Dr David Kromhout PhD, teacher and scholar of the classical humanities.</p>
      </section>
      <footer id="contact">
        <span>PELEGRINUS</span><span>Read the classics in their own words.</span>
        <a href="/en/blog">Blog</a><a href="https://silenusalcibiadesphd.substack.com" target="_blank" rel="noreferrer">Newsletter</a><a href="mailto:silenusalcibiades@gmail.com">Contact</a><a href="/en/privacy">Privacy</a><a href="/en/terms">Course terms</a><a href="/en/withdrawal">Right of withdrawal</a>
      </footer>
    </main>
  );
}
