import { twMerge } from "tailwind-merge";

export function DESKeyInput({ desKey, onDesKeyChange, dark }) {
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const sub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="mb-3 flex flex-wrap items-center gap-3">
      <span className={twMerge("text-sm font-medium", sub)}>
        DES 密钥（8位）
      </span>
      <input
        value={desKey}
        onChange={(e) => onDesKeyChange(e.target.value)}
        maxLength={8}
        placeholder="请输入8位密钥"
        className={twMerge(
          "px-3 py-1.5 rounded-lg border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 w-44",
          inputCls,
        )}
      />
      <span className={twMerge("text-xs", sub)}>
        {desKey.length}/8 位 · ECB + PKCS7 · 输出 HEX
      </span>
    </div>
  );
}
