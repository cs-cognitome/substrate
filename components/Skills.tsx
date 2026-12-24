interface SkillGroup {
  category: string;
  items: string[];
}

export default function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 print:gap-y-3">
      {skills.map((group) => (
        <div key={group.category}>
          <dt className="text-xl font-bold">{group.category}</dt>
          <dd className="mt-3 text-lg leading-relaxed text-muted">{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
