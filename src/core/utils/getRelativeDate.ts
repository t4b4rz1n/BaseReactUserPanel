import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";

const RELATIVE_DATE_CONFIG = {
  addSuffix: true,
  includeSeconds: true,
};

export function getRelativeDate(date: Date) {
  return formatDistanceToNow(date, {
    ...RELATIVE_DATE_CONFIG,
    locale: enUS,
  });
}
