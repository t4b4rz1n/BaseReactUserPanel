import prettier from "prettier";

export const beautify = async (content: string) => {
  const formatted = await prettier.format(content, {
    parser: "html",
    tabWidth: 2,
    useTabs: false,
    semi: false,
    singleQuote: true,
  });

  return formatted;
};
