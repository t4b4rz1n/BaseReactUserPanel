import {
  ArrowLeftRight,
  Calendar,
  CheckCircle,
  Clock,
  Cpu,
  Edit,
  Globe,
  Plug,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import AssetDrawerTabSection from "./AssetDrawerTabSection";

const changeIcons = {
  ip: <Globe size={14} className="text-primary" />,
  title: <Edit size={14} className="text-primary" />,
  ports: <Plug size={14} className="text-primary" />,
  status: <CheckCircle size={14} className="text-primary" />,
  technology: <Cpu size={14} className="text-primary" />,
};

interface ChangeLogItem {
  id: number;
  date: string;
  changes: {
    type: "ip" | "title" | "ports" | "status" | "technology";
    from: string | null;
    to: string | null;
  }[];
}

const fakeChangelogs: ChangeLogItem[] = [
  {
    id: 1,
    date: "2025-07-28",
    changes: [
      { type: "title", from: "old title", to: "new title" },
      { type: "ports", from: "80", to: "443" },
      { type: "technology", from: "PHP 7.4", to: "PHP 8.2" },
    ],
  },
  {
    id: 2,
    date: "2025-07-20",
    changes: [
      { type: "ip", from: "185.10.10.5", to: "185.10.10.15" },
      { type: "status", from: "301", to: "401" },
    ],
  },
  {
    id: 3,
    date: "2025-07-10",
    changes: [{ type: "technology", from: "React 17", to: "React 18" }],
  },
];

const AssetDrawerChangelogsTab = () => {
  const { t } = useTranslation("assets");

  return (
    <AssetDrawerTabSection
      title={t("assetDetails.tabs.Changelogs")}
      icon={<Clock className="w-6 h-6 text-primary" />}
    >
      <div className="flex flex-col w-full divide-y divide-white/10">
        {fakeChangelogs.map((item) => (
          <div
            key={item.id}
            className="py-2.5 px-2 hover:bg-white/5 transition-all duration-200"
          >
            <div className=" mb-2 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-white/40 pb-0.5" />
                <span>{new Date(item.date).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {item.changes.map((changeItem, i) => (
                <div
                  key={i}
                  className="flex items-center text-sm text-white/80 gap-1.5"
                >
                  <div className="text-primary pb-0.5">
                    {changeIcons[changeItem.type]}
                  </div>
                  <div className="font-semibold">
                    {t(`assetDetails.${changeItem.type}`)}:
                  </div>
                  <div className="text-white/50">{changeItem.from}</div>
                  <div className="flex justify-center">
                    <ArrowLeftRight size={12} className="text-primary" />
                  </div>
                  <div className="">{changeItem.to}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AssetDrawerTabSection>
  );
};

export default AssetDrawerChangelogsTab;
