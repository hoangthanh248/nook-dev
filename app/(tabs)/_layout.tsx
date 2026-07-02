import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Tabs, usePathname, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChatIcon, HomeIcon } from "@/components/icons";
import { palette, radii, shadow, spacing } from "@/constants/theme";

/**
 * Custom pill tab bar reproducing Home.png / Chat.png's bottom nav: a
 * single rounded-pill capsule with two icon segments, the active segment
 * rendered as a darker filled sub-pill inside the lighter outer pill.
 */
function PillTabBar() {
  const pathname = usePathname();
  // Exact match rather than substring: route groups like (tabs) are
  // stripped from the resolved path, so this screen's real URL is
  // exactly "/home" or "/chat" — matching by inclusion would also fire
  // on any future route that happens to contain that substring.
  const isHome = pathname === "/home";
  const isChat = pathname === "/chat";

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
      <View style={styles.pillOuter}>
        <Pressable
          onPress={() => router.replace("/(tabs)/home")}
          style={[styles.segment, isHome && styles.segmentActive]}
        >
          <HomeIcon size={20} color={palette.white} />
        </Pressable>
        <Pressable
          onPress={() => router.replace("/(tabs)/chat")}
          style={[styles.segment, isChat && styles.segmentActive]}
        >
          <ChatIcon size={20} color={palette.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={() => <PillTabBar />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="chat" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  pillOuter: {
    flexDirection: "row",
    backgroundColor: palette.sage400,
    borderRadius: radii.pill,
    padding: 6,
    gap: 6,
    marginBottom: spacing.sm,
    ...shadow.raised,
  },
  segment: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radii.pill,
  },
  segmentActive: {
    backgroundColor: palette.moss700,
    paddingHorizontal: 22,
  },
});
