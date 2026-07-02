import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Avatar } from "./Avatar";
import { HeartIcon, PlusIcon, SendIcon } from "./icons";
import { useAuth } from "@/context/AuthContext";
import { addComment, getComments } from "@/data/mockApi";
import { Comment, NookUser } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

type CommentRow = Comment & { author: NookUser };

interface CommentSheetProps {
  postId: string | null;
  onClose: () => void;
  onCommentAdded?: () => void;
}

function timeAgo(ts: number): string {
  const diffMin = Math.round((Date.now() - ts) / 60000);
  if (diffMin < 1) return "vừa xong";
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr} giờ trước`;
  return `${Math.round(diffHr / 24)} ngày trước`;
}

/**
 * The cream bottom sheet from Comment_Pop-up.png: a rounded-top drawer
 * over a dimmed backdrop, listing top-level comments with reply counts,
 * plus a pill input bar pinned to the bottom.
 */
export function CommentSheet({ postId, onClose, onCommentAdded }: CommentSheetProps) {
  const { user } = useAuth();
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    if (!postId) return;
    const data = await getComments(postId);
    setComments(data);
  }, [postId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSend = async () => {
    if (!user || !postId || !draft.trim()) return;
    setSending(true);
    const result = await addComment({ postId, authorId: user.id, text: draft.trim() });
    setSending(false);
    if (result.ok) {
      setDraft("");
      await load();
      onCommentAdded?.();
    }
  };

  return (
    <Modal visible={!!postId} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.sheetWrap}
      >
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Bình luận</Text>

          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.commentRow}>
                <Avatar user={item.author} size={40} />
                <View style={styles.commentBody}>
                  <View style={styles.commentHeaderRow}>
                    <Text style={styles.commentAuthor}>{item.author.displayName}</Text>
                    <Text style={styles.commentTime}>{timeAgo(item.createdAt)}</Text>
                  </View>
                  <Text style={styles.commentText}>{item.text}</Text>
                  <Text style={styles.replyLink}>Trả lời</Text>
                  {item.likeCount > 0 && (
                    <View style={styles.replyCountRow}>
                      <Text style={styles.replyCount}>1 bình luận</Text>
                    </View>
                  )}
                </View>
                <View style={styles.likeCol}>
                  <HeartIcon size={16} color={palette.ink} />
                  <Text style={styles.likeCount}>{item.likeCount}</Text>
                </View>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>Chưa có bình luận nào. Hãy là người đầu tiên!</Text>
            }
          />

          <View style={styles.inputBar}>
            <Pressable hitSlop={8}>
              <PlusIcon size={20} color={palette.white} />
            </Pressable>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Nhập bình luận..."
              placeholderTextColor="rgba(255,255,255,0.75)"
              style={styles.input}
            />
            <Pressable onPress={handleSend} disabled={sending || !draft.trim()} hitSlop={8}>
              <SendIcon size={20} color={palette.white} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: "rgba(20,26,14,0.55)" },
  sheetWrap: { position: "absolute", left: 0, right: 0, bottom: 0 },
  sheet: {
    backgroundColor: palette.cream,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    maxHeight: "75%",
    paddingTop: spacing.sm,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(28,28,26,0.2)",
    alignSelf: "center",
    marginBottom: spacing.sm,
  },
  title: {
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    color: palette.ink,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md, gap: spacing.md },
  commentRow: { flexDirection: "row", gap: spacing.sm },
  commentBody: { flex: 1 },
  commentHeaderRow: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  commentAuthor: { fontFamily: fonts.bodyBold, fontSize: 15, color: palette.ink },
  commentTime: { fontFamily: fonts.body, fontSize: 12, color: palette.inkMuted },
  commentText: { fontFamily: fonts.body, fontSize: 15, color: palette.ink, marginTop: 2 },
  replyLink: { fontFamily: fonts.bodyMedium, fontSize: 12, color: palette.inkMuted, marginTop: 4 },
  replyCountRow: { marginTop: 2 },
  replyCount: { fontFamily: fonts.bodyMedium, fontSize: 12, color: palette.inkMuted },
  likeCol: { alignItems: "center", gap: 2, paddingTop: 2 },
  likeCount: { fontFamily: fonts.bodySemibold, fontSize: 13, color: palette.ink },
  empty: { fontFamily: fonts.body, fontSize: 14, color: palette.inkMuted, textAlign: "center", paddingVertical: spacing.xl },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: palette.sage500,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderRadius: radii.pill,
  },
  input: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: palette.white },
});
