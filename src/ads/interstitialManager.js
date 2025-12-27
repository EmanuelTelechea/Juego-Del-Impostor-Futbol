import { Platform } from "react-native";
import { hasPurchasedRemoveAds } from "../utils/purchaseManager";

// Intentar importar el módulo de anuncios de forma segura
let AdModule = null;
let InterstitialAd = null;
let AdEventType = null;
let TestIds = null;
let adsAvailable = false;

try {
  const adsModule = require("react-native-google-mobile-ads");
  AdModule = adsModule;
  InterstitialAd = adsModule.InterstitialAd;
  AdEventType = adsModule.AdEventType;
  TestIds = adsModule.TestIds;
  adsAvailable = true;
} catch (error) {
  console.warn("⚠️ Módulo de anuncios no disponible (probablemente usando Expo Go)");
  adsAvailable = false;
}

const adUnitId = __DEV__
  ? (TestIds?.INTERSTITIAL || "test-interstitial")
  : Platform.OS === "android"
    ? "ca-app-pub-3581337061010191/1269618475"
    : "ca-app-pub-3581337061010191/7643455137";

let interstitial = null;
let loaded = false;

// Inicializar el anuncio solo si el módulo está disponible
if (adsAvailable && InterstitialAd) {
  try {
    interstitial = InterstitialAd.createForAdRequest(adUnitId, {
      requestNonPersonalizedAdsOnly: true,
    });

    if (interstitial && AdEventType) {
      interstitial.addAdEventListener(AdEventType.LOADED, () => {
        loaded = true;
      });

      interstitial.addAdEventListener(AdEventType.CLOSED, () => {
        loaded = false;
        if (interstitial) {
          interstitial.load(); // precargar el siguiente
        }
      });
    }
  } catch (error) {
    console.warn("⚠️ Error inicializando anuncios:", error);
    adsAvailable = false;
  }
}

export const initInterstitial = () => {
  if (!adsAvailable || !interstitial) {
    console.log("ℹ️ Anuncios no disponibles (Expo Go o módulo no cargado)");
    return;
  }
  
  try {
    interstitial.load();
  } catch (error) {
    console.warn("⚠️ Error cargando anuncio:", error);
  }
};

export const showInterstitial = async () => {
  // Verificar si el usuario compró la versión sin anuncios
  const purchased = await hasPurchasedRemoveAds();
  if (purchased) {
    console.log("✅ Usuario tiene versión sin anuncios, omitiendo publicidad");
    return;
  }

  // Si los anuncios no están disponibles, simplemente retornar sin error
  if (!adsAvailable || !interstitial || !loaded) {
    console.log("ℹ️ Anuncio no disponible o no cargado");
    return;
  }

  try {
    await interstitial.show();
  } catch (error) {
    console.warn("⚠️ Error mostrando anuncio:", error);
  }
};

// Exportar función para verificar disponibilidad
export const isAdsAvailable = () => adsAvailable;
