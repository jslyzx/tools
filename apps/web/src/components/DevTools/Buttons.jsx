import { twMerge } from "tailwind-merge";

export function Btn({
  children,
  onClick,
  variant = "primary",
  icon: Icon,
  size = "md",
  className,
  disabled,
}) {
  const v = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary:
      "bg-gray-700 text-gray-200 hover:bg-gray-600 border border-gray-600",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-100",
    success: "bg-green-100 text-green-700 border border-green-200",
  };
  const s = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm font-medium",
    lg: "px-5 py-2 text-base",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={twMerge(
        "inline-flex items-center gap-1.5 rounded-lg transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none",
        v[variant],
        s[size],
        className,
      )}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
}

export function IconBtn({ icon: Icon, onClick, title, active, dark }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={twMerge(
        "p-1.5 rounded-lg transition-colors",
        active
          ? "bg-blue-50 text-blue-600"
          : dark
            ? "text-gray-400 hover:bg-gray-700"
            : "text-gray-500 hover:bg-gray-100",
      )}
    >
      <Icon size={16} />
    </button>
  );
}
