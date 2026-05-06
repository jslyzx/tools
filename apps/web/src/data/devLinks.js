import {
  Code2,
  FileCode,
  Database,
  Globe,
  Terminal,
  Zap,
  Image,
  QrCode,
  NotebookPen,
  Baseline,
} from "lucide-react";

export const DEV_LINKS = [
  { name: "telegraph免费图床", url: "https://im.gurl.eu.org/", icon: Image },
  { name: "草料二维码", url: "https://cli.im/", icon: QrCode },
  { name: "notion", url: "https://www.notion.so/", icon: NotebookPen },
  { name: "react图标", url: "https://lucide.dev/icons/", icon: Baseline },
  { name: "GitHub", url: "https://github.com", icon: Code2 },
  { name: "MDN", url: "https://developer.mozilla.org", icon: FileCode },
  { name: "Stack Overflow", url: "https://stackoverflow.com", icon: Database },
  { name: "Can I Use", url: "https://caniuse.com", icon: Globe },
  { name: "npm", url: "https://npmjs.com", icon: Terminal },
  { name: "React", url: "https://react.dev", icon: Zap },
];