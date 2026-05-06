import { twMerge } from "tailwind-merge";

export function IDCardGenSettings({ idCount, onIdCountChange, dark }) {
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const sub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="mb-3 flex flex-wrap items-center gap-3">
      <span className={twMerge("text-sm font-medium", sub)}>生成数量</span>
      <input
        type="number"
        min="1"
        max="50"
        value={idCount}
        onChange={(e) => onIdCountChange(Number(e.target.value))}
        className={twMerge(
          "px-3 py-1.5 rounded-lg border text-sm w-20 focus:outline-none focus:ring-2 focus:ring-blue-500",
          inputCls,
        )}
      />
      <span className={twMerge("text-xs", sub)}>
        （最多50条，随机生成，仅供测试）
      </span>
    </div>
  );
}
