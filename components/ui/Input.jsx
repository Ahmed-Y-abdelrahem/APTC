export default function Input({ label, className, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`px-4 py-3 rounded-xl bg-white dark:bg-darkHover
        border border-gray-300 dark:border-white/10
        focus:ring-2 focus:ring-primary outline-none transition ${className}`}
      />
    </div>
  );
}
