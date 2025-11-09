// app/department.tsx
import React, { useEffect, useRef } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
} from "react-native";
import { Stack, useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");
const CARD_W = Math.min(width * 0.9, 380);
const CARD_H = Math.min(height * 0.95, 760);
const H_PADDING = 24; // card horizontal padding (used to align flush elements)
const BOX = 78;

export default function DepartmentPage() {
  const router = useRouter();

  const animOpacity = useRef(new Animated.Value(0)).current;
  const animTranslateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(animTranslateY, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleProceed = () => router.push({ pathname: "/next" });

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={[
            styles.card,
            {
              opacity: animOpacity,
              transform: [{ translateY: animTranslateY }],
            },
          ]}
        >
          {/* top decorations */}
          <View style={styles.topLeftBlack} />
          <View style={styles.topLeftRed} />
          <View style={styles.topRightCircle} />

          {/* header text */}
          <View style={styles.textSection}>
            <Text style={styles.hello}>Hello there !</Text>
            <Text style={styles.description}>
              Please choose a{"\n"}Department for your desired course
            </Text>
          </View>

          {/* bottom art (rotated square + flush red small square) */}
          <View style={styles.centerArtWrap}>
            <View style={styles.centerBlack} />
            <View style={styles.centerRed} />
          </View>

          {/* Proceed */}
          <TouchableOpacity style={styles.proceedBtn} onPress={handleProceed} activeOpacity={0.85}>
            <Text style={styles.proceedText}>Proceed</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f2f2f4",
  },
  card: {
    width: CARD_W,
    height: CARD_H,
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    paddingHorizontal: H_PADDING,
    paddingTop: 40,
    paddingBottom: 40,
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    alignSelf: "center",
  },

  // top decorations
  topLeftBlack: {
    position: "absolute",
    top: 80,
    left: -20,
    width: BOX - 1,
    height: BOX - 1,
    backgroundColor: "#000",
    zIndex: 1,
  },
  topLeftRed: {
    position: "absolute",
    top: 30,
    left: 20,
    width: BOX,
    height: BOX,
    backgroundColor: "#ff4d4d",
    zIndex: 2,
  },
  topRightCircle: {
    position: "absolute",
    top: 0,
    right: 0,
    width: BOX,
    height: BOX,
    backgroundColor: "#ff0000",
    borderBottomLeftRadius: BOX,
    zIndex: 1,
  },

  // header text area (left column)
  textSection: {
    marginTop: 250,
    marginLeft: 50,
    width: "70%",
  },
  hello: {
    // If you added Pacifico font, it will pick it up; else fallback will be bold
    fontFamily: "Pacifico_400Regular",
    fontSize: 26,
    fontWeight: "700", // make it visually stronger
    color: "#0b1113",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#222",
    lineHeight: 20,
  },

  // bottom art container (stretches full inner width of card)
  centerArtWrap: {
    position: "absolute",
    bottom: 110, // controls vertical placement above the button
    left: H_PADDING * -1, // shift container so absolute children can align relative to card
    right: H_PADDING * -1,
    alignItems: "flex-end", // align red square to right side
    justifyContent: "center",
    // NOTE: we use negative left/right to make 'right: 0' of child flush to card inner edge
  },

  // rotated black square (slightly left so red sits on right)
  centerBlack: {
    width: 120,
    height: 120,
    backgroundColor: "#000",
    transform: [{ rotate: "-25deg" }],
    position: "absolute",
    left: (CARD_W / 2) - 120, // keep it visually centered-ish (best-effort)
    bottom: 20,
    zIndex: 1,
  },

  // small red square flush to inner right edge
  centerRed: {
    width: 64,
    height: 64,
    backgroundColor: "#ff5959",
    position: "absolute",
    right: H_PADDING, // flush to inner right edge (padding)
    bottom: 20, // overlap slightly above the button
    zIndex: 2,
  },

  // Proceed button
  proceedBtn: {
    position: "absolute",
    bottom: 36,
    alignSelf: "center",
    width: "78%",
    height: 48,
    borderRadius: 28,
    backgroundColor: "#161b1d",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 6,
  },
  proceedText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
