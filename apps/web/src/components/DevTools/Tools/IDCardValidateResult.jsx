import { twMerge } from "tailwind-merge";
import { CheckCircle2, XCircle, Circle } from "lucide-react";

export function IDCardValidateResult({ validateResult, input, dark }) {
  if (!validateResult) return null;

  const cardBg = dark
    ? "bg-[#2d2d2d] border-gray-700"
    : "bg-white border-gray-200";

  return (
    <div className="space-y-3">
      {/* Overall status */}
      <div
        className={twMerge(
          "flex items-center gap-3 px-4 py-3 rounded-xl border-2 font-semibold",
          validateResult.valid
            ? dark
              ? "border-green-600 bg-green-900/20 text-green-300"
              : "border-green-500 bg-green-50 text-green-700"
            : dark
              ? "border-red-600 bg-red-900/20 text-red-300"
              : "border-red-400 bg-red-50 text-red-700",
        )}
      >
        {validateResult.valid ? (
          <CheckCircle2 size={22} className="text-green-500 flex-shrink-0" />
        ) : (
          <XCircle size={22} className="text-red-500 flex-shrink-0" />
        )}
        <span>
          {validateResult.valid ? "✅ 身份证号码合法" : "❌ 身份证号码不合法"}
        </span>
      </div>

      {/* Step-by-step results */}
      <div className={twMerge("rounded-xl border overflow-hidden", cardBg)}>
        {validateResult.steps.map((step, i) => (
          <div
            key={i}
            className={twMerge(
              "flex items-start gap-3 px-4 py-3 border-b last:border-b-0",
              dark ? "border-gray-700" : "border-gray-100",
              !step.pass && (dark ? "bg-red-900/10" : "bg-red-50"),
            )}
          >
            <div className="flex-shrink-0 mt-0.5">
              {step.pass ? (
                <CheckCircle2 size={16} className="text-green-500" />
              ) : (
                <XCircle size={16} className="text-red-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={twMerge(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    step.pass
                      ? dark
                        ? "bg-green-900/40 text-green-300"
                        : "bg-green-100 text-green-700"
                      : dark
                        ? "bg-red-900/40 text-red-300"
                        : "bg-red-100 text-red-700",
                  )}
                >
                  {step.label}
                </span>
                <span
                  className={twMerge(
                    "text-sm",
                    step.pass
                      ? dark
                        ? "text-gray-300"
                        : "text-gray-700"
                      : dark
                        ? "text-red-300"
                        : "text-red-600",
                  )}
                >
                  {step.msg}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Extra info on success */}
      {validateResult.valid && (
        <div
          className={twMerge(
            "rounded-xl border px-4 py-3 space-y-1.5 text-sm",
            cardBg,
          )}
        >
          <div className="flex items-center gap-2">
            <span
              className={twMerge(
                "text-xs font-semibold w-16",
                dark ? "text-gray-400" : "text-gray-500",
              )}
            >
              所在地
            </span>
            <span className="font-medium">
              {validateResult.province}（{validateResult.areaCode}）
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={twMerge(
                "text-xs font-semibold w-16",
                dark ? "text-gray-400" : "text-gray-500",
              )}
            >
              出生日期
            </span>
            <span className="font-medium">
              {validateResult.year}年{validateResult.month}月
              {validateResult.day}日
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={twMerge(
                "text-xs font-semibold w-16",
                dark ? "text-gray-400" : "text-gray-500",
              )}
            >
              性别
            </span>
            <span className="font-medium">
              {parseInt(input[16]) % 2 === 1 ? "男" : "女"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={twMerge(
                "text-xs font-semibold w-16",
                dark ? "text-gray-400" : "text-gray-500",
              )}
            >
              顺序码
            </span>
            <span className="font-mono">{input.slice(14, 17)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
