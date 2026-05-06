import React, { useState, useEffect } from "react";
import { twMerge } from "tailwind-merge";
import { Copy, Check, ShieldCheck, ShieldOff, AlertCircle } from "lucide-react";

function b64UrlDecode(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = s.length % 4;
  const padded = pad ? s + "=".repeat(4 - pad) : s;
  try {
    return JSON.parse(decodeURIComponent(escape(atob(padded))));
  } catch {
    return null;
  }
}

function parseJWT(token) {
  const parts = token.trim().split(".");
  if (parts.length !== 3)
    return { error: "无效的 JWT：应由三段 Base64 字符串以 . 分隔组成" };
  const header = b64UrlDecode(parts[0]);
  const payload = b64UrlDecode(parts[1]);
  if (!header) return { error: "Header 解析失败，请检查格式" };
  if (!payload) return { error: "Payload 解析失败，请检查格式" };
  const signature = parts[2];
  return { header, payload, signature, raw: parts };
}

function formatTime(unix) {
  if (!unix) return null;
  const d = new Date(unix * 1000);
  return d.toLocaleString("zh-CN");
}

function JsonView({ data, dark }) {
  const sub = dark ? "text-gray-400" : "text-gray-500";
  if (data === null) return <span className={sub}>null</span>;
  if (typeof data === "boolean")
    return <span className="text-purple-500">{data.toString()}</span>;
  if (typeof data === "number")
    return <span className="text-blue-500">{data}</span>;
  if (typeof data === "string")
    return (
      <span className={dark ? "text-green-400" : "text-green-600"}>
        "{data}"
      </span>
    );
  if (Array.isArray(data))
    return (
      <span>
        [
        {data.map((v, i) => (
          <span key={i}>
            <JsonView data={v} dark={dark} />
            {i < data.length - 1 ? ", " : ""}
          </span>
        ))}
        ]
      </span>
    );
  return (
    <div>
      {"{"}
      <div className="pl-4">
        {Object.entries(data).map(([k, v], i, arr) => (
          <div key={k}>
            <span className={dark ? "text-yellow-400" : "text-yellow-700"}>
              "{k}"
            </span>
            <span className={sub}>: </span>
            <JsonView data={v} dark={dark} />
            {i < arr.length - 1 ? "," : ""}
          </div>
        ))}
      </div>
      {"}"}
    </div>
  );
}

export function JWTTool({ onCopy, copied, dark }) {
  const [token, setToken] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!token.trim()) {
      setResult(null);
      return;
    }
    const r = parseJWT(token);
    setResult(r);
  }, [token]);

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";

  const now = Math.floor(Date.now() / 1000);
  const isExpired = result?.payload?.exp && result.payload.exp < now;
  const isNotYet = result?.payload?.nbf && result.payload.nbf > now;

  const DEMO =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlpoYW5nIFNhbiIsImlhdCI6MTUxNjIzOTAyMiwiZXhwIjo5OTk5OTk5OTk5fQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

  return (
    <div className="space-y-4">
      {/* Input */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className={twMerge("text-sm font-medium", sub)}>
            粘贴 JWT Token
          </label>
          <button
            onClick={() => setToken(DEMO)}
            className={twMerge(
              "text-xs px-2 py-1 rounded-lg transition-colors",
              dark
                ? "hover:bg-gray-700 text-gray-400"
                : "hover:bg-gray-100 text-gray-500",
            )}
          >
            使用示例
          </button>
        </div>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature"
          spellCheck={false}
          rows={3}
          className={twMerge(
            "w-full px-4 py-3 rounded-xl border text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 break-all",
            inputCls,
          )}
        />
      </div>

      {result?.error && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          <AlertCircle size={16} />
          {result.error}
        </div>
      )}

      {result && !result.error && (
        <>
          {/* Status bar */}
          <div
            className={twMerge(
              "flex flex-wrap gap-3 px-4 py-3 rounded-xl border",
              cardBg,
            )}
          >
            <div className="flex items-center gap-2 text-sm">
              {isExpired ? (
                <>
                  <ShieldOff size={16} className="text-red-500" />
                  <span className="text-red-500 font-medium">已过期</span>
                </>
              ) : isNotYet ? (
                <>
                  <AlertCircle size={16} className="text-orange-500" />
                  <span className="text-orange-500 font-medium">未生效</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={16} className="text-green-500" />
                  <span className="text-green-500 font-medium">时间有效</span>
                </>
              )}
            </div>
            <div className={twMerge("text-sm flex items-center gap-1", sub)}>
              <span>算法：</span>
              <span className="font-mono font-semibold">
                {result.header.alg || "N/A"}
              </span>
            </div>
            {result.payload.exp && (
              <div className={twMerge("text-sm flex items-center gap-1", sub)}>
                <span>过期时间：</span>
                <span className={isExpired ? "text-red-500" : ""}>
                  {formatTime(result.payload.exp)}
                </span>
              </div>
            )}
          </div>

          {/* Three columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Header */}
            <div className={twMerge("rounded-2xl border p-4", cardBg)}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase text-red-500">
                  Header
                </span>
                <button
                  onClick={() =>
                    onCopy(JSON.stringify(result.header, null, 2), "jwt-header")
                  }
                  className={twMerge(
                    "p-1 rounded transition-colors",
                    dark ? "hover:bg-gray-700" : "hover:bg-gray-100",
                  )}
                >
                  {copied === "jwt-header" ? (
                    <Check size={13} className="text-green-500" />
                  ) : (
                    <Copy size={13} className={sub} />
                  )}
                </button>
              </div>
              <pre
                className={twMerge(
                  "text-xs font-mono whitespace-pre-wrap break-all leading-relaxed",
                  dark ? "text-gray-300" : "text-gray-700",
                )}
              >
                <JsonView data={result.header} dark={dark} />
              </pre>
            </div>

            {/* Payload */}
            <div className={twMerge("rounded-2xl border p-4", cardBg)}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase text-blue-500">
                  Payload
                </span>
                <button
                  onClick={() =>
                    onCopy(
                      JSON.stringify(result.payload, null, 2),
                      "jwt-payload",
                    )
                  }
                  className={twMerge(
                    "p-1 rounded transition-colors",
                    dark ? "hover:bg-gray-700" : "hover:bg-gray-100",
                  )}
                >
                  {copied === "jwt-payload" ? (
                    <Check size={13} className="text-green-500" />
                  ) : (
                    <Copy size={13} className={sub} />
                  )}
                </button>
              </div>
              <div
                className={twMerge(
                  "text-xs font-mono leading-relaxed",
                  dark ? "text-gray-300" : "text-gray-700",
                )}
              >
                <JsonView data={result.payload} dark={dark} />
              </div>
              {/* Time hints */}
              <div className="mt-3 space-y-1">
                {result.payload.iat && (
                  <div className={twMerge("text-[10px]", sub)}>
                    iat → 签发于：{formatTime(result.payload.iat)}
                  </div>
                )}
                {result.payload.exp && (
                  <div
                    className={twMerge(
                      "text-[10px]",
                      isExpired ? "text-red-400" : sub,
                    )}
                  >
                    exp → 过期于：{formatTime(result.payload.exp)}
                  </div>
                )}
                {result.payload.nbf && (
                  <div className={twMerge("text-[10px]", sub)}>
                    nbf → 生效于：{formatTime(result.payload.nbf)}
                  </div>
                )}
              </div>
            </div>

            {/* Signature */}
            <div className={twMerge("rounded-2xl border p-4", cardBg)}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase text-purple-500">
                  Signature
                </span>
                <button
                  onClick={() => onCopy(result.signature, "jwt-sig")}
                  className={twMerge(
                    "p-1 rounded transition-colors",
                    dark ? "hover:bg-gray-700" : "hover:bg-gray-100",
                  )}
                >
                  {copied === "jwt-sig" ? (
                    <Check size={13} className="text-green-500" />
                  ) : (
                    <Copy size={13} className={sub} />
                  )}
                </button>
              </div>
              <p
                className={twMerge(
                  "text-xs font-mono break-all leading-relaxed",
                  dark ? "text-purple-400" : "text-purple-600",
                )}
              >
                {result.signature}
              </p>
              <div
                className={twMerge(
                  "mt-3 text-xs p-2 rounded-lg",
                  dark ? "bg-gray-800" : "bg-gray-50",
                )}
              >
                <p className={sub}>
                  ⚠️ 签名验证需要密钥，此工具仅做解析，不验证签名有效性。
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {!token && (
        <div
          className={twMerge(
            "rounded-xl border p-12 text-center text-sm italic",
            dark
              ? "bg-[#2d2d2d] border-gray-700"
              : "bg-gray-50 border-gray-200",
            sub,
          )}
        >
          粘贴 JWT Token 后自动解析，无需点击按钮
        </div>
      )}
    </div>
  );
}
