import { CompletionContext } from "@codemirror/autocomplete";
import { reservedKeywords } from "./reservedYamlKeywords";

export function autoComplete(context: CompletionContext) {
  const word = context.matchBefore(/[\w-_]*/);
  if (!word || (word.from === word.to && !context.explicit)) return null;

  const allSuggestions = reservedKeywords;

  return {
    from: word.from,
    options: allSuggestions.filter((opt) => opt.label.startsWith(word.text)),
  };
}
