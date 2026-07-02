import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { fonts, palette, radii, spacing } from "@/constants/theme";

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);
  const [email] = useState(`${user?.username ?? "user"}@example.com`);
  const [password] = useState("••••••••••");

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/welcome");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Cài đặt</Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowRightIcon color={palette.ink} size={22} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoBlock}>
          <Logo size={38} />
          <Text style={styles.version}>V1.0.0</Text>
        </View>

        <Text style={styles.sectionTitle}>Tài khoản</Text>

        <Text style={styles.label}>Địa chỉ Email</Text>
        <View style={styles.pillField}>
          <Text style={styles.pillFieldText}>{email}</Text>
        </View>

        <Text style={styles.label}>Mật khẩu</Text>
        <View style={styles.pillField}>
          <Text style={styles.pillFieldText}>{password}</Text>
        </View>

        <Text style={styles.label}>Nhận huy hiệu xác minh</Text>
        <View style={styles.badgeStatus}>
          <Text style={styles.badgeStatusText}>
            {user?.verification !== "none" ? "Tài khoản đã được xác minh" : "Chưa xác minh"}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Giao diện</Text>
        <View style={styles.themeRow}>
          <Text style={styles.themeLabel}>Sáng</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: palette.moss700, true: palette.sage300 }}
            thumbColor={palette.white}
          />
          <Text style={styles.themeLabel}>Tối</Text>
        </View>

        <Text style={styles.sectionTitle}>Khác</Text>
        <Text style={styles.linkText}>Điều khoản dịch vụ</Text>
        <Text style={styles.linkText}>Chính sách bảo mật</Text>
        <Text style={styles.linkText}>Giới thiệu</Text>

        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: { fontFamily: fonts.display, fontSize: 24, color: palette.ink, position: "absolute", left: 0, right: 0, textAlign: "center" },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, alignItems: "center" },
  logoBlock: { alignItems: "center", marginVertical: spacing.lg },
  version: { fontFamily: fonts.bodyBold, fontSize: 13, color: palette.moss600, marginTop: 2 },
  sectionTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    color: palette.ink,
    alignSelf: "flex-start",
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.ink, alignSelf: "flex-start", marginBottom: 4 },
  pillField: {
    alignSelf: "stretch",
    backgroundColor: palette.sage500,
    borderRadius: radii.pill,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  pillFieldText: { fontFamily: fonts.bodyMedium, fontSize: 15, color: palette.white },
  badgeStatus: {
    alignSelf: "stretch",
    backgroundColor: palette.sage500,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: "center",
  },
  badgeStatusText: { fontFamily: fonts.bodySemibold, fontSize: 14, color: palette.white },
  themeRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, alignSelf: "flex-start" },
  themeLabel: { fontFamily: fonts.bodySemibold, fontSize: 15, color: palette.ink },
  linkText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: palette.moss600,
    alignSelf: "flex-start",
    marginBottom: spacing.xs,
  },
  logoutButton: { marginTop: spacing.xl, alignSelf: "stretch", alignItems: "center", paddingVertical: spacing.sm },
  logoutText: { fontFamily: fonts.bodyBold, fontSize: 15, color: palette.danger },
});
