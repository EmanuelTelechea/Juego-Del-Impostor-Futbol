import { LuckiestGuy_400Regular, useFonts } from "@expo-google-fonts/luckiest-guy";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { GameContext } from "../context/GameContext";

// Sound helpers
import { playMusic, playSound, setSoundEnabled as setSMEnabled } from "../utils/soundManager";
// Funcionalidad de compras desactivada temporalmente
// import {
//   hasPurchasedRemoveAds,
//   purchaseRemoveAds,
//   restorePurchases,
//   getProductInfo,
// } from "../utils/purchaseManager";

// Funciones mock para evitar errores
const hasPurchasedRemoveAds = async () => false;
const purchaseRemoveAds = async () => { throw new Error("Funcionalidad desactivada"); };
const restorePurchases = async () => false;
const getProductInfo = () => null;

export default function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({ LuckiestGuy_400Regular });
  const { soundEnabled, setSoundEnabled } = useContext(GameContext);
  // Funcionalidad de compras desactivada temporalmente
  const [adsRemoved] = useState(false);
  const [isPurchasing] = useState(false);
  // const [productInfo, setProductInfo] = useState(null);

  useEffect(() => {
    playMusic(
      "menu",
      require("../assets/music/menu.mp3"),
      0.35
    );

    // Funcionalidad de compras desactivada temporalmente
    // checkPurchaseStatus();
    // loadProductInfo();
  }, []);

  // Funcionalidad de compras desactivada temporalmente
  // const checkPurchaseStatus = async () => {
  //   const purchased = await hasPurchasedRemoveAds();
  //   setAdsRemoved(purchased);
  // };

  // const loadProductInfo = async () => {
  //   const product = getProductInfo();
  //   setProductInfo(product);
  // };

  // Funcionalidad de compras desactivada temporalmente
  // const handlePurchase = async () => {
  //   try {
  //     setIsPurchasing(true);
  //     playSound("click");
  //     
  //     await purchaseRemoveAds();
  //     
  //     Alert.alert(
  //       "¡Compra Exitosa! 🎉",
  //       "Ya no verás anuncios en la aplicación. ¡Disfruta del juego sin interrupciones!",
  //       [{ text: "¡Genial!", onPress: () => setAdsRemoved(true) }]
  //     );
  //   } catch (error) {
  //     console.error("Error en compra:", error);
  //     Alert.alert(
  //       "Error en la Compra",
  //       error.message || "No se pudo completar la compra. Por favor, intenta de nuevo.",
  //       [{ text: "OK" }]
  //     );
  //   } finally {
  //     setIsPurchasing(false);
  //   }
  // };

  // const handleRestore = async () => {
  //   try {
  //     setIsPurchasing(true);
  //     playSound("click");
  //     
  //     const restored = await restorePurchases();
  //     
  //     if (restored) {
  //       Alert.alert(
  //         "Compras Restauradas ✅",
  //         "Se restauraron tus compras anteriores. Ya no verás anuncios.",
  //         [{ text: "OK", onPress: () => setAdsRemoved(true) }]
  //       );
  //     } else {
  //       Alert.alert(
  //         "Sin Compras",
  //         "No se encontraron compras anteriores para restaurar.",
  //         [{ text: "OK" }]
  //       );
  //     }
  //   } catch (error) {
  //     console.error("Error restaurando:", error);
  //     Alert.alert(
  //       "Error",
  //       "No se pudieron restaurar las compras. Intenta de nuevo más tarde.",
  //       [{ text: "OK" }]
  //     );
  //   } finally {
  //     setIsPurchasing(false);
  //   }
  // };
  
  // ⬇️ recién ahora el return condicional
  if (!fontsLoaded) {
    return <ActivityIndicator size="large" color="#FFF" />;
  }

  return (
    <LinearGradient
      colors={["#66BB6A", "#2E7D32", "#1B5E20"]}
      style={styles.container}
    >
      <View style={styles.topButtons}>
        <TouchableOpacity
          style={styles.soundButton}
          onPress={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            setSMEnabled(next);
            if (next) playSound("click");
          }}
        >
          <Ionicons
            name={soundEnabled ? "volume-high" : "volume-mute"}
            size={40}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        {/* Botón de quitar anuncios desactivado temporalmente */}
        {/* {!adsRemoved && (
          <TouchableOpacity
            style={styles.removeAdsButton}
            onPress={handlePurchase}
            disabled={isPurchasing}
          >
            <Ionicons
              name="close-circle"
              size={40}
              color="#FFD700"
            />
          </TouchableOpacity>
        )} */}
      </View>

      <Image source={require("../../assets/images/splash-removebg-preview.png")} style={{ width: 450, height: 250, marginBottom: 50 }} />

      <View style={styles.menuBox}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FFFFFF" }]}
          onPress={() => {
            playSound("click");
            navigation.navigate("OfflineSetup");
          }}
        >
          <Text style={[styles.buttonText, { color: "#1B5E20" }]}>
            JUGAR PARTIDO
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FFEB3B" }]}
          onPress={() => {
            playSound("click");
            navigation.navigate("Rules");
          }}
        >
          <Text style={[styles.buttonText, { color: "#1B263B" }]}>
            REGLAMENTO
          </Text>
        </TouchableOpacity>

        {/* Funcionalidad de compras desactivada temporalmente */}
        {/* {!adsRemoved && (
          <>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#FFD700" }]}
              onPress={handlePurchase}
              disabled={isPurchasing}
            >
              <View style={styles.purchaseButtonContent}>
                <Ionicons name="star" size={24} color="#1B263B" />
                <Text style={[styles.buttonText, { color: "#1B263B", marginLeft: 8 }]}>
                  {isPurchasing ? "PROCESANDO..." : "QUITAR ANUNCIOS"}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.restoreButton}
              onPress={handleRestore}
              disabled={isPurchasing}
            >
              <Text style={styles.restoreButtonText}>
                Restaurar Compras
              </Text>
            </TouchableOpacity>
          </>
        )}

        {adsRemoved && (
          <View style={styles.premiumBadge}>
            <Ionicons name="checkmark-circle" size={24} color="#FFD700" />
            <Text style={styles.premiumText}>Versión Premium</Text>
          </View>
        )} */}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  title: {
    fontSize: 45,
    color: "#f5d109ff", // Blanco para resaltar sobre el césped
    marginBottom: 40,
    fontFamily: "LuckiestGuy_400Regular",
    textAlign: "center",
    paddingHorizontal: 10,
    textShadowColor: "rgba(0,0,0,0.6)", // Sombra para profundidad
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 5,
  },
  menuBox: {
    width: "90%",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Fondo oscuro semi-transparente
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: "#FFFFFF", // Borde blanco (Líneas de cal)
    shadowColor: "#000",
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 15,
  },
  button: {
    width: "100%",
    paddingVertical: 18,
    borderRadius: 20, // Más redondeados, estilo deportivo
    alignItems: "center",
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.1)" // Sutil borde para definición
  },
  buttonText: {
    fontSize: 24, // Ligeramente más grande
    fontFamily: "LuckiestGuy_400Regular",
    textAlign: "center",
    textTransform: "uppercase" // Fuerza mayúsculas
  },
  topButtons: {
    position: "absolute",
    top: 40,
    right: 20,
    flexDirection: "row",
    gap: 10,
    zIndex: 10,
  },
  soundButton: {
    width: 55,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
  },
  removeAdsButton: {
    width: 55,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 27.5,
  },
  purchaseButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  restoreButton: {
    marginTop: 10,
    paddingVertical: 10,
  },
  restoreButtonText: {
    fontSize: 14,
    color: "#FFFFFF",
    textAlign: "center",
    textDecorationLine: "underline",
    fontFamily: "LuckiestGuy_400Regular",
  },
  premiumBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "rgba(255, 215, 0, 0.2)",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FFD700",
  },
  premiumText: {
    fontSize: 18,
    color: "#FFD700",
    fontFamily: "LuckiestGuy_400Regular",
    marginLeft: 8,
  },
});
