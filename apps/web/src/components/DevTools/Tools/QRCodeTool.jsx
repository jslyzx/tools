import React, { useState, useCallback } from "react";
import { twMerge } from "tailwind-merge";
import { Download, QrCode, RefreshCw } from "lucide-react";

const SIZES = ["150", "200", "300", "400", "500"];
const ERROR_LEVELS = [
  { val: "L", label: "L - 低（7%）" },
  { val: "M", label: "M - 中（15%）" },
  { val: "Q", label: "Q - 较高（25%）" },
  { val: "H", label: "H - 高（30%）" },
];

export function QRCodeTool({ dark }) {
  const [text, setText] = useState("");
  const [size, setSize] = useState("300");
  const [ecc, setEcc] = useState("M");
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const selectCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200"
    : "bg-white border-gray-300 text-gray-800";

  const generate = useCallback(() => {
    if (!text.trim()) {
      setError("请输入要生成二维码的内容");
      return;
    }
    setError(null);
    setLoading(true);
    const encoded = encodeURIComponent(text.trim());
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&ecc=${ecc}&data=${encoded}`;
    setQrUrl(url);
  }, [text, size, ecc]);

  function handleDownload() {
    if (!qrUrl) return;
    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = "qrcode.png";
    a.target = "_blank";
    a.click();
  }

  const EXAMPLES = [
    { label: "网址", val: "https://github.com" },
    { label: "文本", val: "Hello, 开发者工具箱！" },
    { label: "邮箱", val: "mailto:hello@example.com" },
    { label: "电话", val: "tel:+8613800138000" },
    { label: "WiFi", val: "WIFI:T:WPA;S:MyNetwork;P:password123;;" },
  ];

  return (
    <div className="space-y-4 max-w-2xl">
      {/* Input */}
      <div>
        <label className={twMerge("block text-sm font-medium mb-2", sub)}>
          输入内容
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入文本、URL、联系方式等..."
          spellCheck={false}
          rows={3}
          className={twMerge(
            "w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500",
            inputCls,
          )}
        />
        {/* Quick examples */}
        <div className="flex flex-wrap gap-2 mt-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setText(ex.val)}
              className={twMerge(
                "px-2.5 py-1 rounded-lg text-xs border transition-colors",
                dark
                  ? "border-gray-700 hover:bg-gray-700 text-gray-400"
                  : "border-gray-200 hover:bg-gray-50 text-gray-500",
              )}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label className={twMerge("block text-xs font-semibold mb-1.5", sub)}>
            尺寸（px）
          </label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className={twMerge(
              "px-3 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
              selectCls,
            )}
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s} × {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={twMerge("block text-xs font-semibold mb-1.5", sub)}>
            容错级别
          </label>
          <select
            value={ecc}
            onChange={(e) => setEcc(e.target.value)}
            className={twMerge(
              "px-3 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
              selectCls,
            )}
          >
            {ERROR_LEVELS.map((l) => (
              <option key={l.val} value={l.val}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={generate}
          className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <QrCode size={16} />
          生成二维码
        </button>
      </div>

      {error && (
        <div className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-2.5 rounded-xl">
          {error}
        </div>
      )}

      {/* QR Code result */}
      {qrUrl && (
        <div
          className={twMerge(
            "rounded-2xl border p-6 flex flex-col items-center gap-4",
            cardBg,
          )}
        >
          <img
            src={qrUrl}
            alt="QR Code"
            onLoad={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              setError("二维码生成失败，请检查网络后重试");
              setQrUrl("");
            }}
            className="rounded-xl shadow-lg"
            style={{
              maxWidth: "100%",
              width: `${Math.min(parseInt(size), 320)}px`,
            }}
          />
          <div
            className={twMerge("text-xs text-center max-w-xs break-all", sub)}
          >
            {text.length > 80 ? text.slice(0, 80) + "…" : text}
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Download size={15} />
              下载 PNG
            </button>
            <button
              onClick={generate}
              className={twMerge(
                "px-4 py-2 text-sm font-medium rounded-xl transition-colors flex items-center gap-2 border",
                dark
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50",
              )}
            >
              <RefreshCw size={15} />
              重新生成
            </button>
          </div>
        </div>
      )}

      {!qrUrl && !error && (
        <div
          className={twMerge(
            "rounded-xl border p-12 text-center",
            dark
              ? "bg-[#2d2d2d] border-gray-700"
              : "bg-gray-50 border-gray-200",
          )}
        >
          <QrCode size={48} className={twMerge("mx-auto mb-3", sub)} />
          <p className={twMerge("text-sm italic", sub)}>
            输入内容并点击「生成二维码」
          </p>
          <p className={twMerge("text-xs mt-1", sub)}>
            支持文本、URL、邮件、电话、WiFi 等格式
          </p>
        </div>
      )}
    </div>
  );
}
