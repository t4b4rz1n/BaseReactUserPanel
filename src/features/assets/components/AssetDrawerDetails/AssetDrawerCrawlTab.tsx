import { Globe, MoveHorizontal } from "lucide-react";

import { Asset } from "../../types/assets.types";

import AssetDrawerTabSection from "./AssetDrawerTabSection";
import HttpHighlighter from "./httpHighlighter";
import { useTranslation } from "react-i18next";

const mockContent = `
Accept-Ranges: bytes,
Age: 4,
Cache-Control: no-cache,
Connection: keep-alive,
Content-Type: text/html; charset=UTF-8,
Date: Wed, 17 Sep 2025 11:16:39 GMT,
Etag: 68ca8865-2268,
Expires: Wed, 17 Sep 2025 11:16:38 GMT,
Last-Modified: Wed, 17 Sep 2025 10:07:33 GMT,
Server: DigiCDN Edge,
Server-Timing: total;dur=0.014,
Set-Cookie: TS0134ad67=0102310591727c5a4d6543d342c730870e74cdfb558e0604bcca6f9e52d89d3a643df3fd6934f2e16060ccd57176a3a771f98c92d8; Path=/; Domain=.www.digikala.com;,
Strict-Transport-Security: max-age=31536000; includeSubDomains,
Vary: Accept-Encoding;Accept-Encoding;Accept-Encoding,
X-Backend: csr-1,
X-Cache: HIT,
X-Cache-Hits: 194,
X-Dk-Request-Id: 22062007c885cdc8af06627907890137,
X-Dk-Server-Id: ir-afr-e02,
X-Edge-Server: SN-K8s/SN-K8s-48,
X-Render-Agent: desktop
`;

// when backend feature for katana is done, create the body part of the highlighter `content` by
// using `beautify()` util
// then construct the content like this:
// `
// ${asset.katana_results.headers}
//
//
// ${beautify(asset.katana_results.body)}
// `
const AssetDrawerCrawlTab = ({ asset }: { asset: Asset }) => {
  const { t } = useTranslation("assets");

  return (
    <div className="overflow-scroll max-h-[55vh] scrollbar-hidden overflow-x-hidden">
      {/* network info */}
      <AssetDrawerTabSection
        title={t("assetDetails.networkInformation")}
        icon={<Globe className="w-6 h-6 text-primary" />}
      >
        <div className="space-y-4 bg-gray-700/30 rounded-lg py-4 px-6">
          {/* host, port */}
          <div className="flex">
            {/* host */}
            <div className="w-[50%]">
              <span className="text-[13px] text-gray-400">
                {t("common.host")}
              </span>
              <p className="text-white text-lg select-all">{asset.host}</p>
            </div>
            {/* port */}
            <div className="w-[50%]">
              <span className="text-[13px] text-gray-400">
                {t("common.port")}
              </span>
              <p className="text-white text-lg">{asset.port}</p>
            </div>
          </div>
          {/* cname, status */}
          <div className="flex">
            {/* host */}
            <div className="w-[50%]">
              <span className="text-[13px] text-gray-400">
                {t("common.cname")}
              </span>
              <p className="text-white text-lg select-all">
                {asset.cname || "N/A"}
              </p>
            </div>
            {/* port */}
            <div className="w-[50%]">
              <span className="text-[13px] text-gray-400">
                {t("assetDetails.status")}
              </span>
              <p className="text-white text-lg">{asset.status}</p>
            </div>
          </div>
        </div>
      </AssetDrawerTabSection>
      {/* body */}
      <AssetDrawerTabSection
        title={t("assetDetails.httpResponse")}
        icon={<MoveHorizontal className="w-6 h-6 text-primary" />}
      >
        {/* wrapper */}
        <div className="space-y-4 bg-gray-700/30 rounded-lg py-3 px-3 max-w-[50rem] overflow-x-hidden">
          {/* highlighter container */}
          <div
            className="bg-[#191919] rounded-md overflow-y-scroll scrollbar-hidden"
            dir="ltr"
          >
            <HttpHighlighter content={mockContent} />
          </div>
        </div>
      </AssetDrawerTabSection>
    </div>
  );
};

export default AssetDrawerCrawlTab;
