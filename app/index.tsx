import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  ActivityIndicator,
  Animated,
  Easing,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, useRouter } from "expo-router";
import ZoomImage from "../components/ZoomImage";

import { useFonts as usePacifico, Pacifico_400Regular } from "@expo-google-fonts/pacifico";
import {
  useFonts as useLato,
  Lato_400Regular,
  Lato_700Bold,
  Lato_900Black,
} from "@expo-google-fonts/lato";

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [pLoaded] = usePacifico({ Pacifico_400Regular });
  const [lLoaded] = useLato({ Lato_400Regular, Lato_700Bold, Lato_900Black });
  const fontsLoaded = pLoaded && lLoaded;

  // animation refs
  const animOpacity = useRef(new Animated.Value(0)).current;
  const animTranslateX = useRef(new Animated.Value(40)).current; // ← horizontal

  const [isAnimating, setIsAnimating] = useState(false);

  const cropPreset: "small" | "medium" | "large" = "medium";

  // animate "in" (fade + slide in from right)
  useEffect(() => {
    Animated.parallel([
      Animated.timing(animOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(animTranslateX, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={[styles.safe, { paddingTop: insets.top }]}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" />
        </View>
      </SafeAreaView>
    );
  }

  // handle press: slide left + fade out, then navigate
  const handleGetStarted = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    Animated.parallel([
      Animated.timing(animOpacity, {
        toValue: 0,
        duration: 400,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(animTranslateX, {
        toValue: -60, // slide left
        duration: 400,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) router.push("../fillupPage");
    });
  };

  const buttonDisabled = !fontsLoaded || isAnimating;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={[styles.safe, { paddingTop: insets.top }]}>
        <View style={styles.container}>
          <Animated.View
            style={[
              styles.card,
              {
                opacity: animOpacity,
                transform: [{ translateX: animTranslateX }],
              },
            ]}
          >
            <ZoomImage crop={cropPreset} />

            <View style={styles.content}>
              <Text style={styles.trimexLine}>Trimex Learning Experience...</Text>
              <Text style={styles.worthIt}>Worth It</Text>

              <Text style={styles.subtitle}>"Unlocking knowledge, shaping the future"</Text>

              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  buttonDisabled && styles.buttonDisabled,
                  pressed && !buttonDisabled ? styles.buttonPressed : null,
                ]}
                onPress={handleGetStarted}
                disabled={buttonDisabled}
              >
                {isAnimating ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Get Started</Text>
                )}
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </SafeAreaView>
    </>
  );
}

const CARD_WIDTH = Math.min(SCREEN_W * 0.92, 420);
const CARD_HEIGHT = Math.min(SCREEN_H * 0.86, 900);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f2f2f4" },
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 12 },

  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },

  content: {
    width: "100%",
    paddingHorizontal: 26,
    paddingTop: 6,
    paddingBottom: 28,
    alignItems: "flex-start",
    marginTop: -20,
  },

  trimexLine: {
    fontSize: 20,
    color: "#FF423D",
    fontFamily: "Pacifico_400Regular",
    lineHeight: 24,
    marginBottom: -6,
    alignSelf: "flex-start",
    marginLeft: 28,
  },

  worthIt: {
    fontSize: 42,
    color: "#FF423D",
    fontFamily: "Pacifico_400Regular",
    lineHeight: 44,
    marginBottom: 6,
    alignSelf: "flex-start",
    marginLeft: 40,
    marginTop: 4,
  },

  subtitle: {
    fontSize: 13,
    color: "#7a7a7a",
    textAlign: "center",
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 26,
    fontFamily: "Lato_400Regular",
    textDecorationLine: "underline",
    textDecorationColor: "rgba(120,120,120,0.35)",
  },

  button: {
    backgroundColor: "#0b1113",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 26,
    minWidth: 160,
    alignSelf: "center",
    alignItems: "center",
    marginTop: 16,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    fontFamily: "Lato_900Black",
  },
  loadingWrap: { flex: 1, justifyContent: "center", alignItems: "center" },
});
