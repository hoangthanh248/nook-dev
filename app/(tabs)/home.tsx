import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import * as Haptics from "expo-haptics";
import { Avatar } from "@/components/Avatar";
import { PhotoTile } from "@/components/PhotoTile";
import { MoreIcon, PeopleIcon, PersonIcon } from "@/components/icons";
import { useAuth } from "@/context/AuthContext";
import { createPost, getFeed, getFriends, uploadImage } from "@/data/mockApi";
import { NookUser, Post } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

type FeedPost = Post & { author: NookUser };

export default function HomeScreen() {
  const { user } = useAuth();
  const [feed, setFeed] = useState<FeedPost[]>([]);
  const [friends, setFriends] = useState<NookUser[]>([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [capturing, setCapturing] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const [feedData, friendsData] = await Promise.all([getFeed(user.id), getFriends(user.id)]);
    setFeed(feedData);
    setFriends(friendsData);
    setHeroIndex(0);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const heroPost = feed[heroIndex] ?? null;

  const handleCapture = async () => {
    if (!user) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (result.canceled || !result.assets[0]) return;

    setCapturing(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    const uploaded = await uploadImage(result.assets[0].uri);
    if (uploaded.ok && uploaded.data) {
      await createPost({ authorId: user.id, image: uploaded.data });
      await load();
    }
    setCapturing(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Top bar: overflow menu, "Bạn bè" pill, profile shortcut */}
      <View style={styles.topBar}>
        <Pressable style={styles.iconButton} onPress={() => router.push("/settings")} hitSlop={8}>
          <MoreIcon size={18} color={palette.white} />
        </Pressable>

        <Pressable style={styles.friendsPill} onPress={() => router.push("/(tabs)/chat")}>
          <PeopleIcon size={16} color={palette.white} />
          <Text style={styles.friendsPillLabel}>Bạn bè</Text>
        </Pressable>

        <Pressable
          style={styles.iconButtonRound}
          onPress={() => user && router.push(`/profile/${user.id}`)}
          hitSlop={8}
        >
          <PersonIcon size={18} color={palette.white} />
        </Pressable>
      </View>

      {/* Hero tile — most recent friend photo, tap to view full feed */}
      <View style={styles.heroWrap}>
        <PhotoTile
          image={heroPost?.image ?? null}
          size={HERO_SIZE}
          scalloped
          onPress={() => heroPost && router.push(`/post/${heroPost.id}`)}
        />
        {heroPost && (
          <View style={styles.heroCaption}>
            <Avatar user={heroPost.author} size={22} />
            <Text style={styles.heroCaptionText} numberOfLines={1}>
              {heroPost.author.displayName}
              {heroPost.caption ? ` · ${heroPost.caption}` : ""}
            </Text>
          </View>
        )}
      </View>

      {/* Shutter button — pick a photo from library, upload via mock Cloudinary, post it */}
      <View style={styles.shutterRow}>
        <Pressable
          style={[styles.shutter, capturing && styles.shutterBusy]}
          onPress={handleCapture}
          disabled={capturing}
        >
          <View style={styles.shutterInner} />
        </Pressable>
      </View>

      {/* Friend avatar strip — tap to bring that friend's photo into the hero slot */}
      <FlatList
        data={feed}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.avatarStrip}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={palette.moss700} />}
        renderItem={({ item, index }) => (
          <Pressable onPress={() => setHeroIndex(index)}>
            <Avatar user={item.author} size={46} ring={index === heroIndex} />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyStrip}>Chưa có ảnh nào từ bạn bè — hãy là người đầu tiên chia sẻ!</Text>
        }
      />

      <View style={{ height: 90 }} />
    </SafeAreaView>
  );
}

const HERO_SIZE = 300;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.moss700,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButtonRound: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.moss700,
    alignItems: "center",
    justifyContent: "center",
  },
  friendsPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: palette.moss700,
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
  },
  friendsPillLabel: { fontFamily: fonts.bodySemibold, fontSize: 15, color: palette.white },
  heroWrap: { alignItems: "center", marginTop: spacing.xl },
  heroCaption: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    maxWidth: HERO_SIZE,
  },
  heroCaptionText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.inkMuted, flexShrink: 1 },
  shutterRow: { alignItems: "center", marginTop: spacing.lg },
  shutter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: palette.sage500,
    borderWidth: 4,
    borderColor: palette.moss700,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterBusy: { opacity: 0.6 },
  shutterInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: palette.moss700,
  },
  avatarStrip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
    alignItems: "center",
  },
  emptyStrip: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: palette.inkMuted,
    paddingHorizontal: spacing.md,
    maxWidth: 260,
  },
});
