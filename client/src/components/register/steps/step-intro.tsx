export function StepIntro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-base">{subtitle}</p>
    </div>
  );
}
