import clsx from "clsx";

interface FilterListProps {
  heading: string;
  tags: readonly string[];
  activeTags: string[];
  tagCounts: Record<string, number>;
  onToggleTag: (tag: string) => void;
  onClear: () => void;
}

export default function FilterList({ heading, tags, activeTags, tagCounts, onToggleTag, onClear }: FilterListProps) {
  return (
    <div className="font-mono text-sm">
      <div className="flex items-center justify-between min-h-8 text-muted">
        <h2>{heading}</h2>
        {activeTags.length > 0 && (
          <button onClick={onClear} className="text-primary hover:text-foreground transition-colors">
            [CLEAR]
          </button>
        )}
      </div>
      <div className="flex flex-wrap lg:flex-col gap-x-6">
        {tags.map((tag) => {
          const count = tagCounts[tag] || 0;
          const isActive = activeTags.includes(tag);
          return (
            <button
              key={tag}
              aria-pressed={isActive}
              onClick={() => onToggleTag(tag)}
              className={clsx(
                "flex items-center gap-3 min-h-11 lg:min-h-9 text-left transition-colors hover:text-primary",
                isActive ? "text-primary" : count ? "text-foreground" : "text-dim"
              )}
            >
              <span aria-hidden="true" className="whitespace-pre">{isActive ? "[x]" : "[ ]"}</span>
              <span>{tag}</span>
              <span className="lg:ml-auto text-dim">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
