import { useState, useEffect } from "react";

export function useHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("devtools_history");
      if (saved) setHistory(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  }, []);

  function saveHistory(content) {
    const next = [
      {
        id: Date.now(),
        content: content.substring(0, 50) + (content.length > 50 ? "…" : ""),
        fullContent: content,
        time: new Date().toLocaleTimeString("zh-CN"),
      },
      ...history.slice(0, 19),
    ];
    setHistory(next);
    localStorage.setItem("devtools_history", JSON.stringify(next));
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem("devtools_history");
  }

  return { history, saveHistory, clearHistory };
}
