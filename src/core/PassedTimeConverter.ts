const translations = {
  en: {
    now: "Just now",
    minute: "{{count}}m ago",
    hour: "{{count}}h ago",
    day: "{{count}}d ago",
  },
  fa: {
    now: "همین الان",
    minute: "{{count}} دقیقه پیش",
    hour: "{{count}} ساعت پیش",
    day: "{{count}} روز پیش",
  },
};

const PassedTimeConverter = (date: string): string => {
  const lang = (localStorage.getItem("lang") || "en") as "en" | "fa";
  const updatedAt = new Date(date);
  const now = new Date();

  const diffInSeconds = Math.floor(
    (now.getTime() - updatedAt.getTime()) / 1000
  );

  if (diffInSeconds < 60) {
    return translations[lang].now;
  }

  const days = Math.floor(diffInSeconds / (3600 * 24));
  if (days > 0) {
    return translations[lang].day.replace("{{count}}", days.toString());
  }

  const hours = Math.floor((diffInSeconds % (3600 * 24)) / 3600);
  if (hours > 0) {
    return translations[lang].hour.replace("{{count}}", hours.toString());
  }

  const minutes = Math.floor((diffInSeconds % 3600) / 60);
  return translations[lang].minute.replace("{{count}}", minutes.toString());
};

export default PassedTimeConverter;
