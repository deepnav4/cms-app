import { connection } from "next/server";
import Link from "next/link";
import { getPageContent } from "../../lib/site-pages";

export async function CmsHomeContent() {
  await connection();
  const content = await getPageContent("home");

  return (
    <main className="home-main">
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="lead">{content.description}</p>
          <Link className="text-link" href="/about">
            A little about us <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-circle" />
          <span className="hero-art-caption">A practice in possibility</span>
        </div>
      </section>
      {content.paragraphs.length > 0 && (
        <section className="home-body prose">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      )}
      <section className="home-links" aria-label="Explore the site">
        <Link href="/services">
          <span className="card-number">01</span>
          <span className="card-title">What we do</span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="/journal">
          <span className="card-number">02</span>
          <span className="card-title">Notes & ideas</span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="/contact">
          <span className="card-number">03</span>
          <span className="card-title">Start a conversation</span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
