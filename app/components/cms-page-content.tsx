import { connection } from "next/server";
import { getPageContent } from "../../lib/site-pages";
import { ContentPage } from "./content-page";
import type { PageSlug } from "../content/pages";

export async function CmsPageContent({ slug }: { slug: PageSlug }) {
  await connection();
  const content = await getPageContent(slug);
  return <ContentPage content={content} />;
}
