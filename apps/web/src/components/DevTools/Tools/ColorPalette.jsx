import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Copy, Check, Plus, Trash2, Shuffle } from "lucide-react";

const PRESET_COLORS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#f43f5e",
  "#64748b",
  "#000000",
  "#ffffff",
];

const GRADIENTS = [
  { name: "晨曦", colors: ["#f6d365", "#fda085"] },
  { name: "薄暮", colors: ["#a18cd1", "#fbc2eb"] },
  { name: "海洋", colors: ["#4facfe", "#00f2fe"] },
  { name: "森林", colors: ["#43e97b", "#38f9d7"] },
  { name: "火焰", colors: ["#f83600", "#f9d423"] },
  { name: "星空", colors: ["#0f0c29", "#302b63", "#24243e"] },
  { name: "玫瑰", colors: ["#ff9a9e", "#fecfef"] },
  { name: "极光", colors: ["#a1c4fd", "#c2e9fb"] },
  { name: "熔岩", colors: ["#f857a6", "#ff5858"] },
  { name: "翡翠", colors: ["#11998e", "#38ef7d"] },
  { name: "蓝调", colors: ["#2193b0", "#6dd5ed"] },
  { name: "紫韵", colors: ["#cc2b5e", "#753a88"] },
];

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(full, 16);
  if (isNaN(n)) return null;
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function ColorPalette({ onCopy, copied, dark }) {
  const [pickerColor, setPickerColor] = useState("#3b82f6");
  const [savedColors, setSavedColors] = useState([
    "#ef4444",
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#8b5cf6",
  ]);
  const [tab, setTab] = useState("picker"); // picker | gradient | preset

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200"
    : "bg-white border-gray-300 text-gray-800";

  function addColor(c) {
    if (!savedColors.includes(c))
      setSavedColors([c, ...savedColors.slice(0, 19)]);
  }

  function removeColor(c) {
    setSavedColors(savedColors.filter((x) => x !== c));
  }

  function randomColor() {
    const c =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
    setPickerColor(c);
  }

  const rgb = hexToRgb(pickerColor);
  const brightness = rgb
    ? (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000
    : 128;
  const textColor = brightness > 128 ? "#000000" : "#ffffff";

  const tabs = [
    { id: "picker", label: "取色器" },
    { id: "gradient", label: "渐变色" },
    { id: "preset", label: "预设色板" },
  ];

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Tab nav */}
      <div
        className={twMerge(
          "flex gap-1 p-1 rounded-xl",
          dark ? "bg-gray-800" : "bg-gray-100",
        )}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={twMerge(
              "flex-1 py-1.5 text-sm font-medium rounded-lg transition-all",
              tab === t.id
                ? dark
                  ? "bg-[#2d2d2d] text-white shadow"
                  : "bg-white text-gray-900 shadow"
                : sub,
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* === 取色器 === */}
      {tab === "picker" && (
        <div className="space-y-4">
          {/* Preview */}
          <div
            className="h-32 rounded-2xl flex items-center justify-center transition-all shadow-lg relative overflow-hidden"
            style={{ backgroundColor: pickerColor }}
          >
            <span
              className="text-2xl font-mono font-bold"
              style={{ color: textColor }}
            >
              {pickerColor.toUpperCase()}
            </span>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="color"
              value={pickerColor}
              onChange={(e) => setPickerColor(e.target.value)}
              className="w-12 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
            />
            <input
              type="text"
              value={pickerColor}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) setPickerColor(v);
              }}
              maxLength={7}
              className={twMerge(
                "px-3 py-2 rounded-xl border font-mono text-sm w-32 focus:outline-none focus:ring-2 focus:ring-blue-500",
                inputCls,
              )}
            />
            {rgb && (
              <span className={twMerge("text-sm font-mono", sub)}>
                rgb({rgb.r}, {rgb.g}, {rgb.b})
              </span>
            )}
            <button
              onClick={randomColor}
              className={twMerge(
                "p-2 rounded-xl transition-colors",
                dark
                  ? "hover:bg-gray-700 text-gray-400"
                  : "hover:bg-gray-100 text-gray-500",
              )}
            >
              <Shuffle size={16} />
            </button>
            <button
              onClick={() => onCopy(pickerColor, "picker-hex")}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center gap-1.5 hover:bg-blue-700 transition-colors"
            >
              {copied === "picker-hex" ? (
                <>
                  <Check size={14} />
                  已复制
                </>
              ) : (
                <>
                  <Copy size={14} />
                  复制 HEX
                </>
              )}
            </button>
            <button
              onClick={() => addColor(pickerColor)}
              className={twMerge(
                "p-2 rounded-xl transition-colors",
                dark
                  ? "hover:bg-gray-700 text-gray-400"
                  : "hover:bg-gray-100 text-gray-500",
              )}
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Saved palette */}
          {savedColors.length > 0 && (
            <div className={twMerge("p-4 rounded-2xl border", cardBg)}>
              <div className={twMerge("text-xs font-semibold mb-3", sub)}>
                已保存的颜色
              </div>
              <div className="flex flex-wrap gap-2">
                {savedColors.map((c, i) => (
                  <div key={i} className="relative group">
                    <button
                      onClick={() => {
                        setPickerColor(c);
                        onCopy(c, `saved-${i}`);
                      }}
                      className="w-10 h-10 rounded-xl border-2 border-white shadow-md transition-transform hover:scale-110"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                    <button
                      onClick={() => removeColor(c)}
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-white hidden group-hover:flex items-center justify-center"
                    >
                      <Trash2 size={9} />
                    </button>
                    {copied === `saved-${i}` && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/30">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* === 渐变色 === */}
      {tab === "gradient" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GRADIENTS.map((g, i) => {
            const gradStyle = `linear-gradient(135deg, ${g.colors.join(", ")})`;
            const key = `grad-${i}`;
            return (
              <div
                key={i}
                className={twMerge(
                  "rounded-2xl border overflow-hidden group",
                  cardBg,
                )}
              >
                <div
                  className="h-20 cursor-pointer relative"
                  style={{ background: gradStyle }}
                  onClick={() => onCopy(gradStyle, key)}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-t-2xl">
                    {copied === key ? (
                      <Check size={20} className="text-white" />
                    ) : (
                      <Copy size={18} className="text-white" />
                    )}
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm">{g.name}</div>
                    <div className={twMerge("text-xs font-mono mt-0.5", sub)}>
                      {g.colors.join(" → ")}
                    </div>
                  </div>
                  <button
                    onClick={() => onCopy(gradStyle, key)}
                    className={twMerge(
                      "p-1.5 rounded-lg transition-colors",
                      dark ? "hover:bg-gray-700" : "hover:bg-gray-100",
                    )}
                  >
                    {copied === key ? (
                      <Check size={14} className="text-green-500" />
                    ) : (
                      <Copy size={14} className={sub} />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* === 预设色板 === */}
      {tab === "preset" && (
        <div className="space-y-4">
          <p className={twMerge("text-sm", sub)}>
            点击颜色块复制 HEX 值，也可双击添加到调色板
          </p>
          <div className="flex flex-wrap gap-3">
            {PRESET_COLORS.map((c, i) => (
              <div
                key={i}
                className="relative group flex flex-col items-center gap-1"
              >
                <button
                  onClick={() => onCopy(c, `preset-${i}`)}
                  onDoubleClick={() => addColor(c)}
                  className="w-12 h-12 rounded-xl border-2 border-white shadow-md transition-transform hover:scale-110 relative"
                  style={{ backgroundColor: c }}
                  title={c}
                >
                  {copied === `preset-${i}` && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/30">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                </button>
                <span className={twMerge("text-[10px] font-mono", sub)}>
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
