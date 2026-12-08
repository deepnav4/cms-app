import type { PageContent } from "../content/pages";

export function ContentPage({ content }: { content: PageContent }) {
  return (
    <main className="content-main">
      <div className="page-intro">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="lead">{content.description}</p>
      </div>
      <div className="prose">
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}
