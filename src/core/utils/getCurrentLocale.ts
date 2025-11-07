import i18n, { FALLBACK_LANG } from "../../i18n";

export function getCurrentLocale() {
  return i18n.language || FALLBACK_LANG;
}
