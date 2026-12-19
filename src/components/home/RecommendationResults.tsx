import { forwardRef } from "react";
import { ExternalLink } from "lucide-react";
import type { Recommendations } from "@/lib/recommendations";
import ResourceCard from "./ResourceCard";

interface RecommendationResultsProps {
  results: Recommendations;
}

const RecommendationResults = forwardRef<HTMLHeadingElement, RecommendationResultsProps>(
  ({ results }, headingRef) => (
    <div className="animate-rise-in motion-reduce:animate-none space-y-10 text-left">
      <section aria-labelledby="wk-results-heading">
        <h3
          id="wk-results-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mb-4 scroll-mt-28 text-lg font-semibold text-ink focus:outline-none"
        >
          From Wonder Kid EDU
        </h3>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {results.internal.map((r) => (
            <li key={r.id}>
              <ResourceCard resource={r} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="wk-outside-heading">
        <h3 id="wk-outside-heading" className="mb-3 text-lg font-semibold text-ink">
          Helpful outside resources
        </h3>
        <ul className="divide-y divide-ink/5 overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-[0_4px_20px_rgba(63,61,86,0.06)]">
          {results.external.map((x) => (
            <li key={x.href}>
              <a
                href={x.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-cream focus-visible:ring-inset"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{x.site}</p>
                  <p className="text-sm text-ink-muted">{x.description}</p>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-ink"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  ),
);

RecommendationResults.displayName = "RecommendationResults";

export default RecommendationResults;
