import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { TextField } from "@/components/TextField";
import { loginUser } from "@/data/mockApi";
import { useAuth } from "@/context/AuthContext";
import { fonts, palette, spacing } from "@/constants/theme";

export default function LoginScreen() {
  const { setUser } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError(null);
    setLoading(true);
    const result = await loginUser(username, password);
    setLoading(false);

    if (!result.ok || !result.data) {
      setError(result.error ?? "Đăng nhập thất bại.");
      return;
    }
    setUser(result.data.user);
    router.replace("/(tabs)/home");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScreenHeader />
        <View style={styles.content}>
          <Text style={styles.title}>Đăng nhập</Text>
          <Text style={styles.subtitle}>Đăng nhập vào tài khoản của bạn</Text>

          <View style={styles.form}>
            <TextField placeholder="Username..." autoCapitalize="none" value={username} onChangeText={setUsername} />
            <TextField placeholder="Mật khẩu..." secureTextEntry value={password} onChangeText={setPassword} />
            {error && <Text style={styles.error}>{error}</Text>}

            <Text style={styles.forgotLink} onPress={() => router.push("/(auth)/forgot-password")}>
              Quên mật khẩu?
            </Text>
          </View>

          <Text style={styles.hint}>
            Mẹo: dùng username <Text style={styles.hintStrong}>hoangthanh</Text> với mật khẩu bất kỳ (≥4 ký tự) để vào thẳng tài khoản demo.
          </Text>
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
  title: { fontFamily: fonts.display, fontSize: 34, color: palette.moss700 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 4, marginBottom: spacing.lg },
  form: { gap: spacing.md },
  forgotLink: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.moss600, textAlign: "right" },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger, textAlign: "center" },
  hint: { fontFamily: fonts.body, fontSize: 12, color: palette.sage300, marginTop: spacing.xl, lineHeight: 17 },
  hintStrong: { fontFamily: fonts.bodyBold, color: palette.moss600 },
  footer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
});
