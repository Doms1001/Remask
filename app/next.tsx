// app/next.tsx
import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";

const { width } = Dimensions.get("window");
const CONTENT_WIDTH = Math.min(width * 0.92, 360);
const CARD_HEIGHT = 140;
const CARD_RADIUS = 18;

const DEPARTMENTS = [
  { key: "COA", title: "College of Accountancy", colors: ["#8FBF00", "#5f7700"] },
  { key: "CCS", title: "College of Computer Studies", colors: ["#d70000", "#8b0000"] },
  { key: "CBA", title: "College of Business Administration", colors: ["#d99b00", "#8b6000"] },
  { key: "CCJ", title: "College of Criminal Justice", colors: ["#8b8b8b", "#3a3a3a"] },
];

export default function NextScreen() {
  const renderCard = (item: typeof DEPARTMENTS[0]) => (
    <Pressable
      key={item.key}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => {
        /* optionally do something on card tap */
      }}
    >
      <LinearGradient
        colors={item.colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.leftGradient}
      />
      <LinearGradient
        colors={["rgba(0,0,0,0.0)", "rgba(255,255,255,0.9)"]}
        start={{ x: 0, y: 0.3 }}
        end={{ x: 1, y: 0.3 }}
        style={styles.rightFade}
      />
      <View style={styles.cardTextWrap}>
        <Text style={styles.cardAcronym}>{item.key}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: "Departments" }} />
      <SafeAreaView style={styles.safe}>
        {/* Safe fallback background (no external asset required) */}
        <View style={styles.bg}>
          <View style={styles.topLeftDecor} />
          <View style={styles.topRedDecor} />
          <View style={styles.topRightCircle} />

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.stack}>{DEPARTMENTS.map(renderCard)}</View>
            <View style={{ height: 48 }} />
          </ScrollView>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f6f7" },
  bg: { flex: 1, paddingHorizontal: 12, paddingTop: 22, alignItems: "center" },
  content: { alignItems: "center", paddingBottom: 40 },
  stack: { width: CONTENT_WIDTH },
  card: {
    height: CARD_HEIGHT,
    borderRadius: CARD_RADIUS,
    backgroundColor: "#fff",
    marginBottom: 18,
    overflow: "hidden",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardPressed: { opacity: 0.95, transform: [{ scale: 0.997 }] },
  leftGradient: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 160,
    borderTopLeftRadius: CARD_RADIUS,
    borderBottomLeftRadius: CARD_RADIUS,
  },
  rightFade: {
    position: "absolute",
    right: -20,
    top: 0,
    bottom: 0,
    width: 180,
    borderTopRightRadius: CARD_RADIUS,
    borderBottomRightRadius: CARD_RADIUS,
  },
  cardTextWrap: { marginLeft: 22, paddingRight: 12, justifyContent: "center", height: "100%" },
  cardAcronym: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
    textShadowColor: "rgba(0,0,0,0.28)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  cardTitle: { color: "#fff", fontSize: 13, fontWeight: "600", opacity: 0.95 },
  topLeftDecor: { position: "absolute", top: 24, left: 6, width: 86, height: 86, backgroundColor: "#4a4846", zIndex: 2 },
  topRedDecor: { position: "absolute", top: 14, left: 86, width: 86, height: 86, backgroundColor: "#ff4d4d", zIndex: 3 },
  topRightCircle: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 86,
    height: 86,
    backgroundColor: "#ff0000",
    borderBottomLeftRadius: 86,
    zIndex: 1,
  },
});
