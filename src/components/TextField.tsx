import React, { forwardRef } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { fonts, palette, radii, spacing } from "@/constants/theme";

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
}

/**
 * The filled sage pill input used on Register/Login/Forgot Password —
 * dark sage background, white placeholder text, no visible border, label
 * floated above only when provided (Reset Password's "Email" field labels
 * itself via placeholder only, matching the reference).
 */
export const TextField = forwardRef<TextInput, TextFieldProps>(
  ({ label, error, style, ...props }, ref) => {
    return (
      <View style={styles.wrapper}>
        {label && <Text style={styles.label}>{label}</Text>}
        <TextInput
          ref={ref}
          placeholderTextColor="rgba(255,255,255,0.85)"
          style={[styles.input, style]}
          {...props}
        />
        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  }
);
TextField.displayName = "TextField";

const styles = StyleSheet.create({
  wrapper: { width: "100%" },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: palette.moss700,
    marginBottom: spacing.xxs,
    marginLeft: spacing.sm,
  },
  input: {
    backgroundColor: palette.sage500,
    borderRadius: radii.pill,
    paddingVertical: 16,
    paddingHorizontal: spacing.lg,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    color: palette.white,
  },
  error: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: palette.danger,
    marginTop: spacing.xxs,
    marginLeft: spacing.sm,
  },
});
