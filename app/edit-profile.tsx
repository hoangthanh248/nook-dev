import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { Avatar } from "@/components/Avatar";
import { BackArrowIcon } from "@/components/icons";
import { useAuth } from "@/context/AuthContext";
import { updateProfile, uploadImage } from "@/data/mockApi";
import { CloudinaryAsset } from "@/types";
import { fonts, palette, radii, spacing } from "@/constants/theme";

// Used only as a spread base when a user with no existing avatar picks a
// photo for the first time — secureUrl gets overwritten immediately after
// spreading, so only width/height/placeholderColor need sane defaults.
const placeholderAsset: CloudinaryAsset = {
  publicId: "",
  secureUrl: "",
  width: 1080,
  height: 1080,
  placeholderColor: palette.sage400,
};

export default function EditProfileScreen() {
  const { user, setUser } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [username, setUsername] = useState(user?.username ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [showVerifiedBadge, setShowVerifiedBadge] = useState(user?.verification !== "none");
  const [avatarUri, setAvatarUri] = useState(user?.avatar?.secureUrl ?? null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Derived rather than stored: reflects whichever photo should currently
  // be shown in the circle — a freshly picked local image if there is one,
  // otherwise whatever the signed-in user already has. Computed with
  // optional chaining throughout so a momentarily-null `user` (e.g. this
  // screen outliving a logout elsewhere) renders the plain fallback circle
  // instead of throwing.
  const previewAvatar = avatarUri
    ? { ...(user?.avatar ?? placeholderAsset), secureUrl: avatarUri }
    : user?.avatar ?? null;

  const handlePickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setError(null);
    setSaving(true);

    let avatar = user.avatar;
    if (avatarUri && avatarUri !== user.avatar?.secureUrl) {
      const uploaded = await uploadImage(avatarUri);
      if (uploaded.ok && uploaded.data) avatar = uploaded.data;
    }

    const result = await updateProfile(user.id, {
      displayName: displayName.trim(),
      username: username.trim(),
      bio: bio.trim(),
      avatar,
      verification: showVerifiedBadge ? (user.verification === "none" ? "verified" : user.verification) : "none",
    });
    setSaving(false);

    if (!result.ok || !result.data) {
      setError(result.error ?? "Không thể lưu thay đổi.");
      return;
    }
    setUser(result.data);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <BackArrowIcon color={palette.ink} />
          </Pressable>
          <Text style={styles.title}>Chỉnh sửa</Text>
          <Pressable onPress={handleSave} disabled={saving} hitSlop={12} style={styles.saveCheck}>
            <Text style={styles.saveCheckMark}>{saving ? "..." : "✓"}</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable onPress={handlePickAvatar} style={styles.avatarWrap}>
            <Avatar user={{ displayName, avatar: previewAvatar }} size={110} />
            <Text style={styles.avatarHint}>Đổi ảnh đại diện</Text>
          </Pressable>

          <View style={styles.field}>
            <Text style={styles.label}>Tên hiển thị</Text>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              style={styles.input}
              placeholder="Tên hiển thị"
              placeholderTextColor="rgba(255,255,255,0.85)"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="rgba(255,255,255,0.85)"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Tiểu sử</Text>
            <TextInput
              value={bio}
              onChangeText={setBio}
              style={[styles.input, styles.bioInput]}
              placeholder="Tiểu sử"
              placeholderTextColor="rgba(255,255,255,0.85)"
              multiline
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Hiển thị huy hiệu "Đã xác minh"</Text>
          </View>
          <View style={styles.switchControlRow}>
            <Switch
              value={showVerifiedBadge}
              onValueChange={setShowVerifiedBadge}
              trackColor={{ false: palette.sage300, true: palette.moss700 }}
              thumbColor={palette.white}
            />
            <Text style={styles.switchState}>{showVerifiedBadge ? "Bật" : "Tắt"}</Text>
          </View>

          {error && <Text style={styles.error}>{error}</Text>}
        </ScrollView>
      </KeyboardAvoidingView>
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
  title: { fontFamily: fonts.display, fontSize: 24, color: palette.ink },
  saveCheck: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: palette.moss900,
    alignItems: "center",
    justifyContent: "center",
  },
  saveCheckMark: { color: palette.white, fontFamily: fonts.bodyBold, fontSize: 15 },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  avatarWrap: { alignItems: "center", marginBottom: spacing.lg },
  avatarHint: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.moss600, marginTop: spacing.xs },
  field: { marginBottom: spacing.md },
  label: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.ink, marginBottom: 6 },
  input: {
    backgroundColor: palette.sage500,
    borderRadius: radii.pill,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: palette.white,
  },
  bioInput: { minHeight: 56, textAlignVertical: "top", borderRadius: radii.lg },
  switchRow: { marginTop: spacing.sm },
  switchLabel: { fontFamily: fonts.bodyMedium, fontSize: 14, color: palette.ink },
  switchControlRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.xs },
  switchState: { fontFamily: fonts.bodyBold, fontSize: 14, color: palette.ink },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: palette.danger, marginTop: spacing.md, textAlign: "center" },
});
