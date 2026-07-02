import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import * as Haptics from "expo-haptics";
import { ArrowRightIcon } from "./icons";
import { fonts, palette, radii, shadow, spacing } from "@/constants/theme";

type Variant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps {
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: Variant;
  showArrow?: boolean;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

/**
 * The single pill button used everywhere: "Tiếp tục", "Bắt đầu", "Chỉnh sửa",
 * "+ Thêm bạn bè". Every screen in the reference set uses the same rounded,
 * high-contrast pill — variants only change fill/border, never shape.
 */
export function Button({
  label,
  onPress,
  variant = "primary",
  showArrow = false,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  icon,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const handlePress = (e: GestureResponderEvent) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onPress?.(e);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        fullWidth && { alignSelf: "stretch" },
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" || variant === "ghost" ? palette.moss700 : palette.white} />
      ) : (
        <View style={styles.content}>
          {icon}
          <Text style={[styles.label, variantTextStyles[variant]]} numberOfLines={1}>
            {label}
          </Text>
          {showArrow && (
            <ArrowRightIcon color={variant === "outline" || variant === "ghost" ? palette.moss700 : palette.white} size={18} />
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.pill,
    paddingVertical: 16,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    ...shadow.soft,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 17,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.5,
  },
});

const variantStyles: Record<Variant, ViewStyle> = {
  primary: { backgroundColor: palette.moss700 },
  secondary: { backgroundColor: palette.sage400, shadowOpacity: 0 },
  ghost: { backgroundColor: "transparent", shadowOpacity: 0 },
  outline: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: palette.moss700, shadowOpacity: 0 },
};

const variantTextStyles: Record<Variant, { color: string }> = {
  primary: { color: palette.white },
  secondary: { color: palette.white },
  ghost: { color: palette.moss700 },
  outline: { color: palette.moss700 },
};
