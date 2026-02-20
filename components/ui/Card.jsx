export default function Card({ children, className }) {
  return (
    <div
      className={`rounded-2xl mt-20 p-6 bg-white/70 dark:bg-darkHover/60
      backdrop-blur-lg border border-black/5 dark:border-white/10
      shadow-lg transition hover:shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}
