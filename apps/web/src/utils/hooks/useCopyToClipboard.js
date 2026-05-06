import { useState } from "react";

export function useCopyToClipboard() {
  const [copied, setCopied] = useState(null);

  function doCopy(text, key = "main") {
    navigator.clipboard.writeText(text).catch(console.error);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return { copied, doCopy };
}
