import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "motion/react";
import { History, Trash2, RefreshCw, ExternalLink } from "lucide-react";
import { DEV_LINKS } from "@/data/devLinks";

export function Sidebar({
  show,
  history,
  onClearHistory,
  onRestoreItem,
  dark,
}) {
  if (!show) return null;

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const cardBg = dark
    ? "bg-[#242424] border-gray-800"
    : "bg-white border-gray-200";

  return (
    <motion.aside
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 240, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      className={twMerge(
        "hidden md:flex flex-col border-r flex-shrink-0 overflow-hidden",
        cardBg,
      )}
    >
      <div
        className={twMerge(
          "px-3 py-2.5 border-b flex items-center justify-between text-sm",
          dark ? "border-gray-800" : "border-gray-200",
        )}
      >
        <span className="font-semibold flex items-center gap-1.5">
          <History size={14} className="text-blue-500" />
          最近记录
        </span>
        <button
          onClick={onClearHistory}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {history.length === 0 ? (
          <p className={twMerge("text-center py-10 text-xs italic", sub)}>
            暂无记录
          </p>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onRestoreItem(item.fullContent)}
              className={twMerge(
                "w-full text-left p-2 rounded-lg text-xs transition-all group",
                dark
                  ? "hover:bg-gray-800 text-gray-300"
                  : "hover:bg-gray-50 text-gray-600",
              )}
            >
              <div className="flex justify-between mb-0.5">
                <span className="font-mono truncate flex-1 pr-1">
                  {item.content}
                </span>
                <span className="text-[10px] text-gray-500 whitespace-nowrap">
                  {item.time}
                </span>
              </div>
              <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500">
                <RefreshCw size={9} />
                还原
              </span>
            </button>
          ))
        )}
      </div>
      {/* 常用网站 */}
      <div
        className={twMerge(
          "border-t p-3",
          dark ? "border-gray-800" : "border-gray-200",
        )}
      >
        <div className="text-xs font-semibold mb-2 flex items-center gap-1.5">
          <ExternalLink size={12} className="text-blue-500" />
          常用网站
        </div>
        <div className="space-y-0.5">
          {DEV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={twMerge(
                "flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors group",
                dark
                  ? "hover:bg-gray-800 text-gray-400"
                  : "hover:bg-gray-100 text-gray-600",
              )}
            >
              <link.icon size={12} className="text-gray-400" />
              <span className="flex-1">{link.name}</span>
              <ExternalLink
                size={10}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}
