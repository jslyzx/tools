import { twMerge } from "tailwind-merge";
import { Copy, Check } from "lucide-react";

export function HashResults({ hashResults, onCopy, copied, dark }) {
  const sub = dark ? "text-gray-400" : "text-gray-500";

  if (!hashResults) {
    return (
      <div
        className={twMerge(
          "rounded-xl border p-10 text-center text-sm italic",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-gray-50 border-gray-200",
          sub,
        )}
      >
        输入内容后点击「计算哈希」，将同时输出 MD5、SHA-1、SHA-256、SHA-512
      </div>
    );
  }

  const hashRows = [
    { label: "MD5", value: hashResults.md5, color: "text-blue-500" },
    { label: "SHA-1", value: hashResults.sha1, color: "text-purple-500" },
    { label: "SHA-256", value: hashResults.sha256, color: "text-amber-500" },
    { label: "SHA-512", value: hashResults.sha512, color: "text-rose-500" },
  ];

  return (
    <div
      className={twMerge(
        "rounded-xl border overflow-hidden",
        dark ? "border-gray-700" : "border-gray-200",
      )}
    >
      {hashRows.map((row, i) => (
        <div
          key={i}
          className={twMerge(
            "flex items-start gap-4 px-5 py-4 border-b last:border-b-0",
            dark
              ? "border-gray-800 hover:bg-gray-800"
              : "border-gray-100 hover:bg-gray-50",
          )}
        >
          <span
            className={twMerge(
              "text-xs font-bold w-16 flex-shrink-0 pt-0.5",
              row.color,
            )}
          >
            {row.label}
          </span>
          <span
            className={twMerge(
              "font-mono text-xs break-all flex-1",
              dark ? "text-gray-300" : "text-gray-700",
            )}
          >
            {row.value}
          </span>
          <button
            onClick={() => onCopy(row.value, row.label)}
            className="flex-shrink-0 p-1 rounded text-gray-400 hover:text-blue-500 transition-colors"
          >
            {copied === row.label ? (
              <Check size={14} className="text-green-500" />
            ) : (
              <Copy size={14} />
            )}
          </button>
        </div>
      ))}
    </div>
  );
}
