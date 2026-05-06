import { twMerge } from "tailwind-merge";
import { Copy, Check } from "lucide-react";

export function RegexTool({
  regexPattern,
  onRegexPatternChange,
  regexFlags,
  onRegexFlagsChange,
  regexTest,
  onRegexTestChange,
  regexResult,
  onCopy,
  copied,
  dark,
}) {
  const sub = dark ? "text-gray-400" : "text-gray-500";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";

  return (
    <div className="space-y-4">
      {/* Pattern + Flags */}
      <div
        className={twMerge(
          "flex gap-2 p-3 rounded-xl border items-center",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-white border-gray-300",
        )}
      >
        <span
          className={twMerge(
            "font-mono text-lg font-bold",
            dark ? "text-gray-500" : "text-gray-400",
          )}
        >
          /
        </span>
        <input
          value={regexPattern}
          onChange={(e) => onRegexPatternChange(e.target.value)}
          placeholder="输入正则表达式..."
          spellCheck={false}
          className={twMerge(
            "flex-1 bg-transparent font-mono text-sm focus:outline-none",
            dark ? "text-gray-200" : "text-gray-800",
          )}
        />
        <span
          className={twMerge(
            "font-mono text-lg font-bold",
            dark ? "text-gray-500" : "text-gray-400",
          )}
        >
          /
        </span>
        <input
          value={regexFlags}
          onChange={(e) => onRegexFlagsChange(e.target.value)}
          placeholder="flags"
          spellCheck={false}
          className={twMerge(
            "w-16 bg-transparent font-mono text-sm focus:outline-none text-blue-500",
            dark ? "" : "text-blue-600",
          )}
        />
      </div>

      {/* Status */}
      <div className="flex items-center gap-3">
        {regexResult?.error ? (
          <span className="text-red-500 text-sm">✗ {regexResult.error}</span>
        ) : regexPattern && regexResult ? (
          <span
            className={twMerge(
              "text-sm font-medium",
              regexResult.count > 0 ? "text-green-600" : "text-orange-500",
            )}
          >
            {regexResult.count > 0
              ? `✓ 匹配到 ${regexResult.count} 处`
              : "未找到匹配"}
          </span>
        ) : (
          <span className={twMerge("text-sm", sub)}>
            实时匹配，支持所有 JS 正则标志（g、i、m、s、u…）
          </span>
        )}
      </div>

      {/* Test string */}
      <div>
        <label className={twMerge("block text-sm font-medium mb-2", sub)}>
          测试字符串
        </label>
        <div className="relative">
          <textarea
            value={regexTest}
            onChange={(e) => onRegexTestChange(e.target.value)}
            placeholder="在此输入要测试的文本..."
            spellCheck={false}
            rows={6}
            className={twMerge(
              "w-full px-4 py-3 rounded-xl border text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 relative z-10 bg-transparent",
              inputCls,
            )}
          />
        </div>
      </div>

      {/* Match results */}
      {regexResult && !regexResult.error && regexResult.matches.length > 0 && (
        <div>
          <div className={twMerge("text-sm font-semibold mb-2", sub)}>
            匹配详情
          </div>
          <div
            className={twMerge(
              "rounded-xl border overflow-hidden",
              dark ? "border-gray-700" : "border-gray-200",
            )}
          >
            {regexResult.matches.map((m, i) => (
              <div
                key={i}
                className={twMerge(
                  "flex items-center gap-4 px-4 py-3 border-b last:border-b-0 text-sm",
                  dark ? "border-gray-800" : "border-gray-100",
                )}
              >
                <span
                  className={twMerge(
                    "w-6 text-center text-xs font-bold rounded-full",
                    dark
                      ? "bg-blue-900 text-blue-300"
                      : "bg-blue-100 text-blue-600",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={twMerge(
                    "font-mono font-bold",
                    dark ? "text-yellow-300" : "text-yellow-600",
                  )}
                >
                  "{m.match}"
                </span>
                <span className={twMerge("text-xs", sub)}>位置: {m.index}</span>
                {m.groups.length > 0 && (
                  <span className={twMerge("text-xs", sub)}>
                    分组:{" "}
                    {m.groups.map((g, j) => `$${j + 1}="${g}"`).join(", ")}
                  </span>
                )}
                <button
                  onClick={() => onCopy(m.match, `m${i}`)}
                  className="ml-auto p-1 rounded text-gray-400 hover:text-blue-500"
                >
                  {copied === `m${i}` ? (
                    <Check size={12} className="text-green-500" />
                  ) : (
                    <Copy size={12} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
