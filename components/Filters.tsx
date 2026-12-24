import clsx from "clsx";

interface FiltersProps {
  label: string;
  tags: readonly string[];
  activeTags: string[];
  tagCounts: Record<string, number>;
  onToggleTag: (tag: string) => void;
  onClear: () => void;
}

export default function Filters({ label, tags, activeTags, tagCounts, onToggleTag, onClear }: FiltersProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const count = tagCounts[tag] || 0;
        const isActive = activeTags.includes(tag);
        return (
          <button
            key={tag}
            aria-pressed={isActive}
            onClick={() => onToggleTag(tag)}
            className={clsx(
              "min-h-11 px-4 rounded-full border transition-colors",
              isActive ? "border-ink bg-ink text-white" : "border-rule hover:border-ink",
              !isActive && !count && "text-muted"
            )}
          >
            {tag} <span className={isActive ? "text-white" : "text-muted"}>{count}</span>
          </button>
        );
      })}
      {activeTags.length > 0 && (
        <button onClick={onClear} className="min-h-11 px-3 text-blue underline underline-offset-4">Clear</button>
      )}
    </div>
  );
}
