import { twMerge } from "tailwind-merge";
import { Terminal, FileCode } from "lucide-react";

export function StandardIOPanel({ input, output, error, onInputChange, dark }) {
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const panelBg = dark
    ? "bg-[#1e1e1e] border-gray-800"
    : "bg-[#f8f9fa] border-gray-200";
  const sub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="flex flex-col md:flex-row gap-4 min-h-[380px]">
      <div className="flex-1 flex flex-col">
        <div
          className={twMerge(
            "flex items-center justify-between mb-2 text-xs font-semibold uppercase",
            sub,
          )}
        >
          <span className="flex items-center gap-1.5">
            <Terminal size={11} />
            输入
          </span>
          <span>{input.length} 字符</span>
        </div>
        <textarea
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="在此粘贴或输入内容..."
          spellCheck={false}
          className={twMerge(
            "flex-1 p-4 font-mono text-sm resize-none rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all min-h-[300px]",
            inputCls,
          )}
        />
      </div>
      <div className="flex-1 flex flex-col">
        <div
          className={twMerge(
            "flex items-center justify-between mb-2 text-xs font-semibold uppercase",
            sub,
          )}
        >
          <span className="flex items-center gap-1.5">
            <FileCode size={11} className="text-blue-500" />
            输出
          </span>
          {error && (
            <span className="text-red-500 font-medium normal-case">
              {error}
            </span>
          )}
        </div>
        <pre
          className={twMerge(
            "flex-1 p-4 font-mono text-sm overflow-auto rounded-xl border whitespace-pre-wrap break-all min-h-[300px]",
            panelBg,
            dark ? "text-green-400" : "text-blue-700",
          )}
        >
          {output || (
            <span className={twMerge("italic", sub)}>
              处理结果将显示在此处…
            </span>
          )}
        </pre>
      </div>
    </div>
  );
}
