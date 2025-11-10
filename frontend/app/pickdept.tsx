// app/pickdept.tsx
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
import { useRouter, Stack } from "expo-router";

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(width * 0.92, 360);
const CARD_HEIGHT = 130;
const BORDER_RADIUS = 20;

type DeptItem = {
  key: string;
  title: string;
  colors: string[]; // explicit type for colors
};

const DEPARTMENTS: DeptItem[] = [
  { key: "COA", title: "College of Accountancy", colors: ["#8FBF00", "#5f7700"] },
  { key: "CCS", title: "College of Computer Studies", colors: ["#ff3b3b", "#990000"] },
  { key: "CBA", title: "College of Business Administration", colors: ["#ffbf00", "#b07b00"] },
  { key: "CCJ", title: "College of Criminal Justice", colors: ["#7f7f7f", "#444"] },
  { key: "COE", title: "College of Engineering", colors: ["#ff8800", "#b05f00"] },
  { key: "CAS", title: "College of Arts and Science", colors: ["#7b0080", "#3d0040"] },
];

export default function PickDept() {
  const router = useRouter();

  const handleSelect = (deptKey: string) => {
    router.push({
      pathname: "../next",
      params: { dept: deptKey },
    });
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.topLeftBlack} />
        <View style={styles.topLeftRed} />
        <View style={styles.topRightCircle} />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {DEPARTMENTS.map(({ key, title, colors }) => (
            <Pressable
              key={key}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.94, transform: [{ scale: 0.99 }] }]}
              onPress={() => handleSelect(key)}
            >
              <LinearGradient
                colors={colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.colorBlock}
              />

              <View style={styles.textWrap}>
                <Text style={styles.acronym}>{key}</Text>
                <Text style={styles.title}>{title}</Text>
              </View>
            </Pressable>
          ))}

          <View style={{ height: 50 }} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f2f2f4",
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    marginTop: 100,
    alignItems: "center",
    paddingBottom: 30,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: BORDER_RADIUS,
    backgroundColor: "#fff",
    overflow: "hidden",
    marginVertical: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    flexDirection: "row",
    alignItems: "center",
  },
  colorBlock: {
    width: 120,
    height: "100%",
    borderTopLeftRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
  },
  textWrap: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  acronym: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
    marginBottom: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    lineHeight: 20,
  },

  // Decorations
  topLeftBlack: {
    position: "absolute",
    top: 80,
    left: -18,
    width: 78,
    height: 78,
    backgroundColor: "#000",
    zIndex: 1,
  },
  topLeftRed: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 78,
    height: 78,
    backgroundColor: "#ff4d4d",
    zIndex: 2,
  },
  topRightCircle: {
    position: "absolute",
    top: -6,
    right: -12,
    width: 78,
    height: 78,
    backgroundColor: "#ff0000",
    borderBottomLeftRadius: 78,
    zIndex: 1,
  },
});
