import React, { useState, useEffect } from "react";
import { twMerge } from "tailwind-merge";
import { Copy, Check, Clock } from "lucide-react";

const PRESETS = [
  { label: "每分钟", cron: "* * * * *" },
  { label: "每5分钟", cron: "*/5 * * * *" },
  { label: "每15分钟", cron: "*/15 * * * *" },
  { label: "每30分钟", cron: "*/30 * * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每天0点", cron: "0 0 * * *" },
  { label: "每天8点", cron: "0 8 * * *" },
  { label: "每周一0点", cron: "0 0 * * 1" },
  { label: "每月1号0点", cron: "0 0 1 * *" },
  { label: "每年1月1号", cron: "0 0 1 1 *" },
  { label: "工作日9点", cron: "0 9 * * 1-5" },
  { label: "周末0点", cron: "0 0 * * 0,6" },
];

const MONTHS = [
  "一月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月",
];
const DAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function describePart(val, type) {
  if (val === "*")
    return type === "minute"
      ? "每分钟"
      : type === "hour"
        ? "每小时"
        : type === "dom"
          ? "每天"
          : type === "month"
            ? "每月"
            : "每天（每周）";

  if (val.startsWith("*/")) {
    const n = val.slice(2);
    const unit = { minute: "分钟", hour: "小时", dom: "天", month: "月" }[type];
    return `每 ${n} ${unit}`;
  }

  if (val.includes("-")) {
    const [a, b] = val.split("-");
    if (type === "month")
      return `${MONTHS[parseInt(a) - 1]} 到 ${MONTHS[parseInt(b) - 1]}`;
    if (type === "dow") return `${DAYS[parseInt(a)]} 到 ${DAYS[parseInt(b)]}`;
    const unit = { minute: "分", hour: "时", dom: "日" }[type];
    return `${a} 到 ${b} ${unit}`;
  }

  if (val.includes(",")) {
    const parts = val.split(",");
    if (type === "month")
      return parts.map((p) => MONTHS[parseInt(p) - 1]).join("、");
    if (type === "dow") return parts.map((p) => DAYS[parseInt(p)]).join("、");
    const unit = { minute: "分", hour: "时", dom: "日" }[type];
    return parts.join("、") + " " + unit;
  }

  if (type === "month") return MONTHS[parseInt(val) - 1] || val;
  if (type === "dow") return DAYS[parseInt(val)] || val;
  const unit = { minute: "分", hour: "时", dom: "日" }[type];
  return `第 ${val} ${unit}`;
}

function parseCron(expr) {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5)
    return { error: "Cron 表达式需要5个字段：分 时 日 月 周" };

  const [minute, hour, dom, month, dow] = parts;
  const errors = [];

  function validate(v, min, max, name) {
    if (v === "*" || v.startsWith("*/") || v.includes("-") || v.includes(","))
      return;
    const n = parseInt(v);
    if (isNaN(n) || n < min || n > max)
      errors.push(`${name} 范围 ${min}-${max}，当前值：${v}`);
  }

  validate(minute, 0, 59, "分钟");
  validate(hour, 0, 23, "小时");
  validate(dom, 1, 31, "日期");
  validate(month, 1, 12, "月份");
  validate(dow, 0, 7, "星期");

  if (errors.length) return { error: errors.join("；") };

  const humanParts = [
    describePart(minute, "minute"),
    describePart(hour, "hour"),
    describePart(dom, "dom"),
    describePart(month, "month"),
    describePart(dow, "dow"),
  ];

  const human = `${humanParts[3]}的${humanParts[2]}，${humanParts[1]}的${humanParts[0]}执行`;

  return {
    parts: [
      {
        field: "分钟",
        value: minute,
        range: "0-59",
        desc: describePart(minute, "minute"),
      },
      {
        field: "小时",
        value: hour,
        range: "0-23",
        desc: describePart(hour, "hour"),
      },
      {
        field: "日期",
        value: dom,
        range: "1-31",
        desc: describePart(dom, "dom"),
      },
      {
        field: "月份",
        value: month,
        range: "1-12",
        desc: describePart(month, "month"),
      },
      {
        field: "星期",
        value: dow,
        range: "0-7",
        desc: describePart(dow, "dow"),
      },
    ],
    human,
  };
}

function getNextRuns(expr, count = 8) {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return [];
  const [minute, hour, dom, month, dow] = parts;

  function matches(val, n, min) {
    if (val === "*") return true;
    if (val.startsWith("*/")) return (n - min) % parseInt(val.slice(2)) === 0;
    if (val.includes(",")) return val.split(",").map(Number).includes(n);
    if (val.includes("-")) {
      const [a, b] = val.split("-").map(Number);
      return n >= a && n <= b;
    }
    return parseInt(val) === n;
  }

  const runs = [];
  const now = new Date();
  now.setSeconds(0, 0);
  now.setMinutes(now.getMinutes() + 1);

  for (let i = 0; i < 50000 && runs.length < count; i++) {
    const mo = now.getMonth() + 1;
    const d = now.getDate();
    const h = now.getHours();
    const mi = now.getMinutes();
    const dw = now.getDay();

    if (
      matches(month, mo, 1) &&
      matches(dom, d, 1) &&
      matches(dow, dw, 0) &&
      matches(hour, h, 0) &&
      matches(minute, mi, 0)
    ) {
      runs.push(new Date(now));
    }
    now.setMinutes(now.getMinutes() + 1);
  }
  return runs;
}

export function CronTool({ onCopy, copied, dark }) {
  const [expr, setExpr] = useState("*/5 * * * *");
  const [result, setResult] = useState(null);
  const [nextRuns, setNextRuns] = useState([]);

  useEffect(() => {
    const r = parseCron(expr);
    setResult(r);
    if (!r.error) {
      setNextRuns(getNextRuns(expr));
    } else {
      setNextRuns([]);
    }
  }, [expr]);

  const sub = dark ? "text-gray-400" : "text-gray-500";
  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const fieldColors = [
    "text-blue-500",
    "text-green-500",
    "text-orange-500",
    "text-purple-500",
    "text-pink-500",
  ];

  return (
    <div className="space-y-4 max-w-3xl">
      {/* Input */}
      <div className={twMerge("p-4 rounded-2xl border", cardBg)}>
        <div
          className={twMerge(
            "text-xs font-semibold mb-2 flex items-center gap-1.5",
            sub,
          )}
        >
          <Clock size={12} /> 分 &nbsp; 时 &nbsp; 日 &nbsp; 月 &nbsp; 周
        </div>
        <div className="flex gap-2">
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            spellCheck={false}
            className={twMerge(
              "flex-1 px-4 py-3 rounded-xl border font-mono text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 tracking-widest",
              inputCls,
            )}
          />
          <button
            onClick={() => onCopy(expr, "cron")}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center gap-1.5 hover:bg-blue-700 flex-shrink-0"
          >
            {copied === "cron" ? (
              <>
                <Check size={14} />
                已复制
              </>
            ) : (
              <>
                <Copy size={14} />
                复制
              </>
            )}
          </button>
        </div>

        {/* Field visualization */}
        {result && !result.error && (
          <div className="mt-3 flex gap-2 flex-wrap">
            {expr
              .trim()
              .split(/\s+/)
              .map((part, i) => (
                <div
                  key={i}
                  className={twMerge(
                    "px-3 py-1 rounded-lg text-sm font-mono font-bold",
                    dark ? "bg-gray-800" : "bg-gray-100",
                    fieldColors[i],
                  )}
                >
                  {part}
                </div>
              ))}
          </div>
        )}
      </div>

      {result?.error && (
        <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          ✗ {result.error}
        </div>
      )}

      {result && !result.error && (
        <>
          {/* Human readable */}
          <div
            className={twMerge(
              "px-4 py-3 rounded-xl border flex items-center gap-3",
              dark
                ? "bg-green-900/20 border-green-700"
                : "bg-green-50 border-green-200",
            )}
          >
            <span className="text-lg">🕐</span>
            <span
              className={twMerge(
                "text-sm font-medium",
                dark ? "text-green-300" : "text-green-700",
              )}
            >
              {result.human}
            </span>
          </div>

          {/* Field details */}
          <div
            className={twMerge("rounded-2xl border overflow-hidden", cardBg)}
          >
            <table className="w-full text-sm">
              <thead>
                <tr
                  className={twMerge(
                    "text-xs font-semibold uppercase",
                    dark
                      ? "bg-gray-800 text-gray-400"
                      : "bg-gray-50 text-gray-500",
                  )}
                >
                  <th className="px-4 py-2.5 text-left">字段</th>
                  <th className="px-4 py-2.5 text-left">值</th>
                  <th className="px-4 py-2.5 text-left">范围</th>
                  <th className="px-4 py-2.5 text-left">含义</th>
                </tr>
              </thead>
              <tbody>
                {result.parts.map((p, i) => (
                  <tr
                    key={i}
                    className={twMerge(
                      "border-t",
                      dark ? "border-gray-800" : "border-gray-100",
                    )}
                  >
                    <td
                      className={twMerge(
                        "px-4 py-2.5 font-semibold",
                        fieldColors[i],
                      )}
                    >
                      {p.field}
                    </td>
                    <td className="px-4 py-2.5 font-mono font-bold">
                      {p.value}
                    </td>
                    <td
                      className={twMerge("px-4 py-2.5 font-mono text-xs", sub)}
                    >
                      {p.range}
                    </td>
                    <td className="px-4 py-2.5">{p.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Next runs */}
          {nextRuns.length > 0 && (
            <div className={twMerge("rounded-2xl border p-4", cardBg)}>
              <div className={twMerge("text-xs font-semibold mb-3", sub)}>
                接下来 {nextRuns.length} 次执行时间
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {nextRuns.map((d, i) => (
                  <div
                    key={i}
                    className={twMerge(
                      "flex items-center gap-3 px-3 py-2 rounded-xl text-sm",
                      i === 0
                        ? dark
                          ? "bg-blue-900/30 border border-blue-700"
                          : "bg-blue-50 border border-blue-200"
                        : dark
                          ? "bg-gray-800"
                          : "bg-gray-50",
                    )}
                  >
                    <span
                      className={twMerge(
                        "text-xs font-bold w-5 text-center",
                        i === 0 ? "text-blue-500" : sub,
                      )}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={twMerge(
                        "font-mono",
                        i === 0
                          ? dark
                            ? "text-blue-300"
                            : "text-blue-700"
                          : "",
                      )}
                    >
                      {d.toLocaleString("zh-CN")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Presets */}
      <div className={twMerge("rounded-2xl border p-4", cardBg)}>
        <div className={twMerge("text-xs font-semibold mb-3", sub)}>
          常用预设
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p, i) => (
            <button
              key={i}
              onClick={() => setExpr(p.cron)}
              className={twMerge(
                "px-3 py-1.5 rounded-xl text-sm transition-colors border",
                expr === p.cron
                  ? dark
                    ? "bg-blue-900/30 border-blue-600 text-blue-300"
                    : "bg-blue-50 border-blue-300 text-blue-600"
                  : dark
                    ? "border-gray-700 hover:bg-gray-700 text-gray-300"
                    : "border-gray-200 hover:bg-gray-50 text-gray-600",
              )}
            >
              <span className="font-mono text-xs mr-1.5 opacity-60">
                {p.cron}
              </span>
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
