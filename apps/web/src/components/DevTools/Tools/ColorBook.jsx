import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Copy, Check, Search } from "lucide-react";
import { COLOR_SCHEMES } from "@/data/colorBookData";

export function ColorBook({ onCopy, copied, dark }) {
  const [search, setSearch] = useState("");
  const [hoveredColor, setHoveredColor] = useState(null);

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";

  const filtered = COLOR_SCHEMES.filter((s) =>
    s.colors.some((c) =>
      c.toLowerCase().includes(search.toLowerCase().replace("#", "")),
    ),
  );

  function copyScheme(scheme) {
    onCopy(scheme.colors.join(", "), `scheme-${scheme.id}`);
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search
            size={14}
            className={twMerge("absolute left-3 top-1/2 -translate-y-1/2", sub)}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索颜色值，如 #ff2e63"
            className={twMerge(
              "w-full pl-9 pr-4 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
              inputCls,
            )}
          />
        </div>
        <span className={twMerge("text-sm", sub)}>
          共 {filtered.length} 套配色
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((scheme) => {
          const key = `scheme-${scheme.id}`;
          const isCopied = copied === key;
          return (
            <div
              key={scheme.id}
              className={twMerge(
                "rounded-2xl border overflow-hidden group transition-all hover:shadow-lg hover:-translate-y-0.5",
                cardBg,
              )}
            >
              {/* Color strips */}
              <div className="flex h-20">
                {scheme.colors.map((color, ci) => (
                  <div
                    key={ci}
                    className="flex-1 relative cursor-pointer transition-all"
                    style={{ backgroundColor: color }}
                    onMouseEnter={() => setHoveredColor(`${scheme.id}-${ci}`)}
                    onMouseLeave={() => setHoveredColor(null)}
                    onClick={() => onCopy(color, `${scheme.id}-${ci}`)}
                  >
                    {hoveredColor === `${scheme.id}-${ci}` && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        {copied === `${scheme.id}-${ci}` ? (
                          <Check size={16} className="text-white drop-shadow" />
                        ) : (
                          <Copy size={14} className="text-white drop-shadow" />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Color codes */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className={twMerge("text-xs font-bold", sub)}>
                    No.{scheme.id}
                  </span>
                  <button
                    onClick={() => copyScheme(scheme)}
                    className={twMerge(
                      "opacity-0 group-hover:opacity-100 transition-all px-2 py-0.5 rounded-lg text-xs flex items-center gap-1",
                      isCopied
                        ? "bg-green-100 text-green-600"
                        : dark
                          ? "bg-gray-700 text-gray-300"
                          : "bg-gray-100 text-gray-600",
                    )}
                  >
                    {isCopied ? (
                      <>
                        <Check size={10} />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        复制全部
                      </>
                    )}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  {scheme.colors.map((color, ci) => (
                    <button
                      key={ci}
                      onClick={() => onCopy(color, `${scheme.id}-${ci}`)}
                      className={twMerge(
                        "flex items-center gap-1.5 text-xs font-mono rounded-lg px-1.5 py-1 transition-colors text-left",
                        dark ? "hover:bg-gray-700" : "hover:bg-gray-50",
                      )}
                    >
                      <span
                        className="w-3 h-3 rounded-sm flex-shrink-0 border border-black/10"
                        style={{ backgroundColor: color }}
                      />
                      <span
                        className={twMerge(
                          "truncate",
                          copied === `${scheme.id}-${ci}`
                            ? "text-green-500"
                            : sub,
                        )}
                      >
                        {color}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
