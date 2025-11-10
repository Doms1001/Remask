// app/fillupPage.tsx
import React, { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase";
import { useRouter } from "expo-router";

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Animated,
  Easing,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Stack } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function FillupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [saving, setSaving] = useState(false);

  const router = useRouter();

  // animation: fade + slide in from right
  const animOpacity = useRef(new Animated.Value(0)).current;
  const animTranslateX = useRef(new Animated.Value(60)).current;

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

  const validate = () => {
    if (!name.trim()) {
      Alert.alert("Validation", "Please enter your name.");
      return false;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      Alert.alert("Validation", "Please enter a valid email address.");
      return false;
    }
    if (!gender.trim()) {
      Alert.alert("Validation", "Please enter your gender (or 'Other').");
      return false;
    }
    return true;
  };

  const onProceed = async () => {
    if (saving) return;
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        gender: gender.trim(),
      };

      // insert into supabase table "submissions"
      const { data, error } = await supabase
        .from("submissions")
        .insert([payload])
        .select("id, created_at")
        .single();

      if (error) {
        console.error("Supabase insert error:", error);
        Alert.alert("Error", error.message || "Could not save. Try again.");
        return;
      }

      // success
      Alert.alert("Success", "Your information has been saved.");

      // Prepare values to pass to department screen
      const savedId = data?.id ?? "";
      const savedName = payload.name;
      const savedEmail = payload.email;

      // Use expo-router object form (robust)
      router.push({
        pathname: "/department",
        params: {
          name: savedName,
          email: savedEmail,
          id: String(savedId),
        },
      });

      // clear fields (optional)
      setName("");
      setEmail("");
      setGender("");

      console.log("Inserted submission id:", data?.id);
    } catch (err) {
      console.error("Unexpected error:", err);
      Alert.alert("Error", "Network / unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View
              style={[
                styles.card,
                {
                  opacity: animOpacity,
                  transform: [{ translateX: animTranslateX }],
                },
              ]}
            >
              {/* 🎨 TOP DECORATIONS */}
              <View style={styles.topLeftBlack} />
              <View style={styles.topLeftRed} />
              <View style={styles.topRightCircle} />

              {/* 🧾 FORM */}
              <View style={styles.form}>
                <Text style={styles.label}>Name:</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your name"
                  style={styles.input}
                />

                <Text style={styles.label}>Email:</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  style={styles.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Text style={styles.label}>Gender</Text>
                <TextInput
                  value={gender}
                  onChangeText={setGender}
                  placeholder="Male / Female / Other"
                  style={[styles.input, styles.genderInput]}
                />
              </View>

              {/* 🎨 BOTTOM DECORATIONS */}
              <View style={styles.bottomRightBlack} />
              <View style={styles.bottomRightRed} />

              {/* 🚀 BUTTON */}
              <TouchableOpacity
                style={[styles.proceedBtn, saving && { opacity: 0.85 }]}
                onPress={onProceed}
                disabled={saving}
                activeOpacity={0.85}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.proceedText}>Proceed</Text>
                )}
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const BOX = 80; // consistent square size
const SAFE_BG = "#f2f2f4";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: SAFE_BG,
  },
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  card: {
    width: Math.min(width * 0.9, 380),
    height: Math.min(height * 0.95, 760),
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  // 🟥🎨 Decorations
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
  bottomRightBlack: {
    position: "absolute",
    bottom: 30,
    right: 1,
    width: BOX - 1,
    height: BOX - 1,
    backgroundColor: "#000",
    zIndex: 1,
  },
  bottomRightRed: {
    position: "absolute",
    bottom: 60,
    right: 30,
    width: BOX - 1,
    height: BOX - 1,
    backgroundColor: "#ff4d4d",
    zIndex: 2,
  },

  // 🧾 Form fields
  form: {
    marginTop: 180,
    gap: 12,
  },
  label: {
    fontSize: 16,
    color: "#000",
    fontWeight: "600",
  },
  input: {
    height: 42,
    backgroundColor: "#e8e8e8",
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  genderInput: {
    width: "45%",
  },

  // 🚀 Proceed button
  proceedBtn: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    width: "80%",
    backgroundColor: "#1b2123",
    borderRadius: 26,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
  },
  proceedText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
