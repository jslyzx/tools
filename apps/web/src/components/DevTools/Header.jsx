import { twMerge } from "tailwind-merge";
import { FileCode, Moon, Sun, ChevronRight } from "lucide-react";
import { IconBtn } from "./Buttons";

export function Header({
  dark,
  onToggleDark,
  currentTool,
  onOpenToolPicker,
  showToolPicker,
}) {
  const cardBg = dark
    ? "bg-[#242424] border-gray-800"
    : "bg-white border-gray-200";

  return (
    <header
      className={twMerge(
        "h-14 flex items-center justify-between px-4 border-b sticky top-0 z-50 shadow-sm",
        cardBg,
      )}
    >
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <FileCode className="text-white" size={20} />
        </div>
        <span className="text-lg font-bold hidden sm:block">开发者工具箱</span>
      </div>

      {/* Tool picker trigger */}
      <button
        onClick={onOpenToolPicker}
        className={twMerge(
          "px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 border",
          showToolPicker
            ? dark
              ? "bg-blue-900/30 border-blue-700 text-blue-300"
              : "bg-blue-50 border-blue-200 text-blue-600"
            : dark
              ? "bg-gray-800 border-gray-700 hover:bg-gray-700"
              : "bg-gray-100 border-gray-200 hover:bg-gray-200",
        )}
      >
        {currentTool && (
          <currentTool.icon size={15} className={currentTool.color} />
        )}
        <span>{currentTool?.name || "选择工具"}</span>
        <ChevronRight
          size={14}
          className={twMerge(
            "transition-transform",
            showToolPicker && "rotate-90",
          )}
        />
      </button>

      <div className="flex items-center gap-2">
        <IconBtn
          icon={dark ? Sun : Moon}
          onClick={onToggleDark}
          title={dark ? "浅色模式" : "深色模式"}
          dark={dark}
        />
      </div>
    </header>
  );
}
