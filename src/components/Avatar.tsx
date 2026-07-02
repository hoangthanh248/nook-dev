import React from "react";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { NookUser } from "@/types";
import { fonts, palette } from "@/constants/theme";

interface AvatarProps {
  user: Pick<NookUser, "displayName" | "avatar"> | null;
  size?: number;
  online?: boolean;
  ring?: boolean;
}

/**
 * Renders a user's photo when present, otherwise a solid moss circle —
 * matching the plain green placeholder circles used for every avatar in
 * the reference screens (none of the mockups show real photos in avatar
 * slots, so this is the expected default state, not a fallback edge case).
 */
export function Avatar({ user, size = 48, online = false, ring = false }: AvatarProps) {
  const bg = user?.avatar?.placeholderColor ?? palette.moss700;

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bg,
          },
          ring && { borderWidth: 3, borderColor: palette.moss700 },
        ]}
      >
        {user?.avatar?.secureUrl && !user.avatar.secureUrl.startsWith("data:placeholder") ? (
          <Image source={{ uri: user.avatar.secureUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
        ) : null}
      </View>
      {online && (
        <View
          style={[
            styles.onlineDot,
            {
              width: size * 0.28,
              height: size * 0.28,
              borderRadius: (size * 0.28) / 2,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  initials: {
    color: palette.white,
    fontFamily: fonts.bodyBold,
  },
  onlineDot: {
    position: "absolute",
    backgroundColor: palette.online,
    borderWidth: 2,
    borderColor: palette.white,
  },
});
