import { motion } from "framer-motion";
import { Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import { Asset } from "../../types/assets.types";
import AssetDrawerHeader from "./AssetDrawerHeader";
import AssetDrawerTabsWrapper from "./AssetDrawerTabsWrraper";
const AssetDetailsDrawer = ({
  setIsShow,
  asset,
}: {
  setIsShow: Dispatch<SetStateAction<boolean>>;
  asset: Asset;
}) => {
  return createPortal(
    <>
      <motion.div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={() => setIsShow(false)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{ opacity: 1, x: 0 }}
        exit={{
          opacity: 0,
          x: "100%",
          transition: { duration: 0.45 },
        }}
        transition={{
          duration: 0.7,
          ease: [0.42, 0, 0.58, 1],
          when: "beforeChildren",
        }}
        className="
               fixed top-0 right-0 bottom-0 w-[55rem] z-50 bg-gradient-to-b 
              from-grey-100/95 
              via-grey-300/85 
              to-grey-100/95
              [background-image:radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,transparent_70%)] backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col 
"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          transition={{
            duration: 0.6,
            stiffness: 300,
            damping: 10,
            delay: 0.45,
          }}
          initial={{ opacity: 0, scale: 0.925 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.935 }}
          className="py-8 px-6"
        >
          <AssetDrawerHeader
            ip={asset.ip}
            host={asset.host}
            is_root={asset.is_root}
            port={asset.port}
            status={asset.status}
            screenshot={asset.screenshot}
          />

          <AssetDrawerTabsWrapper asset={asset} />
        </motion.div>
      </motion.div>
    </>,
    document.body
  );
};

export default AssetDetailsDrawer;
