import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import authFa from "./features/auth/messages/fa.json";
import authEn from "./features/auth/messages/en.json";
import scansEn from "./features/scans/messages/en.json";
import scansFa from "./features/scans/messages/fa.json";
import homeEn from "./features/home/messages/en.json";
import homeFa from "./features/home/messages/fa.json";
import workersEn from "./features/workers/messages/en.json";
import workersFa from "./features/workers/messages/fa.json";
import layoutEn from "./features/layout/messages/en.json";
import layoutFa from "./features/layout/messages/fa.json";
import templatesEn from "./features/templates/messages/en.json";
import templatesFa from "./features/templates/messages/fa.json";
import settingsEn from "./features/settings/messages/en.json";
import settingsFa from "./features/settings/messages/fa.json";
import callbacksEn from "./features/callbacks/messages/en.json";
import callbacksFa from "./features/callbacks/messages/fa.json";
import assetsEn from "./features/assets/messages/en.json";
import assetsFa from "./features/assets/messages/fa.json";
import sharedEn from "./features/shared/messages/en.json";
import sharedFa from "./features/shared/messages/fa.json";
import keymetricsEn from "./features/keymetrics/messages/en.json";
import keymetricsFa from "./features/keymetrics/messages/fa.json";

export const FALLBACK_LANG = "fa";

i18n.use(initReactI18next).init({
  fallbackLng: localStorage.getItem("lang") || FALLBACK_LANG,
  resources: {
    fa: {
      auth: authFa,
      scans: scansFa,
      home: homeFa,
      workers: workersFa,
      layout: layoutFa,
      templates: templatesFa,
      settings: settingsFa,
      callbacks: callbacksFa,
      assets: assetsFa,
      shared: sharedFa,
      keymetrics: keymetricsFa,
    },
    en: {
      auth: authEn,
      scans: scansEn,
      home: homeEn,
      workers: workersEn,
      layout: layoutEn,
      templates: templatesEn,
      settings: settingsEn,
      callbacks: callbacksEn,
      assets: assetsEn,
      shared: sharedEn,
      keymetrics: keymetricsEn,
    },
  },
});

export default i18n;
