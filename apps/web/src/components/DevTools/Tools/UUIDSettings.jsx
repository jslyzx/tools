import { twMerge } from "tailwind-merge";

export function UUIDSettings({
  uuidCount,
  onUuidCountChange,
  uuidFormat,
  onUuidFormatChange,
  dark,
}) {
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const sub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="mb-3 flex flex-wrap items-center gap-3">
      <span className={twMerge("text-sm font-medium", sub)}>数量</span>
      <input
        type="number"
        min="1"
        max="100"
        value={uuidCount}
        onChange={(e) => onUuidCountChange(Number(e.target.value))}
        className={twMerge(
          "px-3 py-1.5 rounded-lg border text-sm w-20 focus:outline-none focus:ring-2 focus:ring-blue-500",
          inputCls,
        )}
      />
      <span className={twMerge("text-sm font-medium", sub)}>格式</span>
      <select
        value={uuidFormat}
        onChange={(e) => onUuidFormatChange(e.target.value)}
        className={twMerge(
          "px-3 py-1.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
          inputCls,
        )}
      >
        <option value="32">32位（无横杠）</option>
        <option value="36">36位（标准带横杠）</option>
      </select>
    </div>
  );
}
