import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { TextField } from "@/components/TextField";
import { resetPassword } from "@/data/mockApi";
import { fonts, palette, spacing } from "@/constants/theme";

/**
 * Not present in the reference screenshots, but the "Đặt lại mật khẩu" OTP
 * screen has nowhere to go after a correct code without one — this closes
 * the loop back to Login using the same visual language as the rest of
 * the auth flow.
 */
export default function NewPasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError(null);
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }
    if (password !== confirm) {
      setError("Mật khẩu không khớp.");
      return;
    }
    setLoading(true);
    const result = await resetPassword(password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Đã xảy ra lỗi.");
      return;
    }
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScreenHeader />
        <View style={styles.content}>
          <Text style={styles.title}>Mật khẩu mới</Text>
          <Text style={styles.subtitle}>Nhập mật khẩu mới cho tài khoản của bạn</Text>

          <View style={styles.form}>
            <TextField placeholder="Mật khẩu mới..." secureTextEntry value={password} onChangeText={setPassword} />
            <TextField placeholder="Xác nhận mật khẩu..." secureTextEntry value={confirm} onChangeText={setConfirm} />
            {error && <Text style={styles.error}>{error}</Text>}
          </View>
        </View>

        <View style={styles.footer}>
          <Button label="Hoàn tất" showArrow onPress={handleContinue} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  content: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 30, color: palette.moss700 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 4, marginBottom: spacing.lg },
  form: { gap: spacing.md },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger, textAlign: "center" },
  footer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
});
