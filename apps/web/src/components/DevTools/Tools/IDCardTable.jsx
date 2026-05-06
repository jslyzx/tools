import { twMerge } from "tailwind-merge";
import { Copy, Check } from "lucide-react";

export function IDCardTable({ idCards, onCopy, copied, dark }) {
  const sub = dark ? "text-gray-400" : "text-gray-500";

  if (idCards.length === 0) {
    return (
      <div
        className={twMerge(
          "rounded-xl border p-12 text-center text-sm italic",
          dark ? "bg-[#2d2d2d] border-gray-700" : "bg-gray-50 border-gray-200",
          sub,
        )}
      >
        点击「生成」按钮随机生成姓名、身份证号和手机号
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "rounded-xl border overflow-hidden",
        dark ? "border-gray-700" : "border-gray-200",
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr
              className={twMerge(
                "text-xs font-semibold uppercase",
                dark
                  ? "bg-gray-800 text-gray-400"
                  : "bg-gray-100 text-gray-500",
              )}
            >
              <th className="px-4 py-2 text-left">#</th>
              <th className="px-4 py-2 text-left">姓名</th>
              <th className="px-4 py-2 text-left">身份证号</th>
              <th className="px-4 py-2 text-left">手机号</th>
              <th className="px-4 py-2 text-left">复制</th>
            </tr>
          </thead>
          <tbody>
            {idCards.map((d, i) => (
              <tr
                key={i}
                className={twMerge(
                  "border-t transition-colors",
                  dark
                    ? "border-gray-800 hover:bg-gray-800"
                    : "border-gray-100 hover:bg-gray-50",
                )}
              >
                <td className={twMerge("px-4 py-2.5", sub)}>{i + 1}</td>
                <td className="px-4 py-2.5 font-semibold">{d.name}</td>
                <td className="px-4 py-2.5 font-mono text-xs tracking-wide">
                  {d.id}
                </td>
                <td className="px-4 py-2.5 font-mono text-xs">{d.phone}</td>
                <td className="px-4 py-2.5">
                  <button
                    onClick={() => onCopy(`${d.name} ${d.id} ${d.phone}`, i)}
                    className="p-1 rounded hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {copied === i ? (
                      <Check size={13} className="text-green-500" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
