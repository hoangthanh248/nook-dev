import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { TextField } from "@/components/TextField";
import { requestPasswordReset } from "@/data/mockApi";
import { fonts, palette, spacing } from "@/constants/theme";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError(null);
    setLoading(true);
    const result = await requestPasswordReset(email);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Đã xảy ra lỗi.");
      return;
    }
    router.push({ pathname: "/(auth)/reset-otp", params: { email } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScreenHeader />
        <View style={styles.content}>
          <Text style={styles.title}>Đặt lại mật khẩu</Text>
          <Text style={styles.subtitle}>Yêu cầu đặt lại mật khẩu cho tài khoản của bạn</Text>

          <View style={styles.form}>
            <TextField
              placeholder="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            {error && <Text style={styles.error}>{error}</Text>}
          </View>
        </View>

        <View style={styles.footer}>
          <Button label="Tiếp tục" showArrow onPress={handleContinue} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  content: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 28, color: palette.moss700 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 4, marginBottom: spacing.lg },
  form: { gap: spacing.md },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger, textAlign: "center" },
  footer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
});
