import { twMerge } from "tailwind-merge";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { TOOL_CATEGORIES } from "@/data/toolCategories";

export function ToolPickerModal({
  show,
  onClose,
  currentTool,
  onSelectTool,
  dark,
}) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className={twMerge(
          "w-full max-w-3xl max-h-[85vh] overflow-auto rounded-2xl shadow-2xl p-6 border",
          dark ? "bg-[#242424] border-gray-800" : "bg-white border-gray-200",
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">选择工具</h2>
          <span
            className={twMerge(
              "text-xs",
              dark ? "text-gray-400" : "text-gray-500",
            )}
          >
            共 {TOOL_CATEGORIES.reduce((a, c) => a + c.tools.length, 0)} 个工具
          </span>
        </div>
        <div className="space-y-6">
          {TOOL_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-2 mb-3">
                <cat.icon size={16} className={cat.color} />
                <h3 className="font-semibold text-sm uppercase tracking-wide">
                  {cat.name}
                </h3>
                <div
                  className={twMerge(
                    "flex-1 h-px",
                    dark ? "bg-gray-800" : "bg-gray-200",
                  )}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.tools.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onSelectTool(t.id)}
                    className={twMerge(
                      "p-4 rounded-xl border-2 transition-all text-left group hover:shadow-md",
                      currentTool === t.id
                        ? dark
                          ? "border-blue-500 bg-blue-900/20"
                          : "border-blue-500 bg-blue-50"
                        : dark
                          ? "border-gray-700 hover:border-gray-500"
                          : "border-gray-100 hover:border-gray-300 bg-white",
                    )}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <div
                        className={twMerge(
                          "p-2 rounded-lg",
                          dark ? "bg-gray-800" : "bg-gray-50",
                        )}
                      >
                        <t.icon size={18} className={t.color} />
                      </div>
                      <span className="font-semibold text-sm">{t.name}</span>
                      {currentTool === t.id && (
                        <span className="ml-auto text-blue-500 text-[10px] font-bold">
                          当前
                        </span>
                      )}
                    </div>
                    <p
                      className={twMerge(
                        "text-xs pl-1",
                        dark ? "text-gray-400" : "text-gray-500",
                      )}
                    >
                      {t.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
