import React, { useCallback, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "@/components/Avatar";
import { CommentSheet } from "@/components/CommentSheet";
import { BackArrowIcon, CommentIcon, HeartIcon, ShareIcon } from "@/components/icons";
import { useAuth } from "@/context/AuthContext";
import { getUserById, toggleLike } from "@/data/mockApi";
import { posts as allPosts } from "@/data/seed";
import { NookUser, Post } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<NookUser | null>(null);
  const [commentSheetOpen, setCommentSheetOpen] = useState(false);

  const load = useCallback(async () => {
    const found = allPosts.find((p) => p.id === id) ?? null;
    setPost(found);
    if (found) {
      const a = await getUserById(found.authorId);
      setAuthor(a);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const handleLike = async () => {
    if (!user || !post) return;
    const result = await toggleLike(post.id, user.id);
    if (result.ok && result.data) setPost(result.data);
  };

  if (!post) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Không tìm thấy bài viết.</Text>
      </SafeAreaView>
    );
  }

  const liked = !!user && post.likeUserIds.includes(user.id);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.iconChip}>
          <BackArrowIcon color={palette.ink} size={20} />
        </Pressable>
      </View>

      <View style={styles.imageWrap}>
        <Image source={{ uri: post.image.secureUrl }} style={styles.image} contentFit="cover" />
      </View>

      <View style={styles.actionsRow}>
        <View style={styles.actionsLeft}>
          <Pressable style={styles.actionButton} onPress={handleLike} hitSlop={8}>
            <HeartIcon size={22} filled={liked} color={liked ? palette.danger : palette.ink} />
            <Text style={styles.actionCount}>{post.likeUserIds.length}</Text>
          </Pressable>
          <Pressable style={styles.actionButton} onPress={() => setCommentSheetOpen(true)} hitSlop={8}>
            <CommentIcon size={22} color={palette.ink} />
            <Text style={styles.actionCount}>{post.commentCount}</Text>
          </Pressable>
        </View>
        <Pressable hitSlop={8}>
          <ShareIcon size={22} color={palette.ink} />
        </Pressable>
      </View>

      <View style={styles.authorRow}>
        <Avatar user={author} size={44} />
        <View style={{ flex: 1 }}>
          <Text style={styles.authorName}>{author?.displayName ?? ""}</Text>
          <Text style={styles.authorHandle}>@{author?.username ?? ""}</Text>
        </View>
      </View>
      {post.caption ? <Text style={styles.caption}>{post.caption}</Text> : null}

      <CommentSheet
        postId={commentSheetOpen ? post.id : null}
        onClose={() => setCommentSheetOpen(false)}
        onCommentAdded={() => setPost((p) => (p ? { ...p, commentCount: p.commentCount + 1 } : p))}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  iconChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrap: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.lg,
    overflow: "hidden",
    aspectRatio: 1,
    backgroundColor: palette.sage400,
  },
  image: { width: "100%", height: "100%" },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  actionsLeft: { flexDirection: "row", gap: spacing.lg },
  actionButton: { flexDirection: "row", alignItems: "center", gap: 6 },
  actionCount: { fontFamily: fonts.bodySemibold, fontSize: 14, color: palette.ink },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  authorName: { fontFamily: fonts.bodyBold, fontSize: 16, color: palette.ink },
  authorHandle: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.moss600 },
  caption: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: palette.ink,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    lineHeight: 21,
  },
  notFound: { fontFamily: fonts.body, fontSize: 15, color: palette.inkMuted, textAlign: "center", marginTop: spacing.xxl },
});
