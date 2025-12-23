import { cn } from "@/lib/utils";

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  ...props
}) {
  const variants = {
    primary: "bg-primary text-white hover:bg-green-600 active:bg-green-700",
    secondary:
      "bg-secondary text-white hover:bg-orange-600 active:bg-orange-700",
    outline:
      "border-2 border-primary text-primary hover:bg-primary/5 active:bg-primary/10",
    ghost: "text-foreground hover:bg-gray-100 active:bg-gray-200",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={cn(
        "font-semibold rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
