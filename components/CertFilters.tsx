import FilterList from "./FilterList";

const CERT_TAXONOMY = [
  "AI",
  "Defensive",
  "Offensive",
  "AWS",
  "Cloud",
  "Azure",
  "Microsoft",
  "Threat Intelligence",
  "IT Service",
] as const;

interface CertFiltersProps {
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  tagCounts: Record<string, number>;
  onClear: () => void;
}

export default function CertFilters(props: CertFiltersProps) {
  return <FilterList heading="CHOOSE TAG" tags={CERT_TAXONOMY} {...props} />;
}
