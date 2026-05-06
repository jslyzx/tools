import { twMerge } from "tailwind-merge";
import { Btn } from "@/components/DevTools/Buttons";
import {
  FileJson,
  Layout,
  Type,
  Link as LinkIcon,
  Clock,
  ShieldCheck,
  FlaskConical,
  CreditCard,
  CheckCircle2,
  Hash,
  Copy,
  Check,
  Trash2,
} from "lucide-react";
import { IconBtn } from "@/components/DevTools/Buttons";
import { History } from "lucide-react";

export function Toolbar({
  tool,
  dark,
  showHistory,
  onToggleHistory,
  onClearAll,
  onCopy,
  copied,
  // JSON
  onJsonFormat,
  onJsonCompress,
  onJsonEscape,
  // Base64
  onB64Encode,
  onB64Decode,
  // URL
  onUrlEncode,
  onUrlDecode,
  // Timestamp
  onTsToDate,
  onDateToTs,
  onNowTs,
  // DES
  onDesEncrypt,
  onDesDecrypt,
  // Hash
  onDoHash,
  hashLoading,
  // ID Card Gen
  onGenIdCards,
  idCards,
  // ID Card Validate
  onDoValidate,
  // UUID
  onGenUUIDs,
  uuidList,
  // Output for copy
  output,
  input,
}) {
  const cardBg = dark
    ? "bg-[#242424] border-gray-800"
    : "bg-white border-gray-200";
  const specialTools = [
    "idcard-gen",
    "uuid",
    "idcard-validate",
    "hash",
    "regex",
    "color",
    "palette",
    "colorbook",
    "jwt",
    "cron",
    "qrcode",
  ];

  return (
    <div
      className={twMerge(
        "px-4 py-2 border-b flex flex-wrap items-center gap-2",
        cardBg,
      )}
    >
      <IconBtn
        icon={History}
        onClick={onToggleHistory}
        title="历史记录"
        active={showHistory}
        dark={dark}
      />

      {tool === "json" && (
        <>
          <Btn onClick={onJsonFormat} icon={FileJson}>
            格式化
          </Btn>
          <Btn onClick={onJsonCompress} variant="secondary" icon={Layout}>
            压缩
          </Btn>
          <Btn onClick={onJsonEscape} variant="secondary">
            转义
          </Btn>
        </>
      )}
      {tool === "base64" && (
        <>
          <Btn onClick={onB64Encode} icon={Type}>
            编码
          </Btn>
          <Btn onClick={onB64Decode} variant="secondary">
            解码
          </Btn>
        </>
      )}
      {tool === "url" && (
        <>
          <Btn onClick={onUrlEncode} icon={LinkIcon}>
            编码
          </Btn>
          <Btn onClick={onUrlDecode} variant="secondary">
            解码
          </Btn>
        </>
      )}
      {tool === "timestamp" && (
        <>
          <Btn onClick={onTsToDate} icon={Clock}>
            时间戳→日期
          </Btn>
          <Btn onClick={onDateToTs} variant="secondary">
            日期→时间戳
          </Btn>
          <Btn onClick={onNowTs} variant="secondary">
            当前时间戳
          </Btn>
        </>
      )}
      {tool === "des" && (
        <>
          <Btn onClick={onDesEncrypt} icon={ShieldCheck}>
            加密
          </Btn>
          <Btn onClick={onDesDecrypt} variant="secondary">
            解密
          </Btn>
        </>
      )}
      {tool === "hash" && (
        <Btn onClick={onDoHash} icon={FlaskConical} disabled={hashLoading}>
          {hashLoading ? "计算中…" : "计算哈希"}
        </Btn>
      )}
      {tool === "idcard-gen" && (
        <>
          <Btn onClick={onGenIdCards} icon={CreditCard}>
            生成
          </Btn>
          {idCards.length > 0 && (
            <Btn
              onClick={() =>
                onCopy(
                  idCards
                    .map(
                      (d) => `姓名:${d.name}  身份证:${d.id}  手机:${d.phone}`,
                    )
                    .join("\n"),
                  "all",
                )
              }
              variant={copied === "all" ? "success" : "secondary"}
              icon={copied === "all" ? Check : Copy}
            >
              {copied === "all" ? "已复制" : "复制全部"}
            </Btn>
          )}
        </>
      )}
      {tool === "idcard-validate" && (
        <Btn onClick={onDoValidate} icon={CheckCircle2}>
          校验
        </Btn>
      )}
      {tool === "uuid" && (
        <>
          <Btn onClick={onGenUUIDs} icon={Hash}>
            生成
          </Btn>
          {uuidList.length > 0 && (
            <Btn
              onClick={() => onCopy(uuidList.join("\n"), "all")}
              variant={copied === "all" ? "success" : "secondary"}
              icon={copied === "all" ? Check : Copy}
            >
              {copied === "all" ? "已复制" : "复制全部"}
            </Btn>
          )}
        </>
      )}

      <div className="flex-1" />

      {!specialTools.includes(tool) && (
        <Btn
          onClick={() => onCopy(output || input, "main")}
          variant={copied === "main" ? "success" : "secondary"}
          icon={copied === "main" ? Check : Copy}
        >
          {copied === "main" ? "已复制" : "复制结果"}
        </Btn>
      )}

      <Btn onClick={onClearAll} variant="danger" icon={Trash2}>
        清空
      </Btn>
    </div>
  );
}
