export default function Reveal({ children, className = "", delay = 0 }) {
  const safeDelay = Math.max(0, Number(delay) || 0);
  const style = safeDelay > 0 ? { "--delay": `${safeDelay}ms` } : undefined;

  return (
    <div className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
