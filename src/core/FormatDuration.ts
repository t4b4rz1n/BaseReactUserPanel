type TimeUnit = {
  key: "h" | "min" | "s";
  threshold: number;
  divisor: number;
};

const translations = {
  en: { h: "h", min: "min", s: "s" },
  fa: { h: "ساعت", min: "دقیقه", s: "ثانیه" },
};

const timeUnits: TimeUnit[] = [
  { key: "h", threshold: 3600, divisor: 3600 },
  { key: "min", threshold: 60, divisor: 60 },
  { key: "s", threshold: 0, divisor: 1 },
];

const TIME_PATTERN = /^\d{2}:\d{2}:\d{2}(\.\d+)?$/;

export const FormatDuration = (duration?: string | null): string => {
  const lang = (localStorage.getItem("lang") || "en") as "en" | "fa";

  try {
    if (!duration || !TIME_PATTERN.test(duration)) {
      return "--";
    }

    const [hours, minutes, seconds] = duration.split(":").map((str) => {
      const num = Number(str.split(".")[0]);
      return isNaN(num) ? 0 : num;
    });

    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    const unit =
      timeUnits.find((u) => totalSeconds >= u.threshold) ||
      timeUnits[timeUnits.length - 1];

    const value = Math.floor(totalSeconds / unit.divisor);
    const unitString = translations[lang][unit.key];

    return lang === "fa" ? `${value} ${unitString}` : `${value}${unitString}`;
  } catch (error) {
    const fallbackUnit = translations[lang].s;
    return lang === "fa" ? `0 ${fallbackUnit}` : `0${fallbackUnit}`;
  }
};
