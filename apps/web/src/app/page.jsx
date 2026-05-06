import React, { useState, useEffect, useCallback } from "react";
import { twMerge } from "tailwind-merge";
import { AnimatePresence } from "motion/react";
import { ChevronRight } from "lucide-react";

// Import utilities
import { md5 } from "@/utils/crypto/md5";
import { shaHash } from "@/utils/crypto/sha";
import { desEncryptECB, desDecryptECB } from "@/utils/crypto/des";
import {
  genName,
  genIdCard,
  genPhone,
  validateIdCard,
} from "@/utils/generators/idCard";
import { makeUUID } from "@/utils/generators/uuid";
import { useHistory } from "@/utils/hooks/useHistory";
import { useCopyToClipboard } from "@/utils/hooks/useCopyToClipboard";

// Import data
import { TOOL_CATEGORIES } from "@/data/toolCategories";

// Import components
import { Header } from "@/components/DevTools/Header";
import { Footer } from "@/components/DevTools/Footer";
import { Sidebar } from "@/components/DevTools/Sidebar";
import { ToolPickerModal } from "@/components/DevTools/ToolPickerModal";
import { Toolbar } from "@/components/DevTools/Toolbar";
import { StandardIOPanel } from "@/components/DevTools/StandardIOPanel";
import { DESKeyInput } from "@/components/DevTools/Tools/DESKeyInput";
import { UUIDSettings } from "@/components/DevTools/Tools/UUIDSettings";
import { IDCardGenSettings } from "@/components/DevTools/Tools/IDCardGenSettings";
import { IDCardTable } from "@/components/DevTools/Tools/IDCardTable";
import { UUIDList } from "@/components/DevTools/Tools/UUIDList";
import { IDCardValidateResult } from "@/components/DevTools/Tools/IDCardValidateResult";
import { HashResults } from "@/components/DevTools/Tools/HashResults";
import { RegexTool } from "@/components/DevTools/Tools/RegexTool";
import { ColorTool } from "@/components/DevTools/Tools/ColorTool";
// NEW TOOLS
import { ColorPalette } from "@/components/DevTools/Tools/ColorPalette";
import { ColorBook } from "@/components/DevTools/Tools/ColorBook";
import { JWTTool } from "@/components/DevTools/Tools/JWTTool";
import { CronTool } from "@/components/DevTools/Tools/CronTool";
import { QRCodeTool } from "@/components/DevTools/Tools/QRCodeTool";

export default function DevToolsPage() {
  const [tool, setTool] = useState("json");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState(null);
  const { history, saveHistory, clearHistory } = useHistory();
  const [showHistory, setShowHistory] = useState(true);
  const [dark, setDark] = useState(false);
  const { copied, doCopy } = useCopyToClipboard();
  const [showToolPicker, setShowToolPicker] = useState(false);

  // DES
  const [desKey, setDesKey] = useState("12345678");

  // UUID
  const [uuidList, setUuidList] = useState([]);
  const [uuidCount, setUuidCount] = useState(10);
  const [uuidFormat, setUuidFormat] = useState("32");

  // 身份证
  const [idCards, setIdCards] = useState([]);
  const [idCount, setIdCount] = useState(10);
  const [validateResult, setValidateResult] = useState(null);

  // 哈希
  const [hashResults, setHashResults] = useState(null);
  const [hashLoading, setHashLoading] = useState(false);

  // 正则
  const [regexPattern, setRegexPattern] = useState("");
  const [regexFlags, setRegexFlags] = useState("g");
  const [regexTest, setRegexTest] = useState("");
  const [regexResult, setRegexResult] = useState(null);

  // 颜色
  const [colorHex, setColorHex] = useState("#3b82f6");
  const [colorRgb, setColorRgb] = useState({ r: 59, g: 130, b: 246 });
  const [colorHsl, setColorHsl] = useState({ h: 217, s: 91, l: 60 });
  const [colorInput, setColorInput] = useState("#3b82f6");

  function clearAll() {
    setInput("");
    setOutput("");
    setError(null);
    setUuidList([]);
    setIdCards([]);
    setValidateResult(null);
    setHashResults(null);
    setRegexResult(null);
  }

  function switchTool(id) {
    setTool(id);
    clearAll();
    setShowToolPicker(false);
  }

  // --- JSON ---
  function jsonFormat() {
    try {
      const p = JSON.parse(input);
      setOutput(JSON.stringify(p, null, 2));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError("JSON格式错误：" + e.message);
    }
  }
  function jsonCompress() {
    try {
      setOutput(JSON.stringify(JSON.parse(input)));
      setError(null);
    } catch (e) {
      setError("JSON格式错误：" + e.message);
    }
  }
  function jsonEscape() {
    setOutput(JSON.stringify(input).slice(1, -1));
    setError(null);
  }

  // --- Base64 ---
  function b64Encode() {
    try {
      setOutput(btoa(unescape(encodeURIComponent(input))));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError("编码失败：" + e.message);
    }
  }
  function b64Decode() {
    try {
      setOutput(decodeURIComponent(escape(atob(input))));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError("解码失败：" + e.message);
    }
  }

  // --- URL ---
  function urlEncode() {
    setOutput(encodeURIComponent(input));
    setError(null);
    saveHistory(input);
  }
  function urlDecode() {
    try {
      setOutput(decodeURIComponent(input));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError("解码失败：" + e.message);
    }
  }

  // --- Timestamp ---
  function tsToDate() {
    try {
      const n = parseInt(input);
      if (isNaN(n)) throw new Error("请输入数字时间戳");
      const d = new Date(n.toString().length <= 10 ? n * 1000 : n);
      if (isNaN(d.getTime())) throw new Error("无效时间戳");
      setOutput(
        `本地时间：${d.toLocaleString("zh-CN")}\nISO 格式：${d.toISOString()}\nUTC 时间：${d.toUTCString()}`,
      );
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  }
  function dateToTs() {
    try {
      const d = new Date(input);
      if (isNaN(d.getTime()))
        throw new Error("无效日期，示例：2024-01-01 12:00:00");
      setOutput(
        `秒级时间戳：${Math.floor(d.getTime() / 1000)}\n毫秒级时间戳：${d.getTime()}`,
      );
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  }
  function nowTs() {
    const n = Date.now();
    setOutput(
      `当前秒级时间戳：${Math.floor(n / 1000)}\n当前毫秒级时间戳：${n}\n当前时间：${new Date().toLocaleString("zh-CN")}`,
    );
    setError(null);
  }

  // --- DES ---
  function desEncrypt() {
    try {
      if (!desKey) {
        setError("请输入密钥");
        return;
      }
      setOutput(desEncryptECB(input, desKey));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError(e.message);
    }
  }
  function desDecrypt() {
    try {
      if (!desKey) {
        setError("请输入密钥");
        return;
      }
      setOutput(desDecryptECB(input, desKey));
      setError(null);
      saveHistory(input);
    } catch (e) {
      setError(e.message);
    }
  }

  // --- 哈希 ---
  async function doHash() {
    if (!input.trim()) {
      setError("请输入要计算哈希的内容");
      return;
    }
    setHashLoading(true);
    setError(null);
    try {
      const [sha1, sha256, sha512] = await Promise.all([
        shaHash("SHA-1", input),
        shaHash("SHA-256", input),
        shaHash("SHA-512", input),
      ]);
      setHashResults({ md5: md5(input), sha1, sha256, sha512 });
      saveHistory(input);
    } catch (e) {
      setError("哈希计算失败：" + e.message);
    } finally {
      setHashLoading(false);
    }
  }

  // --- 身份证生成 ---
  function genIdCards() {
    const list = [];
    for (let i = 0; i < Math.min(idCount, 50); i++) {
      list.push({ name: genName(), id: genIdCard(), phone: genPhone() });
    }
    setIdCards(list);
  }

  // --- 身份证校验 ---
  function doValidate() {
    const result = validateIdCard(input.trim());
    setValidateResult(result);
    setError(null);
    setOutput("");
  }

  // --- UUID ---
  function genUUIDs() {
    const list = [];
    for (let i = 0; i < Math.min(uuidCount, 100); i++) {
      const u = makeUUID();
      list.push(uuidFormat === "32" ? u.replace(/-/g, "") : u);
    }
    setUuidList(list);
  }

  // --- 正则 ---
  function doRegex() {
    setRegexResult(null);
    if (!regexPattern) {
      setRegexResult({ error: "请输入正则表达式" });
      return;
    }
    try {
      const re = new RegExp(regexPattern, regexFlags);
      const matches = [];
      let m;
      if (regexFlags.includes("g")) {
        while ((m = re.exec(regexTest)) !== null) {
          matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
          if (m[0].length === 0) re.lastIndex++;
        }
      } else {
        m = re.exec(regexTest);
        if (m)
          matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
      }
      setRegexResult({ matches, count: matches.length });
    } catch (e) {
      setRegexResult({ error: "正则语法错误：" + e.message });
    }
  }

  // 正则实时测试
  useEffect(() => {
    if (tool === "regex") doRegex();
  }, [regexPattern, regexFlags, regexTest, tool]);

  // find current tool info
  let curInfo = null;
  for (const cat of TOOL_CATEGORIES) {
    const found = cat.tools.find((t) => t.id === tool);
    if (found) {
      curInfo = found;
      break;
    }
  }

  const cardBg = dark
    ? "bg-[#242424] border-gray-800"
    : "bg-white border-gray-200";
  const sub = dark ? "text-gray-400" : "text-gray-500";
  const inputCls = dark
    ? "bg-[#2d2d2d] border-gray-700 text-gray-200 placeholder-gray-600"
    : "bg-white border-gray-300 text-gray-800 placeholder-gray-400";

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
        "min-h-screen flex flex-col font-sans transition-colors duration-300",
        dark ? "bg-[#1a1a1a] text-white" : "bg-gray-50 text-gray-900",
      )}
    >
      <Header
        dark={dark}
        onToggleDark={() => setDark(!dark)}
        currentTool={curInfo}
        onOpenToolPicker={() => setShowToolPicker(!showToolPicker)}
        showToolPicker={showToolPicker}
      />

      <AnimatePresence>
        {showToolPicker && (
          <ToolPickerModal
            show={showToolPicker}
            onClose={() => setShowToolPicker(false)}
            currentTool={tool}
            onSelectTool={switchTool}
            dark={dark}
          />
        )}
      </AnimatePresence>

      <div className="flex-1 flex overflow-hidden">
        <AnimatePresence>
          {showHistory && (
            <Sidebar
              show={showHistory}
              history={history}
              onClearHistory={clearHistory}
              onRestoreItem={setInput}
              dark={dark}
            />
          )}
        </AnimatePresence>

        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div
            className={twMerge(
              "px-4 py-1.5 border-b flex items-center gap-2 text-xs",
              dark
                ? "bg-[#1f1f1f] border-gray-800 text-gray-500"
                : "bg-gray-50 border-gray-200 text-gray-500",
            )}
          >
            <span>首页</span>
            <ChevronRight size={11} />
            <span className="text-blue-500 font-medium">{curInfo?.name}</span>
          </div>

          <Toolbar
            tool={tool}
            dark={dark}
            showHistory={showHistory}
            onToggleHistory={() => setShowHistory(!showHistory)}
            onClearAll={clearAll}
            onCopy={doCopy}
            copied={copied}
            onJsonFormat={jsonFormat}
            onJsonCompress={jsonCompress}
            onJsonEscape={jsonEscape}
            onB64Encode={b64Encode}
            onB64Decode={b64Decode}
            onUrlEncode={urlEncode}
            onUrlDecode={urlDecode}
            onTsToDate={tsToDate}
            onDateToTs={dateToTs}
            onNowTs={nowTs}
            onDesEncrypt={desEncrypt}
            onDesDecrypt={desDecrypt}
            onDoHash={doHash}
            hashLoading={hashLoading}
            onGenIdCards={genIdCards}
            idCards={idCards}
            onDoValidate={doValidate}
            onGenUUIDs={genUUIDs}
            uuidList={uuidList}
            output={output}
            input={input}
          />

          <div className="flex-1 overflow-auto p-4">
            {tool === "des" && (
              <DESKeyInput
                desKey={desKey}
                onDesKeyChange={setDesKey}
                dark={dark}
              />
            )}

            {tool === "uuid" && (
              <UUIDSettings
                uuidCount={uuidCount}
                onUuidCountChange={setUuidCount}
                uuidFormat={uuidFormat}
                onUuidFormatChange={setUuidFormat}
                dark={dark}
              />
            )}

            {tool === "idcard-gen" && (
              <IDCardGenSettings
                idCount={idCount}
                onIdCountChange={setIdCount}
                dark={dark}
              />
            )}

            {tool === "idcard-gen" && (
              <IDCardTable
                idCards={idCards}
                onCopy={doCopy}
                copied={copied}
                dark={dark}
              />
            )}

            {tool === "uuid" && (
              <UUIDList
                uuidList={uuidList}
                onCopy={doCopy}
                copied={copied}
                dark={dark}
              />
            )}

            {tool === "idcard-validate" && (
              <div className="space-y-4 max-w-xl">
                <div>
                  <label
                    className={twMerge("block text-sm font-medium mb-2", sub)}
                  >
                    请输入18位身份证号
                  </label>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="例如：110101199001011234"
                    maxLength={18}
                    className={twMerge(
                      "w-full px-4 py-3 rounded-xl border text-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 tracking-widest",
                      inputCls,
                    )}
                  />
                  <div className={twMerge("mt-1 text-xs", sub)}>
                    {input.length}/18 位
                  </div>
                </div>
                <IDCardValidateResult
                  validateResult={validateResult}
                  input={input}
                  dark={dark}
                />
              </div>
            )}

            {tool === "hash" && (
              <div className="space-y-4">
                <div>
                  <label
                    className={twMerge("block text-sm font-medium mb-2", sub)}
                  >
                    输入内容
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="输入要计算哈希的文本..."
                    spellCheck={false}
                    rows={4}
                    className={twMerge(
                      "w-full px-4 py-3 rounded-xl border text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500",
                      inputCls,
                    )}
                  />
                </div>
                {error && (
                  <div className="text-sm text-red-500 bg-red-50 px-4 py-2 rounded-lg">
                    {error}
                  </div>
                )}
                <HashResults
                  hashResults={hashResults}
                  onCopy={doCopy}
                  copied={copied}
                  dark={dark}
                />
              </div>
            )}

            {tool === "regex" && (
              <RegexTool
                regexPattern={regexPattern}
                onRegexPatternChange={setRegexPattern}
                regexFlags={regexFlags}
                onRegexFlagsChange={setRegexFlags}
                regexTest={regexTest}
                onRegexTestChange={setRegexTest}
                regexResult={regexResult}
                onCopy={doCopy}
                copied={copied}
                dark={dark}
              />
            )}

            {tool === "color" && (
              <ColorTool
                colorHex={colorHex}
                colorRgb={colorRgb}
                colorHsl={colorHsl}
                colorInput={colorInput}
                onColorInputChange={setColorInput}
                onColorHexChange={setColorHex}
                onColorRgbChange={setColorRgb}
                onColorHslChange={setColorHsl}
                onCopy={doCopy}
                copied={copied}
                dark={dark}
              />
            )}

            {tool === "palette" && (
              <ColorPalette onCopy={doCopy} copied={copied} dark={dark} />
            )}

            {tool === "colorbook" && (
              <ColorBook onCopy={doCopy} copied={copied} dark={dark} />
            )}

            {tool === "jwt" && (
              <JWTTool onCopy={doCopy} copied={copied} dark={dark} />
            )}

            {tool === "cron" && (
              <CronTool onCopy={doCopy} copied={copied} dark={dark} />
            )}

            {tool === "qrcode" && <QRCodeTool dark={dark} />}

            {!specialTools.includes(tool) && (
              <StandardIOPanel
                input={input}
                output={output}
                error={error}
                onInputChange={setInput}
                dark={dark}
              />
            )}
          </div>

          <Footer dark={dark} />
        </main>
      </div>

      <style jsx global>{`
        ::-webkit-scrollbar{width:6px;height:6px;}
        ::-webkit-scrollbar-track{background:${dark ? "#242424" : "#f1f1f1"};}
        ::-webkit-scrollbar-thumb{background:${dark ? "#444" : "#ccc"};border-radius:4px;}
        ::-webkit-scrollbar-thumb:hover{background:${dark ? "#555" : "#bbb"};}
      `}</style>
    </div>
  );
}
