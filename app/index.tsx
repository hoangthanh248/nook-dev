import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { palette } from "@/constants/theme";

/**
 * Entry gate. While the mock session restore is in flight, shows a bare
 * spinner on the brand background (briefer than the splash but avoids a
 * flash of the wrong screen); once resolved, sends returning users
 * straight to the feed and everyone else to the Welcome screen.
 */
export default function Index() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: palette.moss800 }}>
        <ActivityIndicator color={palette.white} size="large" />
      </View>
    );
  }

  if (user) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <Redirect href="/(auth)/welcome" />;
}
