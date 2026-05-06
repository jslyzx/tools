import { twMerge } from "tailwind-merge";
import { Globe, Lock } from "lucide-react";

export function Footer({ dark }) {
  const cardBg = dark
    ? "bg-[#242424] border-gray-800"
    : "bg-white border-gray-200";
  const sub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <footer
      className={twMerge(
        "px-5 py-2 border-t flex items-center justify-between text-xs",
        cardBg,
      )}
    >
      <div className="flex items-center gap-4">
        <span className={twMerge("flex items-center gap-1", sub)}>
          <Globe size={11} />
          UTF-8
        </span>
        <span className={twMerge("flex items-center gap-1", sub)}>
          <Lock size={11} />
          数据本地处理，不上传服务器
        </span>
      </div>
      <span className={sub}>开发者工具箱 v2.3.0</span>
    </footer>
  );
}
