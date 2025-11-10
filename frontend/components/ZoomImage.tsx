import React from "react";
import { View, ImageBackground, StyleSheet, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type Crop = "small" | "medium" | "large";

export default function ZoomImage({ source, crop = "medium" }: { source?: any; crop?: Crop }) {
  const { width, height } = useWindowDimensions();

  const containerWidth = Math.min(width * 0.92, 420);
  const containerHeight = Math.min(height * 0.62, 620);

  const presets: Record<Crop, { scale: number; top: number }> = {
    small: { scale: 1.15, top: -6 },
    medium: { scale: 1.37, top: 215 },
    large: { scale: 1.55, top: -34 },
  };

  const { scale, top } = presets[crop];

  const imgSource = source ?? require("../assets/images/onboarding-bg.png");

  return (
    <View style={[styles.wrapper, { width: containerWidth, height: containerHeight }]}>
      <ImageBackground
        source={imgSource}
        style={styles.imageBg}
        imageStyle={{
          transform: [{ scale }],
          top,
          resizeMode: "cover",
          width: containerWidth,
          height: containerHeight,
        }}
      >
        <LinearGradient
          colors={["rgba(255,255,255,0)", "rgba(255,255,255,0.55)", "rgba(255,255,255,1)"]}
          style={styles.fade}
          start={[0.5, 0]}
          end={[0.5, 1]}
        />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  imageBg: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 160, // slightly shorter so the red stroke sits visible
  },
});
