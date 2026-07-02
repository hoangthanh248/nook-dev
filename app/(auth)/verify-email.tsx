import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { OtpInput } from "@/components/OtpInput";
import { resendOtp, verifyOtp } from "@/data/mockApi";
import { useAuth } from "@/context/AuthContext";
import { fonts, palette, spacing } from "@/constants/theme";

export default function VerifyEmailScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const { refreshUser } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleContinue = async () => {
    setError(null);
    setLoading(true);
    const result = await verifyOtp(code, "register");
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Mã không đúng.");
      return;
    }
    await refreshUser();
    router.replace("/(tabs)/home");
  };

  const handleResend = async () => {
    setResending(true);
    await resendOtp();
    setResending(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScreenHeader progress={{ step: 2, of: 2 }} />
      <View style={styles.content}>
        <Text style={styles.title}>Xác nhận email</Text>
        <Text style={styles.subtitle}>
          Vui lòng kiểm tra email{email ? ` ${email}` : ""} và nhập mã:
        </Text>

        <View style={styles.otpBlock}>
          <OtpInput value={code} onChange={setCode} />
          <Text style={styles.resend} onPress={handleResend}>
            {resending ? "Đang gửi..." : "Chưa nhận được mã? Gửi lại!"}
          </Text>
          {error && <Text style={styles.error}>{error}</Text>}
        </View>
      </View>

      <View style={styles.footer}>
        <Button label="Tiếp tục" showArrow onPress={handleContinue} loading={loading} disabled={code.length < 6} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  content: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 30, color: palette.moss700 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 4, marginBottom: spacing.lg },
  otpBlock: { gap: spacing.sm },
  resend: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.moss600, textAlign: "right" },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger },
  footer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
});
