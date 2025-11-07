type TimeUnit = {
  key: "h" | "min" | "s";
  threshold: number;
  divisor: number;
};

const timeUnits: TimeUnit[] = [
  { key: "h", threshold: 3600, divisor: 3600 },
  { key: "min", threshold: 60, divisor: 60 },
  { key: "s", threshold: 0, divisor: 1 },
];

const TIME_PATTERN = /^\d{2}:\d{2}:\d{2}(\.\d+)?$/;

export const FormatDuration = (duration?: string | null): string => {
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

    return `${value}${unit.key}`;
  } catch (error) {
    return "0s";
  }
};
