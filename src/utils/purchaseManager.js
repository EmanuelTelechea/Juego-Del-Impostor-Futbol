import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as RNIap from "react-native-iap";

const PURCHASE_KEY = "remove_ads_purchased";
const PRODUCT_ID_ANDROID = "remove_ads"; // Debes crear este producto en Google Play Console
const PRODUCT_ID_IOS = "remove_ads"; // Debes crear este producto en App Store Connect

// Obtener el ID del producto según la plataforma
const getProductId = () => {
  return Platform.OS === "ios" ? PRODUCT_ID_IOS : PRODUCT_ID_ANDROID;
};

// Obtener todos los IDs de productos
const getProductIds = () => {
  return [PRODUCT_ID_ANDROID, PRODUCT_ID_IOS];
};

let isInitialized = false;
let availableProducts = [];
let purchaseUpdateSubscription = null;
let purchaseErrorSubscription = null;

// Inicializar el sistema de compras
export const initializePurchases = async () => {
  // Funcionalidad desactivada temporalmente
  return false;
  
  /* Código comentado - activar cuando se configure Google Play Console
  if (isInitialized) return true;

  try {
    // Verificar si las compras están disponibles
    const available = await RNIap.initConnection();
    if (!available) {
      console.warn("⚠️ Compras in-app no disponibles en este dispositivo");
      return false;
    }

    isInitialized = true;

    // Obtener productos disponibles
    const productIds = getProductIds();
    const products = await RNIap.getProducts({ skus: productIds });
    
    availableProducts = products;
    console.log("✅ Productos disponibles:", products);

    // Configurar listeners para compras
    purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(
      async (purchase) => {
        const productId = getProductId();
        if (purchase.productId === productId) {
          await handlePurchaseSuccess(purchase);
          // Finalizar la transacción
          try {
            await RNIap.finishTransaction({ purchase });
          } catch (error) {
            console.error("Error finalizando transacción:", error);
          }
        }
      }
    );

    purchaseErrorSubscription = RNIap.purchaseErrorListener((error) => {
      if (error.code === "E_USER_CANCELLED") {
        console.log("❌ Usuario canceló la compra");
      } else {
        console.warn("⚠️ Error en compra:", error.message);
      }
    });

    return true;
  } catch (error) {
    console.error("❌ Error inicializando compras:", error);
    return false;
  }
  */
};

// Manejar compra exitosa
const handlePurchaseSuccess = async (purchase) => {
  try {
    // Guardar que la compra fue realizada
    await AsyncStorage.setItem(PURCHASE_KEY, "true");
    console.log("✅ Compra completada y guardada");
  } catch (error) {
    console.error("❌ Error guardando compra:", error);
  }
};

// Verificar si ya se compró la versión sin anuncios
export const hasPurchasedRemoveAds = async () => {
  try {
    const purchased = await AsyncStorage.getItem(PURCHASE_KEY);
    return purchased === "true";
  } catch (error) {
    console.error("❌ Error verificando compra:", error);
    return false;
  }
};

// Obtener información del producto
export const getProductInfo = () => {
  if (availableProducts.length === 0) {
    return null;
  }
  const productId = getProductId();
  return availableProducts.find((p) => p.productId === productId) || availableProducts[0];
};

// Realizar la compra
export const purchaseRemoveAds = async () => {
  try {
    if (!isInitialized) {
      const initialized = await initializePurchases();
      if (!initialized) {
        throw new Error("No se pudo inicializar el sistema de compras");
      }
    }

    const productId = getProductId();
    const product = availableProducts.find((p) => p.productId === productId);

    if (!product) {
      throw new Error("Producto no disponible. Asegúrate de haber creado el producto en la tienda.");
    }

    // Iniciar la compra
    await RNIap.requestPurchase({ sku: productId });
    return true;
  } catch (error) {
    console.error("❌ Error en compra:", error);
    throw error;
  }
};

// Restaurar compras (útil cuando el usuario reinstala la app)
export const restorePurchases = async () => {
  try {
    if (!isInitialized) {
      const initialized = await initializePurchases();
      if (!initialized) {
        return false;
      }
    }

    // Obtener compras anteriores
    const purchases = await RNIap.getAvailablePurchases();
    const productId = getProductId();

    for (const purchase of purchases) {
      if (purchase.productId === productId) {
        await handlePurchaseSuccess(purchase);
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error("❌ Error restaurando compras:", error);
    return false;
  }
};

// Desconectar del servicio (llamar cuando la app se cierra)
export const disconnectPurchases = async () => {
  try {
    if (purchaseUpdateSubscription) {
      purchaseUpdateSubscription.remove();
      purchaseUpdateSubscription = null;
    }
    if (purchaseErrorSubscription) {
      purchaseErrorSubscription.remove();
      purchaseErrorSubscription = null;
    }
    if (isInitialized) {
      await RNIap.endConnection();
      isInitialized = false;
    }
  } catch (error) {
    console.error("❌ Error desconectando compras:", error);
  }
};
