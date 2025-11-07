import { useEffect, useState } from "react";
import { createCssVariablesTheme, createHighlighter } from "shiki";

const httpTheme = createCssVariablesTheme({
  name: "http-css-variables",
  variablePrefix: "--shiki-",
  variableDefaults: {
    foreground: "#eeeeee",
    background: "transparent",
    // general tokens
    "token-keyword": "rgb(201, 211, 238)",
    "token-punctuation": "rgb(201, 211, 238)",
    "token-comment": "rgb(106, 153, 85)",
    // http specific tokens
    "token-variable.language": "rgb(201, 211, 238)",
    "token-constant.numeric": "rgb(122,161,242)",
    "token-support.class": "rgb(201, 211, 238)",
    "token-string": "rgb(122,161,242)",
    "token-constant": "rgb(122,161,242)",
    "token-variable": "rgb(201, 211, 238)",
    "token-string-expression": "rgb(122,161,242)",
    "token-parameter": "rgb(122,161,242)",
    "token-function": "rgb(122,161,242)",
    "token-link": "rgb(122,161,242)",
  },
  fontStyle: true,
});

const highlighterPromise = createHighlighter({
  langs: ["yaml"],
  themes: [httpTheme],
});

async function highlightCode(code: string) {
  const highlighter = await highlighterPromise;

  return highlighter.codeToHtml(code, {
    lang: "yaml",
    theme: "http-css-variables",
  });
}

const HttpHighlighter = ({ content }: { content: string }) => {
  const [highlightedHtml, setHighlightedHtml] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const performHighlighting = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const html = await highlightCode(content);
        setHighlightedHtml(html);
      } catch (err) {
        console.error("Failed to highlight code:", err);
        setError("Failed to load highlighted content.");
      } finally {
        setIsLoading(false);
      }
    };

    performHighlighting();
  }, []); // eslint-disable-line

  if (isLoading) {
    return <div className="p-5">Loading body...</div>;
  }

  if (error) {
    return <div className="p-5 text-red-500">{error}</div>;
  }

  return (
    <div
      className="shiki scrollbar-hidden [&>pre]:outline-none [&>pre]:px-4 [&>pre]:pb-3 text-[14px] max-h-[340px]"
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
    />
  );
};

export default HttpHighlighter;
