export default function SplashScreen({ brandName = "rafikahfi" }) {
  return (
    <div
      className="fixed inset-0 z-100 grid place-items-center bg-ink text-white pointer-events-none animate-curtain"
      aria-hidden="true"
    >
      <span className="font-display font-semibold text-[clamp(1.6rem,4vw,3rem)] leading-none tracking-tighter animate-brand-in">
        {brandName}
        <span className="text-white">.</span>
      </span>
    </div>
  );
}
