import {
  Server,
  FileCode2,
  Gauge,
  Clock,
  CalendarClock,
  Database,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const fakeHttpResponse = {
  statusCode: 200,
  contentType: "text/html",
  server: "nginx/1.18.0",
  contentLength: 3480,
  cacheControl: "no-cache",
  date: "Sat, 10 Jul 2025 12:00:00 GMT",
};
const AssetDrawerOverviewHttpResponse = () => {
  const { t } = useTranslation("assets");
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-white text-base font-semibold">
        <div className="flex items-center gap-2">
          <Gauge size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.statusCode")}:{" "}
            <span className="text-white/70">{fakeHttpResponse.statusCode}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Server size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.server")}:{" "}
            <span className="text-white/70">{fakeHttpResponse.server}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FileCode2 size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.contentType")}:{" "}
            <span className="text-white/70">
              {fakeHttpResponse.contentType}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Database size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.contentLength")}{" "}
            <span className="text-white/70">
              {fakeHttpResponse.contentLength}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.cacheControl")}:{" "}
            <span className="text-white/70">
              {fakeHttpResponse.cacheControl}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock size={18} className="text-white/50 pb-0.5" />
          <span>
            {t("assetDetails.date")}:{" "}
            <span className="text-white/70">
             {" "} {new Date(fakeHttpResponse.date).toLocaleString()}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default AssetDrawerOverviewHttpResponse;
