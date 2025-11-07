import { Globe, Server, ShieldCheck } from "lucide-react";
import CopyButton from "../../../../components/CopyButton";
import { getStatusColor } from "../AssetListItem";
import { useTranslation } from "react-i18next";

const AssetDrawerHeader = ({
  host,
  is_root,
  port,
  status,
  ip,
  screenshot,
}: {
  host: string;
  port: string | null;
  is_root: boolean;
  status: string | null;
  ip: string | null;
  screenshot: string | null;
}) => {
  const { t } = useTranslation("assets");

  // --- FIX for HTTP/HTTPS links ---
  const protocol = port === "443" ? "https" : "http";
  const portString = port && port !== "80" && port !== "443" ? `:${port}` : "";
  const fullHostDisplay = `${host}${portString}`; // For text display
  const fullUrl = `${protocol}://${host}${portString}`; // For href
  // --- End of FIX ---

  const ipList = ip?.split(",") || [];
  return (
    <div
      className="relative rounded-2xl p-4 mt-2.5 mb-3 
                    bg-gradient-to-b from-white/5 to-white/0 
                    backdrop-blur-xl shadow-md "
    >
      <div className="flex items-center gap-x-4">
        {/* We will use img for screenshot later */}
        <div className="border border-white/10 rounded-2xl w-56 h-40 flex items-center justify-center overflow-hidden">
          {screenshot ? (
            <img src={screenshot} alt="Screenshot" className="size-full" />
          ) : (
            <span className="text-white">Screenshot</span>
          )}
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Globe
              size={20}
              className="text-primary flex-shrink-0 drop-shadow"
            />
            <a
              className="text-[22px] font-bold text-white truncate hover:underline hover:text-primary transition-colors"
              href={fullUrl} // Use dynamic fullUrl
              target="_blank"
              rel="noopener noreferrer"
            >
              {fullHostDisplay} {/* Use dynamic displayHost */}
            </a>
            <CopyButton textToCopy={fullHostDisplay} />

            {is_root && (
              <div
                className="px-2 py-0.5 rounded-full text-sm font-medium 
            bg-primary/20 text-primary border border-primary/30"
              >
                {t("common.root")}
              </div>
            )}
          </div>
          <div className="flex items-start gap-2 text-sm">
            <Server size={18} className="text-white/50 mt-1 flex-shrink-0" />
            <div className="flex flex-col justify-start">
              <span className="font-semibold">
                {t("assetDetails.ipAddresses")}:
              </span>
              {ipList.length > 0 ? (
                ipList.map((ip, index) => (
                  <div key={index} className="flex items-center gap-0.5">
                    <span className="font-mono text-accent">{ip}</span>
                    <CopyButton textToCopy={ip} />
                  </div>
                ))
              ) : (
                <span className="text-white/70 text-base">
                  {t("common.na")}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ShieldCheck size={18} className="text-white/60" />
            <span className="font-semibold text-white/80">
              {t("assetDetails.status")}:
            </span>
            <span
              className={`badge ${getStatusColor(
                status
              )} px-3 py-1 rounded-full shadow`}
            >
              {status || t("common.na")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDrawerHeader;
