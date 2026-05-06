import { twMerge } from "tailwind-merge";
import { Copy, Check } from "lucide-react";
import {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
} from "@/utils/color/colorUtils";

export function ColorTool({
  colorHex,
  colorRgb,
  colorHsl,
  colorInput,
  onColorInputChange,
  onColorHexChange,
  onColorRgbChange,
  onColorHslChange,
  onCopy,
  copied,
  dark,
}) {
  const sub = dark ? "text-gray-400" : "text-gray-500";

  function applyColorHex(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    onColorHexChange(hex);
    onColorRgbChange(rgb);
    onColorHslChange(hsl);
    onColorInputChange(hex);
  }

  function applyColorRgb(r, g, b) {
    const hex = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    onColorRgbChange({ r, g, b });
    onColorHexChange(hex);
    onColorHslChange(hsl);
    onColorInputChange(hex);
  }

  function applyColorHsl(h, s, l) {
    const rgb = hslToRgb(h, s, l);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    onColorHslChange({ h, s, l });
    onColorRgbChange(rgb);
    onColorHexChange(hex);
    onColorInputChange(hex);
  }

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Preview + picker */}
      <div className="flex gap-4 items-stretch">
        <div
          className="w-28 h-28 rounded-2xl shadow-lg border-4 border-white flex-shrink-0"
          style={{ backgroundColor: colorHex }}
        />
        <div className="flex flex-col gap-2 justify-center">
          <label className={twMerge("text-xs font-semibold", sub)}>
            颜色拾取器
          </label>
          <input
            type="color"
            value={colorHex}
            onChange={(e) => applyColorHex(e.target.value)}
            className="w-14 h-10 rounded-lg cursor-pointer border-0 bg-transparent"
          />
          <span className={twMerge("text-xs", sub)}>点击色块选色</span>
        </div>
      </div>

      {/* HEX */}
      <div
        className={twMerge(
          "p-4 rounded-xl border",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-white border-gray-200",
        )}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-400 uppercase">HEX</span>
          <button
            onClick={() => onCopy(colorHex, "hex")}
            className="p-1 rounded text-gray-400 hover:text-blue-500"
          >
            {copied === "hex" ? (
              <Check size={13} className="text-green-500" />
            ) : (
              <Copy size={13} />
            )}
          </button>
        </div>
        <input
          value={colorInput}
          onChange={(e) => {
            onColorInputChange(e.target.value);
            if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value))
              applyColorHex(e.target.value);
          }}
          className={twMerge(
            "w-full font-mono text-xl font-bold bg-transparent focus:outline-none",
            dark ? "text-gray-200" : "text-gray-800",
          )}
        />
      </div>

      {/* RGB */}
      <div
        className={twMerge(
          "p-4 rounded-xl border",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-white border-gray-200",
        )}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-gray-400 uppercase">RGB</span>
          <button
            onClick={() =>
              onCopy(`rgb(${colorRgb.r}, ${colorRgb.g}, ${colorRgb.b})`, "rgb")
            }
            className="p-1 rounded text-gray-400 hover:text-blue-500"
          >
            {copied === "rgb" ? (
              <Check size={13} className="text-green-500" />
            ) : (
              <Copy size={13} />
            )}
          </button>
        </div>
        <div className="font-mono text-sm mb-3" style={{ color: colorHex }}>
          rgb({colorRgb.r}, {colorRgb.g}, {colorRgb.b})
        </div>
        <div className="space-y-2">
          {[
            ["R", "r", "#ef4444"],
            ["G", "g", "#22c55e"],
            ["B", "b", "#3b82f6"],
          ].map(([label, key, clr]) => (
            <div key={key} className="flex items-center gap-3">
              <span className="text-xs font-bold w-4" style={{ color: clr }}>
                {label}
              </span>
              <input
                type="range"
                min="0"
                max="255"
                value={colorRgb[key]}
                onChange={(e) =>
                  applyColorRgb(
                    key === "r" ? Number(e.target.value) : colorRgb.r,
                    key === "g" ? Number(e.target.value) : colorRgb.g,
                    key === "b" ? Number(e.target.value) : colorRgb.b,
                  )
                }
                className="flex-1 h-2 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: clr }}
              />
              <span
                className={twMerge("text-xs font-mono w-8 text-right", sub)}
              >
                {colorRgb[key]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* HSL */}
      <div
        className={twMerge(
          "p-4 rounded-xl border",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-white border-gray-200",
        )}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-gray-400 uppercase">HSL</span>
          <button
            onClick={() =>
              onCopy(
                `hsl(${colorHsl.h}, ${colorHsl.s}%, ${colorHsl.l}%)`,
                "hsl",
              )
            }
            className="p-1 rounded text-gray-400 hover:text-blue-500"
          >
            {copied === "hsl" ? (
              <Check size={13} className="text-green-500" />
            ) : (
              <Copy size={13} />
            )}
          </button>
        </div>
        <div className="font-mono text-sm mb-3" style={{ color: colorHex }}>
          hsl({colorHsl.h}, {colorHsl.s}%, {colorHsl.l}%)
        </div>
        <div className="space-y-2">
          {[
            ["H", "h", "色相", 360, "#a855f7"],
            ["S", "s", "饱和度", 100, "#06b6d4"],
            ["L", "l", "亮度", 100, "#f59e0b"],
          ].map(([label, key, name, max, clr]) => (
            <div key={key} className="flex items-center gap-3">
              <span className="text-xs font-bold w-4" style={{ color: clr }}>
                {label}
              </span>
              <input
                type="range"
                min="0"
                max={max}
                value={colorHsl[key]}
                onChange={(e) =>
                  applyColorHsl(
                    key === "h" ? Number(e.target.value) : colorHsl.h,
                    key === "s" ? Number(e.target.value) : colorHsl.s,
                    key === "l" ? Number(e.target.value) : colorHsl.l,
                  )
                }
                className="flex-1 h-2 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: clr }}
              />
              <span
                className={twMerge("text-xs font-mono w-8 text-right", sub)}
              >
                {colorHsl[key]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
