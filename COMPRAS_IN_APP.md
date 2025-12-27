# Configuración de Compras In-App - Quitar Anuncios

Este documento explica cómo configurar el sistema de compras in-app para la funcionalidad de "Quitar Anuncios".

## 📋 Requisitos Previos

1. La app debe estar publicada o en modo de prueba en Google Play Console (Android) o App Store Connect (iOS)
2. Debes tener acceso de administrador a las cuentas de desarrollador
3. Se utiliza `react-native-iap` para manejar las compras in-app

## 🤖 Android - Google Play Console

### Paso 1: Crear el Producto

1. Ve a [Google Play Console](https://play.google.com/console)
2. Selecciona tu aplicación
3. Ve a **Monetización** > **Productos** > **Compras dentro de la app**
4. Haz clic en **Crear producto**
5. Configura el producto:
   - **ID del producto**: `remove_ads` (debe coincidir exactamente)
   - **Nombre**: "Quitar Anuncios" o similar
   - **Descripción**: "Elimina todos los anuncios de la aplicación"
   - **Tipo**: Selecciona **Producto consumible** o **Producto no consumible** (recomendado: no consumible)
   - **Precio**: Establece el precio que desees

### Paso 2: Activar el Producto

1. Una vez creado, asegúrate de que el producto esté **Activo**
2. Guarda los cambios

### Paso 3: Probar la Compra

1. Crea una cuenta de prueba en Google Play Console
2. Agrega la cuenta de prueba a tu dispositivo Android
3. La compra será gratuita durante las pruebas

## 🍎 iOS - App Store Connect

### Paso 1: Crear el Producto

1. Ve a [App Store Connect](https://appstoreconnect.apple.com)
2. Selecciona tu aplicación
3. Ve a **Funciones** > **Compras dentro de la app**
4. Haz clic en el botón **+** para crear un nuevo producto
5. Selecciona **Consumible** o **No Consumible** (recomendado: No Consumible)
6. Configura el producto:
   - **ID de referencia del producto**: `remove_ads` (debe coincidir exactamente)
   - **Nombre**: "Quitar Anuncios"
   - **Descripción**: "Elimina todos los anuncios de la aplicación"
   - **Precio**: Selecciona el precio que desees

### Paso 2: Enviar para Revisión

1. Completa toda la información del producto
2. Guarda y envía para revisión (si es necesario)

### Paso 3: Probar la Compra

1. Usa una cuenta de prueba de Sandbox en App Store Connect
2. Inicia sesión con esa cuenta en tu dispositivo iOS
3. Las compras serán simuladas durante las pruebas

## 🔧 Configuración en el Código

El código ya está configurado para usar el ID de producto `remove_ads`. Si necesitas cambiarlo:

1. Edita `src/utils/purchaseManager.js`
2. Cambia las constantes:

   ```javascript
   const PRODUCT_ID_ANDROID = "tu_nuevo_id";
   const PRODUCT_ID_IOS = "tu_nuevo_id";
   ```

## ✅ Verificación

Una vez configurado:

1. Instala la app en un dispositivo real (no funciona en emuladores)
2. Ve a la pantalla de inicio
3. Deberías ver el botón "QUITAR ANUNCIOS"
4. Al hacer clic, se abrirá el diálogo de compra de la tienda
5. Después de comprar, los anuncios no aparecerán más

## 🔄 Restaurar Compras

Los usuarios pueden restaurar sus compras si:

- Reinstalan la app
- Cambian de dispositivo
- Perdieron acceso a su cuenta

El botón "Restaurar Compras" está disponible en la pantalla de inicio.

## ⚠️ Notas Importantes

1. **Producto No Consumible**: Recomendado para "Quitar Anuncios" ya que es una compra única permanente
2. **Testing**: Las compras solo funcionan en dispositivos reales, no en emuladores
3. **Revisión**: Apple puede requerir revisión de productos no consumibles
4. **Precios**: Puedes cambiar los precios en cualquier momento desde las consolas

## 🐛 Solución de Problemas

### El botón no aparece

- Verifica que `expo-in-app-purchases` esté instalado: `npm install expo-in-app-purchases`
- Asegúrate de que la app esté en modo de producción o prueba

### Error al comprar

- Verifica que el ID del producto coincida exactamente
- Asegúrate de estar usando una cuenta de prueba válida
- Revisa los logs de la consola para más detalles

### Las compras no se restauran

- Verifica que el usuario esté usando la misma cuenta de la tienda
- Asegúrate de que el producto esté activo en la consola
