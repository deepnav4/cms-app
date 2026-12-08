import { Suspense } from "react";
import { CmsPageContent } from "../../components/cms-page-content";

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="page-loading" aria-label="Loading page" />}>
      <CmsPageContent slug="about" />
    </Suspense>
  );
}
