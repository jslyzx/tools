import { twMerge } from "tailwind-merge";
import { Copy, Check } from "lucide-react";

export function UUIDList({ uuidList, onCopy, copied, dark }) {
  const sub = dark ? "text-gray-400" : "text-gray-500";

  if (uuidList.length === 0) {
    return (
      <div
        className={twMerge(
          "rounded-xl border p-12 text-center text-sm italic",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-gray-50 border-gray-200",
          sub,
        )}
      >
        点击「生成」按钮开始生成 UUID
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "rounded-xl border overflow-hidden",
        dark ? "border-gray-700" : "border-gray-200",
      )}
    >
      {uuidList.map((u, i) => (
        <div
          key={i}
          className={twMerge(
            "flex items-center justify-between px-4 py-2.5 border-b last:border-b-0 group transition-colors",
            dark
              ? "border-gray-800 hover:bg-gray-800"
              : "border-gray-100 hover:bg-gray-50",
          )}
        >
          <span
            className={twMerge(
              "font-mono text-sm",
              dark ? "text-green-400" : "text-blue-600",
            )}
          >
            {u}
          </span>
          <button
            onClick={() => onCopy(u, i)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-gray-400 hover:text-blue-500"
          >
            {copied === i ? (
              <Check size={13} className="text-green-500" />
            ) : (
              <Copy size={13} />
            )}
          </button>
        </div>
      ))}
    </div>
  );
}
