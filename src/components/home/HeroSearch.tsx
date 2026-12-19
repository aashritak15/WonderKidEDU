import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp } from "lucide-react";
import { getRecommendations, type Recommendations } from "@/lib/recommendations";
import SuggestionChips from "./SuggestionChips";
import RecommendationResults from "./RecommendationResults";

type Status = "idle" | "loading" | "done";

const TypingDots = () => (
  <div
    role="status"
    className="mx-auto flex w-fit items-center gap-3 rounded-2xl border border-ink/5 bg-white px-5 py-3 shadow-sm animate-rise-in motion-reduce:animate-none"
  >
    <span className="flex gap-1" aria-hidden="true">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-2 w-2 rounded-full bg-sky-ink animate-dot-bounce motion-reduce:animate-none"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
    <span className="text-sm text-ink-muted">Finding resources for you…</span>
  </div>
);

interface HeroSearchProps {
  /** Extra classes for the wrapper. */
  className?: string;
}

const HeroSearch = ({ className = "" }: HeroSearchProps) => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<Recommendations | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const requestId = useRef(0);

  const submit = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    const id = ++requestId.current;
    setStatus("loading");
    const data = await getRecommendations(trimmed);
    if (id !== requestId.current) return; // a newer request superseded this one
    setResults(data);
    setStatus("done");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submit(query);
  };

  const handleChip = (suggestion: string) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  // Move focus (and the viewport) to the results once they render.
  useEffect(() => {
    if (status !== "done") return;
    const heading = resultsHeadingRef.current;
    if (!heading) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [status, results]);

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl" role="search">
        <label htmlFor="wk-hero-search" className="sr-only">
          Describe what you're working on with your child
        </label>
        <div className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white p-2 pl-5 shadow-[0_8px_30px_rgba(63,61,86,0.08)] transition-shadow focus-within:shadow-[0_8px_30px_rgba(91,141,184,0.22)] focus-within:ring-2 focus-within:ring-sky-ink">
          <input
            id="wk-hero-search"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. My 6-year-old is nonverbal and I want to help him communicate"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-3 text-base text-ink placeholder:text-ink-muted/80 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-lg"
          />
          <button
            type="submit"
            aria-label="Get recommendations"
            disabled={status === "loading"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-ink shadow-sm transition-colors hover:bg-[#95BBE0] disabled:cursor-wait disabled:opacity-60"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </form>

      <div className="mt-5">
        <SuggestionChips onSelect={handleChip} />
      </div>

      <div aria-live="polite" className="mt-10">
        {status === "loading" && <TypingDots />}
        {status === "done" && results && (
          <div key={results.query}>
            <RecommendationResults ref={resultsHeadingRef} results={results} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSearch;
