import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { BackArrowIcon } from "./icons";
import { Logo } from "./Logo";
import { fonts, palette, spacing } from "@/constants/theme";

interface ScreenHeaderProps {
  /** When provided, shows this text instead of the Nook wordmark (e.g. "Cài đặt", "Trang cá nhân"). */
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
  rightSlot?: React.ReactNode;
  progress?: { step: number; of: number };
}

/**
 * The recurring top bar: back arrow on the left, either the Nook wordmark
 * or a screen title centered, and an optional right-side slot (share icon,
 * checkmark, or a step counter + progress bar for the two-step auth flows).
 */
export function ScreenHeader({ title, onBack, showBack = true, rightSlot, progress }: ScreenHeaderProps) {
  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
  };

  if (progress) {
    return (
      <View style={styles.progressRow}>
        <Pressable onPress={handleBack} hitSlop={12}>
          <BackArrowIcon color={palette.ink} />
        </Pressable>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${(progress.step / progress.of) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>
          {progress.step}/{progress.of}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack && (
          <Pressable onPress={handleBack} hitSlop={12}>
            <BackArrowIcon color={palette.ink} />
          </Pressable>
        )}
      </View>
      <View style={styles.center}>
        {title ? <Text style={styles.title}>{title}</Text> : <Logo size={28} />}
      </View>
      <View style={[styles.side, styles.sideRight]}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  side: { width: 40, alignItems: "flex-start", justifyContent: "center" },
  sideRight: { alignItems: "flex-end" },
  center: { flex: 1, alignItems: "center" },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: palette.ink,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.sage200,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: palette.moss700,
    borderRadius: 4,
  },
  progressLabel: {
    fontFamily: fonts.bodySemibold,
    fontSize: 14,
    color: palette.moss600,
    width: 30,
    textAlign: "right",
  },
});
