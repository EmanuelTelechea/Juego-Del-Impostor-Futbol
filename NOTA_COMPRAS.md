# ⚠️ Funcionalidad de Compras In-App - Desactivada Temporalmente

## Estado Actual

La funcionalidad de compras in-app para "Quitar Anuncios" ha sido **desactivada temporalmente** porque requiere:

- **Google Play Console**: Registro de $25 USD (pago único)
- **App Store Connect**: Cuenta de desarrollador de $99 USD/año

## Código Preparado

Todo el código necesario está implementado y comentado, listo para activarse cuando se configuren las cuentas de desarrollador:

- ✅ `src/utils/purchaseManager.js` - Sistema completo de compras
- ✅ `src/screens/HomeScreen.js` - UI de compra (comentada)
- ✅ `src/ads/interstitialManager.js` - Verificación de compras (siempre muestra anuncios por ahora)

## Cómo Activar en el Futuro

1. **Descomentar en `App.js`**:
   ```javascript
   import { initializePurchases } from "./src/utils/purchaseManager";
   // Y en useEffect:
   initializePurchases();
   ```

2. **Descomentar en `src/screens/HomeScreen.js`**:
   - Imports de purchaseManager
   - Funciones checkPurchaseStatus, loadProductInfo, handlePurchase, handleRestore
   - Botones de UI relacionados

3. **Descomentar en `src/utils/purchaseManager.js`**:
   - Todo el código dentro de `initializePurchases()`

4. **Configurar productos en las tiendas**:
   - Ver `COMPRAS_IN_APP.md` para instrucciones detalladas

## Estado Actual de Anuncios

Los anuncios **se muestran normalmente** en la aplicación. La verificación de compras siempre retorna `false`, por lo que no hay problemas de rendimiento.

## Nota

El paquete `react-native-iap` está instalado pero no se usa actualmente. Puedes mantenerlo o removerlo según prefieras.

