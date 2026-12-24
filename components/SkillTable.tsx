interface SkillGroup {
  category: string;
  items: string[];
}

export default function SkillTable({ skills }: { skills: SkillGroup[] }) {
  return (
    <dl className="border-t border-border">
      {skills.map((group) => (
        <div
          key={group.category}
          className="group grid md:grid-cols-[17rem_1fr] gap-x-8 gap-y-2 border-b border-border py-5 hover:bg-surface transition-colors"
        >
          <dt className="font-mono text-sm leading-7 text-primary">{group.category}</dt>
          <dd className="flex flex-wrap gap-x-6 gap-y-1 text-lg leading-7 text-foreground">
            {group.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
