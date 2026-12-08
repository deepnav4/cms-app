import { Suspense } from "react";
import { CmsHomeContent } from "../components/cms-home-content";

export default function Home() {
  return (
    <Suspense fallback={<div className="page-loading" aria-label="Loading home" />}>
      <CmsHomeContent />
    </Suspense>
  );
}
