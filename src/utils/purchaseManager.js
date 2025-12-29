
const PURCHASE_KEY = "remove_ads_purchased";

// POR AHORA SIEMPRE FALSE
export const hasPurchasedRemoveAds = async () => {
  return false;
};

// Stub (no hace nada)
export const purchaseRemoveAds = async () => {
  throw new Error("Compras deshabilitadas en esta versión");
};

export const initializePurchases = async () => false;
export const restorePurchases = async () => false;
export const disconnectPurchases = async () => {};
