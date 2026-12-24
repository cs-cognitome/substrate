import FilterList from "./FilterList";

export const TAXONOMY = [
  "Random Thoughts Out Loud",
  "GenAI & LLMs",
  "AI Ethics",
  "Drones",
  "Privacy & Anonymity",
  "Studying Notes",
] as const;

interface ResearchFiltersProps {
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  tagCounts: Record<string, number>;
  onClear: () => void;
}

export default function ResearchFilters(props: ResearchFiltersProps) {
  return <FilterList heading="RESEARCH VECTORS" tags={TAXONOMY} {...props} />;
}
