import { hoverTooltip } from "@codemirror/view";
import { reservedKeywords } from "./reservedYamlKeywords";

// Extract word under cursor
function getWordAtPosition(lineText: string, offset: number): { word: string; start: number; end: number } | null {
  const wordRegex = /[\w-]+/g;
  let match;

  while ((match = wordRegex.exec(lineText)) !== null) {
    const matchStart = match.index;
    const matchEnd = matchStart + match[0].length;

    if (offset >= matchStart && offset <= matchEnd) {
      return {
        word: match[0],
        start: matchStart,
        end: matchEnd
      };
    }
  }

  return null;
}

// Build tooltip DOM
function createTooltipDom(keyword: { label: string; type: string; info: string }): HTMLElement {
  const tooltip = document.createElement("div");
  tooltip.className = "bg-gray-900 text-gray-100 border border-gray-700 rounded-lg p-3 shadow-xl max-w-xs font-mono text-sm leading-relaxed";

  const keywordName = document.createElement("div");
  keywordName.className = "font-semibold text-blue-300 mb-1 flex items-center gap-2";

  const typeBadge = document.createElement("span");
  typeBadge.className =
    keyword.type === "keyword"
      ? "px-2 py-0.5 bg-[#605dff] text-purple-100 rounded text-xs font-medium"
      : "px-2 py-0.5 bg-green-600 text-green-100 rounded text-xs font-medium";
  typeBadge.textContent = keyword.type;

  const keywordText = document.createElement("span");
  keywordText.textContent = keyword.label;

  keywordName.appendChild(keywordText);
  keywordName.appendChild(typeBadge);

  const description = document.createElement("div");
  description.className = "text-gray-300 text-xs mt-2";
  description.textContent = keyword.info;

  tooltip.appendChild(keywordName);
  tooltip.appendChild(description);

  return tooltip;
}

// Main hover handler
export const documentationHover = hoverTooltip((view, pos) => {
  const { state } = view;
  const doc = state.doc;
  const line = doc.lineAt(pos);
  const offsetInLine = pos - line.from;

  const wordInfo = getWordAtPosition(line.text, offsetInLine);

  if (!wordInfo) return null;

  const { word, start, end } = wordInfo;

  const keyword = reservedKeywords.find(kw => kw.label === word);
  if (!keyword) return null;

  return {
    pos: line.from + start,
    end: line.from + end,
    above: true,
    create: () => ({ dom: createTooltipDom(keyword) })
  };
});
