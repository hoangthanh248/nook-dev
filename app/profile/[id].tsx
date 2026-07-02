import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { PhotoTile } from "@/components/PhotoTile";
import { BackArrowIcon, CheckBadgeIcon, ImageIcon, PeopleIcon, ShareIcon } from "@/components/icons";
import { useAuth } from "@/context/AuthContext";
import { addFriend, getUserById, getUserPosts } from "@/data/mockApi";
import { NookUser, Post } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

const GRID_GAP = spacing.sm;
const GRID_COLS = 3;

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user: me, refreshUser } = useAuth();
  const [profile, setProfile] = useState<NookUser | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [tab, setTab] = useState<"photos" | "friends">("photos");
  const [addingFriend, setAddingFriend] = useState(false);

  const isOwnProfile = me?.id === id;
  const alreadyFriends = !!me && me.friendIds.includes(id ?? "");

  const load = useCallback(async () => {
    if (!id) return;
    const [profileData, postsData] = await Promise.all([getUserById(id), getUserPosts(id)]);
    setProfile(profileData);
    setPosts(postsData);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAddFriend = async () => {
    if (!me || !id) return;
    setAddingFriend(true);
    await addFriend(me.id, id);
    await refreshUser();
    setAddingFriend(false);
  };

  if (!profile) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Đang tải...</Text>
      </SafeAreaView>
    );
  }

  const columnWidth = 340; // matches reference aspect roughly; real width computed via FlatList below

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <BackArrowIcon color={palette.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>{isOwnProfile ? "Trang cá nhân" : ""}</Text>
        <Pressable hitSlop={12}>
          <ShareIcon color={palette.ink} />
        </Pressable>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        numColumns={GRID_COLS}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={{ gap: GRID_GAP }}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.identityRow}>
              <Avatar user={profile} size={92} />
              <View style={styles.identityText}>
                <View style={styles.nameRow}>
                  <Text style={styles.displayName}>{profile.displayName}</Text>
                  {profile.verification !== "none" && <CheckBadgeIcon size={18} />}
                </View>
                <Text style={styles.handle}>@{profile.username}</Text>
              </View>
            </View>

            {!!profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}

            <View style={styles.actionsRow}>
              {isOwnProfile ? (
                <>
                  <Button
                    label="Chỉnh sửa"
                    variant="secondary"
                    fullWidth={false}
                    style={styles.actionBtn}
                    onPress={() => router.push("/edit-profile")}
                  />
                  <Button
                    label="+ Đăng bài mới"
                    variant="secondary"
                    fullWidth={false}
                    style={styles.actionBtn}
                    onPress={() => router.push("/(tabs)/home")}
                  />
                </>
              ) : (
                <>
                  <Button
                    label={alreadyFriends ? "Bạn bè" : "+ Thêm bạn bè"}
                    variant="secondary"
                    fullWidth={false}
                    style={styles.actionBtn}
                    loading={addingFriend}
                    disabled={alreadyFriends}
                    onPress={handleAddFriend}
                  />
                  <Button
                    label="Nhắn tin"
                    variant="secondary"
                    fullWidth={false}
                    style={styles.actionBtn}
                    icon={<PeopleIcon size={16} color={palette.white} />}
                    onPress={() => router.push("/(tabs)/chat")}
                  />
                </>
              )}
            </View>

            {isOwnProfile && (
              <View style={styles.tabRow}>
                <Pressable
                  style={[styles.tabPill, tab === "photos" && styles.tabPillActive]}
                  onPress={() => setTab("photos")}
                >
                  <ImageIcon size={16} color={palette.white} />
                </Pressable>
                <Pressable
                  style={[styles.tabPill, tab === "friends" && styles.tabPillActive]}
                  onPress={() => setTab("friends")}
                >
                  <PeopleIcon size={16} color={palette.white} />
                </Pressable>
              </View>
            )}
            {!isOwnProfile && (
              <View style={styles.soloIconRow}>
                <View style={styles.tabPillActive}>
                  <ImageIcon size={16} color={palette.white} />
                </View>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <PhotoTile
            image={item.image}
            size={(360 - GRID_GAP * (GRID_COLS - 1)) / GRID_COLS}
            onPress={() => router.push(`/post/${item.id}`)}
            style={styles.gridTile}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyGrid}>Chưa có bài đăng nào.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.parchment },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  headerTitle: { fontFamily: fonts.display, fontSize: 20, color: palette.moss700 },
  headerBlock: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  identityRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.sm },
  identityText: { flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  displayName: { fontFamily: fonts.displaySemibold, fontSize: 22, color: palette.ink },
  handle: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.moss600, marginTop: 2 },
  bio: { fontFamily: fonts.body, fontSize: 14, color: palette.ink, marginTop: spacing.md, lineHeight: 20 },
  actionsRow: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.md },
  actionBtn: { paddingHorizontal: spacing.lg, paddingVertical: 12 },
  tabRow: { flexDirection: "row", gap: 6, marginTop: spacing.lg, alignSelf: "center" },
  soloIconRow: { marginTop: spacing.lg, alignSelf: "center" },
  tabPill: {
    width: 40,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: palette.sage400,
    alignItems: "center",
    justifyContent: "center",
  },
  tabPillActive: {
    width: 40,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: palette.moss700,
    alignItems: "center",
    justifyContent: "center",
  },
  gridContent: { paddingHorizontal: spacing.lg, gap: GRID_GAP, paddingBottom: spacing.xl },
  gridTile: { marginBottom: 0 },
  emptyGrid: { fontFamily: fonts.body, fontSize: 14, color: palette.inkMuted, textAlign: "center", marginTop: spacing.xl },
  notFound: { fontFamily: fonts.body, fontSize: 14, color: palette.inkMuted, textAlign: "center", marginTop: spacing.xl },
});
