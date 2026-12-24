import DecipheringText from "./DecipheringText";

export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="relative pt-14 pb-10 md:pt-24 md:pb-16">
      <div aria-hidden="true" className="horizon absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 -z-10" />
      <h1 className="font-display font-black text-[clamp(2rem,11vw,8.5rem)] leading-[0.9] text-foreground">
        <DecipheringText text={title} speed={30} />
      </h1>
      {children}
    </header>
  );
}
