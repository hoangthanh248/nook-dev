import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { TextField } from "@/components/TextField";
import { registerUser } from "@/data/mockApi";
import { fonts, palette, spacing } from "@/constants/theme";

export default function RegisterScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError(null);
    setLoading(true);
    const result = await registerUser({ username, email, password });
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Đã xảy ra lỗi.");
      return;
    }
    router.push({ pathname: "/(auth)/verify-email", params: { email } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScreenHeader progress={{ step: 1, of: 2 }} />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Đăng ký</Text>
          <Text style={styles.subtitle}>Tạo tài khoản và bắt đầu chia sẻ về cuộc sống</Text>

          <View style={styles.form}>
            <TextField placeholder="Username..." autoCapitalize="none" value={username} onChangeText={setUsername} />
            <TextField
              placeholder="Email..."
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextField placeholder="Mật khẩu..." secureTextEntry value={password} onChangeText={setPassword} />
            {error && <Text style={styles.error}>{error}</Text>}

            <Text style={styles.loginLink} onPress={() => router.push("/(auth)/login")}>
              Đã có tài khoản? <Text style={styles.loginLinkStrong}>Đăng nhập!</Text>
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button label="Tiếp tục" showArrow onPress={handleContinue} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 34, color: palette.moss700 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 4, marginBottom: spacing.lg },
  form: { gap: spacing.md },
  loginLink: { fontFamily: fonts.body, fontSize: 13, color: palette.moss600, textAlign: "right", marginTop: 2 },
  loginLinkStrong: { fontFamily: fonts.bodyBold, color: palette.moss700 },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger, textAlign: "center" },
  footer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
});
