export default function SectionLabel({ index, children }) {
  return (
    <div className="grid grid-cols-[70px_1fr] items-center gap-4.5 pb-4.5 border-b border-line text-muted text-[0.64rem] font-semibold uppercase tracking-[0.12em]">
      <span className="text-brand-blue" aria-hidden="true">
        {index}
      </span>
      <p>{children}</p>
    </div>
  );
}
