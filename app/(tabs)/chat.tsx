import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "@/components/Avatar";
import { CheckBadgeIcon, PeopleIcon, SearchIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { getThreads } from "@/data/mockApi";
import { ChatThread, NookUser } from "@/types";
import { fonts, palette, spacing } from "@/constants/theme";

type ThreadRow = ChatThread & { peer: NookUser | null };

export default function ChatListScreen() {
  const { user } = useAuth();
  const [threads, setThreads] = useState<ThreadRow[]>([]);

  const load = useCallback(async () => {
    if (!user) return;
    const data = await getThreads(user.id);
    setThreads(data);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.topBar}>
        <Pressable style={styles.iconButton} hitSlop={8}>
          <SearchIcon size={18} color={palette.white} />
        </Pressable>
        <Logo size={26} />
        <Pressable style={styles.iconButton} hitSlop={8} onPress={() => router.push("/(tabs)/home")}>
          <PeopleIcon size={18} color={palette.white} />
        </Pressable>
      </View>

      <FlatList
        data={threads}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => router.push({ pathname: "/chat/[id]", params: { id: item.id } })}
          >
            <Avatar user={item.peer} size={56} />
            <View style={styles.rowText}>
              <View style={styles.nameRow}>
                <Text style={styles.name} numberOfLines={1}>
                  {item.peer?.displayName ?? "Unknown"}
                </Text>
                {item.peer?.verification !== "none" && item.peer?.verification && (
                  <CheckBadgeIcon size={16} />
                )}
              </View>
              <Text style={styles.preview} numberOfLines={1}>
                {item.lastMessage?.text ?? "* Chưa có tin nhắn nào, bắt đầu trò chuyện ngay!"}
              </Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Chưa có cuộc trò chuyện nào.</Text>
          </View>
        }
      />

      <View style={{ height: 90 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.moss700,
    alignItems: "center",
    justifyContent: "center",
  },
  list: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  rowText: { flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { fontFamily: fonts.bodyBold, fontSize: 17, color: palette.moss700 },
  preview: { fontFamily: fonts.body, fontSize: 14, color: palette.ink, marginTop: 2 },
  empty: { paddingTop: spacing.xxl, alignItems: "center" },
  emptyText: { fontFamily: fonts.body, fontSize: 14, color: palette.inkMuted },
});
