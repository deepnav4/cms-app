import "server-only";

import {
  pageContent,
  type PageContent,
  type PageSlug,
} from "../app/content/pages";
import { getDatabase } from "./database";

type SitePageRow = {
  slug: PageSlug;
  eyebrow: string;
  title: string;
  description: string;
  body: string;
};

function toPageContent(row: SitePageRow): PageContent {
  return {
    eyebrow: row.eyebrow,
    title: row.title,
    description: row.description,
    paragraphs: row.body
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
  };
}

export async function getPageContent(slug: PageSlug): Promise<PageContent> {
  const sql = getDatabase();
  const rows = await sql`
    SELECT slug, eyebrow, title, description, body
    FROM site_pages
    WHERE slug = ${slug}
    LIMIT 1
  `;

  const row = rows[0] as SitePageRow | undefined;
  return row ? toPageContent(row) : pageContent[slug];
}

export async function getAllPageContent() {
  const sql = getDatabase();
  const rows = await sql`
    SELECT slug, eyebrow, title, description, body
    FROM site_pages
  `;
  const savedPages = new Map(
    (rows as SitePageRow[]).map((row) => [row.slug, toPageContent(row)]),
  );

  return Object.entries(pageContent).map(([slug, fallback]) => ({
    slug: slug as PageSlug,
    content: savedPages.get(slug as PageSlug) ?? fallback,
  }));
}

export async function savePageContent(
  slug: PageSlug,
  content: Omit<PageContent, "paragraphs"> & { body: string },
) {
  const sql = getDatabase();
  await sql`
    INSERT INTO site_pages (slug, eyebrow, title, description, body, updated_at)
    VALUES (${slug}, ${content.eyebrow}, ${content.title}, ${content.description}, ${content.body}, NOW())
    ON CONFLICT (slug) DO UPDATE SET
      eyebrow = EXCLUDED.eyebrow,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      body = EXCLUDED.body,
      updated_at = NOW()
  `;
}
