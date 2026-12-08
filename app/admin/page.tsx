import { Suspense } from "react";
import Link from "next/link";
import { isAdminAuthenticated } from "../../lib/admin-auth";
import { getAllPageContent } from "../../lib/site-pages";
import { login, logout, publishPage } from "./actions";

const pageLabels: Record<string, string> = {
  home: "Home",
  about: "About",
  services: "Services",
  journal: "Journal",
  contact: "Contact",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    published?: string;
  }>;
}) {
  return (
    <Suspense fallback={<div className="admin-loading">Loading editor…</div>}>
      <AdminContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminContent({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    published?: string;
  }>;
}) {
  const authenticated = await isAdminAuthenticated();
  const params = await searchParams;

  if (!authenticated) {
    return (
      <main className="admin-login">
        <div className="admin-login-card">
          <p className="eyebrow">Fieldwork Studio</p>
          <h1>Sign in to edit your site</h1>
          <p className="admin-hint">Enter your administrator password.</p>
          {params.error === "invalid" && (
            <p className="admin-alert" role="alert">
              That password didn’t match. Please try again.
            </p>
          )}
          <form action={login} className="admin-form">
            <label htmlFor="admin-password">Password</label>
            <input
              autoComplete="current-password"
              id="admin-password"
              name="password"
              required
              type="password"
            />
            <button className="admin-button" type="submit">
              Sign in
            </button>
          </form>
        </div>
      </main>
    );
  }

  const pages = await getAllPageContent();

  return (
    <main className="admin-main">
      <header className="admin-header">
        <div>
          <p className="eyebrow">Fieldwork Studio</p>
          <h1>Edit your website</h1>
          <p className="admin-hint">
            Update a page and publish it to make the changes live.
          </p>
        </div>
        <form action={logout}>
          <button className="admin-button admin-button-secondary" type="submit">
            Sign out
          </button>
        </form>
      </header>

      {params.error === "validation" && (
        <p className="admin-alert" role="alert">
          Check the page fields and try again. Required fields must be filled in.
        </p>
      )}
      {params.published && (
        <p className="admin-success" role="status">
          {pageLabels[params.published] ?? "Page"} published successfully.
        </p>
      )}

      <div className="admin-pages">
        {pages.map(({ slug, content }) => (
          <section className="admin-page-card" key={slug}>
            <div className="admin-page-heading">
              <div>
                <p className="admin-page-label">{pageLabels[slug]}</p>
                <h2>{content.title}</h2>
              </div>
              <Link
                className="admin-preview-link"
                href={slug === "home" ? "/" : `/${slug}`}
                target="_blank"
              >
                Preview <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <form action={publishPage} className="admin-form">
              <input name="slug" type="hidden" value={slug} />
              <label htmlFor={`${slug}-title`}>Page title</label>
              <input
                defaultValue={content.title}
                id={`${slug}-title`}
                maxLength={160}
                name="title"
                required
              />

              <label htmlFor={`${slug}-eyebrow`}>Small heading</label>
              <input
                defaultValue={content.eyebrow}
                id={`${slug}-eyebrow`}
                maxLength={100}
                name="eyebrow"
                required
              />

              <label htmlFor={`${slug}-description`}>Intro text</label>
              <textarea
                defaultValue={content.description}
                id={`${slug}-description`}
                maxLength={1000}
                name="description"
                required
                rows={3}
              />

              <label htmlFor={`${slug}-body`}>Body text</label>
              <textarea
                defaultValue={content.paragraphs.join("\n\n")}
                id={`${slug}-body`}
                maxLength={20000}
                name="body"
                rows={5}
              />
              <p className="admin-field-hint">
                Separate paragraphs with a blank line.
              </p>

              <button className="admin-button" type="submit">
                Publish {pageLabels[slug]}
              </button>
            </form>
          </section>
        ))}
      </div>
    </main>
  );
}
