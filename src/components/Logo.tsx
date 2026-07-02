import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { fonts, palette } from "@/constants/theme";

interface LogoProps {
  size?: number;
  color?: string;
}

/**
 * Text-based recreation of the "Nook" wordmark — bold rounded lettering
 * with a smile curve under the "oo", matching the reference logo closely
 * enough for a working app without depending on a shipped brand asset.
 * The smile is drawn as a thin bottom-border arc under the middle glyphs.
 */
export function Logo({ size = 32, color = palette.moss700 }: LogoProps) {
  return (
    <View style={styles.wrap}>
      <Text style={[styles.word, { fontSize: size, color, fontFamily: fonts.bodyBold }]}>Nook</Text>
      <View
        style={[
          styles.smile,
          {
            borderColor: color,
            width: size * 0.62,
            height: size * 0.4,
            borderRadius: size,
            left: size * 0.62,
            top: size * 0.72,
            borderWidth: Math.max(2, size * 0.09),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "relative", alignItems: "center", justifyContent: "center" },
  word: { letterSpacing: -0.5 },
  smile: {
    position: "absolute",
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    transform: [{ rotate: "180deg" }],
  },
});
