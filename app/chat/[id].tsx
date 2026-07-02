import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { Avatar } from "@/components/Avatar";
import { BackArrowIcon, ImageIcon, PlusIcon, SendIcon } from "@/components/icons";
import { useAuth } from "@/context/AuthContext";
import { getMessages, getThreads, sendMessage, uploadImage } from "@/data/mockApi";
import { ChatMessage, NookUser } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

function formatDayLabel(ts: number): string {
  const date = new Date(ts);
  const now = new Date();
  const diffDays = Math.floor((now.setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000);
  if (diffDays === 0) return "Hôm nay";
  if (diffDays === 1) return "Hôm qua";
  if (diffDays === 2) return "Hôm kia";
  return date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [peer, setPeer] = useState<NookUser | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList>(null);

  const load = useCallback(async () => {
    if (!user || !id) return;
    const [msgs, threads] = await Promise.all([getMessages(id), getThreads(user.id)]);
    setMessages(msgs);
    setPeer(threads.find((t) => t.id === id)?.peer ?? null);
  }, [id, user]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSend = async () => {
    if (!user || !id || !draft.trim()) return;
    const text = draft.trim();
    setDraft("");
    setSending(true);
    const result = await sendMessage({ threadId: id, senderId: user.id, text });
    setSending(false);
    if (result.ok && result.data) {
      setMessages((prev) => [...prev, result.data]);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }
  };

  const handleAttachImage = async () => {
    if (!user || !id) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.85,
    });
    if (result.canceled || !result.assets[0]) return;

    const uploaded = await uploadImage(result.assets[0].uri);
    if (uploaded.ok && uploaded.data) {
      const sent = await sendMessage({ threadId: id, senderId: user.id, image: uploaded.data });
      if (sent.ok && sent.data) {
        setMessages((prev) => [...prev, sent.data]);
        requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <BackArrowIcon color={palette.ink} />
          </Pressable>
          <Avatar user={peer} size={44} online />
          <View style={{ marginLeft: spacing.sm }}>
            <Text style={styles.peerName}>{peer?.displayName ?? "..."}</Text>
            <Text style={styles.peerStatus}>Đang online</Text>
          </View>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item, index }) => {
            const isMine = item.senderId === user?.id;
            const prev = messages[index - 1];
            const showDayLabel = !prev || formatDayLabel(prev.createdAt) !== formatDayLabel(item.createdAt);
            const showTime =
              !prev || item.createdAt - prev.createdAt > 20 * 60 * 1000 || prev.senderId !== item.senderId;

            return (
              <View>
                {showDayLabel && <Text style={styles.dayLabel}>{formatDayLabel(item.createdAt)}</Text>}
                {showTime && <Text style={styles.timeLabel}>{formatTime(item.createdAt)}</Text>}
                <View style={[styles.bubbleRow, isMine ? styles.bubbleRowMine : styles.bubbleRowTheirs]}>
                  <View style={[styles.bubble, isMine ? styles.bubbleMine : styles.bubbleTheirs]}>
                    {item.text ? (
                      <Text style={[styles.bubbleText, isMine && styles.bubbleTextMine]}>{item.text}</Text>
                    ) : null}
                  </View>
                </View>
              </View>
            );
          }}
        />

        <View style={styles.inputBar}>
          <Pressable hitSlop={8}>
            <PlusIcon size={22} color={palette.white} />
          </Pressable>
          <Pressable hitSlop={8} onPress={handleAttachImage}>
            <ImageIcon size={20} color={palette.white} />
          </Pressable>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Nhắn tin..."
            placeholderTextColor="rgba(255,255,255,0.75)"
            style={styles.input}
            multiline
          />
          <Pressable onPress={handleSend} disabled={sending || !draft.trim()} hitSlop={8}>
            <SendIcon size={22} color={palette.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  peerName: { fontFamily: fonts.bodyBold, fontSize: 17, color: palette.ink },
  peerStatus: { fontFamily: fonts.bodyMedium, fontSize: 12, color: palette.online },
  messageList: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.lg, gap: 6 },
  dayLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: palette.ink,
    textAlign: "center",
    marginVertical: spacing.sm,
  },
  timeLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: palette.inkMuted,
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: 4,
  },
  bubbleRow: { flexDirection: "row", marginVertical: 2 },
  bubbleRowMine: { justifyContent: "flex-end" },
  bubbleRowTheirs: { justifyContent: "flex-start" },
  bubble: {
    maxWidth: "78%",
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radii.lg,
  },
  bubbleMine: { backgroundColor: palette.sage400 },
  bubbleTheirs: { backgroundColor: palette.moss700 },
  bubbleText: { fontFamily: fonts.bodyMedium, fontSize: 15, color: palette.white },
  bubbleTextMine: { color: palette.moss900 },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: palette.moss700,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    borderRadius: radii.pill,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    color: palette.white,
    maxHeight: 100,
  },
});
