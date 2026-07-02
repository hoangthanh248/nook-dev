import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { fonts, palette, spacing } from "@/constants/theme";

// A leafy full-bleed backdrop stands in for the reference's macro floral
// photo — same mossy, botanical mood, sourced as a static remote image
// since bundling a large photographic asset isn't practical for a code
// hand-off. Swap `uri` for a bundled require(...) once real brand
// photography is available.
const BACKDROP_URI =
  "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?q=80&w=1200&auto=format&fit=crop";

export default function WelcomeScreen() {
  return (
    <ImageBackground source={{ uri: BACKDROP_URI }} style={styles.bg} resizeMode="cover">
      <LinearGradient colors={["rgba(20,30,12,0.25)", "rgba(15,22,9,0.78)"]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.wordmark}>Nook</Text>
          <View style={styles.smile} />
        </View>

        <View style={styles.footer}>
          <Button
            label="Bắt đầu"
            showArrow
            onPress={() => router.push("/(auth)/register")}
            style={styles.cta}
          />
          <Text style={styles.loginHint} onPress={() => router.push("/(auth)/login")}>
            Đã có tài khoản? <Text style={styles.loginHintStrong}>Đăng nhập</Text>
          </Text>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: palette.moss900 },
  safe: { flex: 1, justifyContent: "space-between" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  wordmark: {
    fontFamily: fonts.bodyBold,
    fontSize: 72,
    color: palette.sage400,
    letterSpacing: -1,
  },
  smile: {
    width: 46,
    height: 26,
    borderRadius: 40,
    borderWidth: 7,
    borderColor: palette.sage400,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    marginTop: -6,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    alignItems: "center",
  },
  cta: { width: "100%" },
  loginHint: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
  },
  loginHintStrong: {
    fontFamily: fonts.bodyBold,
    color: palette.white,
  },
});
