import { cn } from "@/lib/utils";

export function Select({
  label = "",
  options = [],
  value = "",
  onChange = () => {},
  className = "",
  error = "",
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-foreground mb-2">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        className={cn(
          "w-full px-4 py-2 border border-gray-300 rounded-lg",
          "focus:ring-2 focus:ring-primary focus:border-transparent outline-none",
          "transition duration-200 bg-white",
          error && "border-red-500 focus:ring-red-500",
          className,
        )}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
