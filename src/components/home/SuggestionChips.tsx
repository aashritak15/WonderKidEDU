export const DEFAULT_SUGGESTIONS = [
  "Preparing for an IEP meeting",
  "My child uses AAC",
  "Managing tough behaviors",
  "Teaching everyday skills",
  "Using rewards effectively",
];

interface SuggestionChipsProps {
  onSelect: (suggestion: string) => void;
  suggestions?: string[];
}

const SuggestionChips = ({ onSelect, suggestions = DEFAULT_SUGGESTIONS }: SuggestionChipsProps) => (
  <ul className="flex flex-wrap justify-center gap-2" aria-label="Suggested topics">
    {suggestions.map((s) => (
      <li key={s}>
        <button
          type="button"
          onClick={() => onSelect(s)}
          className="rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-butter focus-visible:bg-butter"
        >
          {s}
        </button>
      </li>
    ))}
  </ul>
);

export default SuggestionChips;
