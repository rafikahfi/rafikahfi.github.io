export default function SplashScreen({ brandName = "rafikahfi" }) {
  return (
    <div className="entry-reveal" aria-hidden="true">
      <span>
        {brandName}
        <span>.</span>
      </span>
    </div>
  );
}
