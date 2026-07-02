import React, { useRef } from "react";
import { NativeSyntheticEvent, StyleSheet, TextInput, TextInputKeyPressEventData, View } from "react-native";
import { palette, radii } from "@/constants/theme";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
}

/**
 * Six-dot OTP entry matching "Xác nhận email" / "Đặt lại mật khẩu": in the
 * mockup the dots render as solid filled circles with no visible digits,
 * so this keeps that look at rest and only reveals the digit briefly by
 * relying on the OS's native secure-entry caret — each box is a real
 * TextInput so paste-a-code-from-SMS still works, just styled as a dot.
 */
export function OtpInput({ length = 6, value, onChange }: OtpInputProps) {
  const inputs = useRef<Array<TextInput | null>>([]);
  const digits = value.split("").concat(Array(length).fill("")).slice(0, length);

  const setDigit = (index: number, text: string) => {
    const clean = text.replace(/[^0-9]/g, "");
    const next = digits.slice();

    if (clean.length > 1) {
      // Handles pasting a full code into one box.
      clean
        .slice(0, length - index)
        .split("")
        .forEach((d, i) => {
          next[index + i] = d;
        });
      onChange(next.join("").slice(0, length));
      const lastFilled = Math.min(index + clean.length, length - 1);
      inputs.current[lastFilled]?.focus();
      return;
    }

    next[index] = clean;
    onChange(next.join(""));
    if (clean && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, e: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    if (e.nativeEvent.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, i) => (
        <TextInput
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          value={digit}
          onChangeText={(t) => setDigit(i, t)}
          onKeyPress={(e) => handleKeyPress(i, e)}
          keyboardType="number-pad"
          maxLength={length} // allow paste of full code into any box
          style={[styles.dot, digit ? styles.dotFilled : styles.dotEmpty]}
          textAlign="center"
          selectionColor={palette.moss700}
        />
      ))}
    </View>
  );
}

const DOT_SIZE = 48;

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 14 },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    fontSize: 16,
    color: "transparent", // dots stay solid-filled like the mockup; the caret is the only visible cue
  },
  dotEmpty: {
    backgroundColor: palette.sage300,
  },
  dotFilled: {
    backgroundColor: palette.moss700,
  },
});
