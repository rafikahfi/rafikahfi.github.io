export default function SectionLabel({ index, children }) {
  return (
    <div className="section-label">
      <span aria-hidden="true">{index}</span>
      <p>{children}</p>
    </div>
  );
}
