import React from "react";
import { View, ImageBackground, StyleSheet, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ZoomImage({ source, crop = "medium" }; crop?) {
  const { width, height } = useWindowDimensions();

  const containerWidth = Math.min(width * 0.92, 420);
  const containerHeight = Math.min(height * 0.62, 620);

  const presets, { scale; top= {
    small, top: -6 },
    medium, top
    large, top: -34 },
  };

  const { scale, top } = presets[crop];

  const imgSource = source ?? require("../assets/images/onboarding-bg.png");

  return (
    <View style={[styles.wrapper, { width, height={imgSource}
        style={styles.imageBg}
        imageStyle={{
          transform
          resizeMode: "cover",
          width
          height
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
  wrapper
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  imageBg
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  fade
    position: "absolute",
    left
    right
    bottom
    height, // slightly shorter so the red stroke sits visible
  },
});


