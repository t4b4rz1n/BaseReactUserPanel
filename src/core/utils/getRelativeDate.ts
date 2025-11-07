import { formatDistanceToNow } from "date-fns";
import { faIR, enUS } from "date-fns/locale";

import { getCurrentLocale } from "./getCurrentLocale";

const RELATIVE_DATE_CONFIG = {
  addSuffix: true,
  includeSeconds: true,
};

export function getRelativeDate(date: Date) {
  const locale = getCurrentLocale();

  switch (locale) {
    case "fa":
      return formatDistanceToNow(date, {
        ...RELATIVE_DATE_CONFIG,
        locale: faIR,
      });
    case "en":
      return formatDistanceToNow(date, {
        ...RELATIVE_DATE_CONFIG,
        locale: enUS,
      });
  }
}
