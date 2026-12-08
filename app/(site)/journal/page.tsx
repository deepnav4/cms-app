import { Suspense } from "react";
import { CmsPageContent } from "../../components/cms-page-content";

export default function JournalPage() {
  return (
    <Suspense fallback={<div className="page-loading" aria-label="Loading page" />}>
      <CmsPageContent slug="journal" />
    </Suspense>
  );
}
