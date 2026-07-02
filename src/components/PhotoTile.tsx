import React from "react";
import { Image } from "expo-image";
import { Pressable, StyleSheet, View, ViewStyle } from "react-native";
import { CloudinaryAsset } from "@/types";
import { palette, radii } from "@/constants/theme";

interface PhotoTileProps {
  image: CloudinaryAsset | null;
  size?: number;
  onPress?: () => void;
  style?: ViewStyle;
  /** Renders the small pill "tab" notches on each edge, as seen on Home/Feed/Profile large tiles. */
  scalloped?: boolean;
}

/**
 * The rounded-square photo frame used on Home (hero tile), the Feed grids,
 * and Profile's post grid. The large hero version in the mockups has four
 * small pill-shaped tab cutouts (one per edge) — a decorative nod to a
 * corkboard/photo-corner motif — reproduced here with absolutely
 * positioned pill shapes at 25/50/75% along each edge.
 */
export function PhotoTile({ image, size = 160, onPress, style, scalloped = false }: PhotoTileProps) {
  const bg = image?.placeholderColor ?? palette.sage400;
  const tileRadius = size > 220 ? radii.lg : radii.md;

  const content = (
    <View style={[styles.tile, { width: size, height: size, borderRadius: tileRadius, backgroundColor: bg }, style]}>
      {image?.secureUrl ? (
        <Image source={{ uri: image.secureUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
      ) : null}
      {scalloped && <ScallopOverlay size={size} />}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.9 }}>
        {content}
      </Pressable>
    );
  }
  return content;
}

function ScallopOverlay({ size }: { size: number }) {
  const tabSize = size * 0.22;
  const tabColor = "rgba(0,0,0,0.05)";
  const positions: ViewStyle[] = [
    { top: -tabSize * 0.25, left: size * 0.15 }, // top
    { bottom: -tabSize * 0.25, left: size * 0.15 }, // bottom
    { left: -tabSize * 0.25, top: size * 0.15 }, // left
    { right: -tabSize * 0.25, top: size * 0.15 }, // right
  ];
  return (
    <>
      {positions.map((pos, i) => (
        <View
          key={i}
          pointerEvents="none"
          style={[
            {
              position: "absolute",
              width: tabSize * 1.5,
              height: tabSize * 0.7,
              borderRadius: 999,
              backgroundColor: tabColor,
            },
            pos,
          ]}
        />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  tile: {
    overflow: "hidden",
  },
});
