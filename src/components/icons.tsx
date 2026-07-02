/**
 * Icon set.
 *
 * Hand-drawn as SVG paths rather than pulling in an icon font, so every
 * icon exactly matches the simple, uniform-stroke line style seen across
 * the reference screens (back arrows, chat bubble, home, people, search,
 * heart, comment, share, plus). All icons accept `size` and `color` so
 * they inherit theme colors instead of being baked-in assets.
 */
import React from "react";
import Svg, { Path, Circle, Line, Polyline } from "react-native-svg";

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function BackArrowIcon({ size = 24, color = "#1C1C1A", strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M5 12L12 19M5 12L12 5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ArrowRightIcon({ size = 20, color = "#FFFFFF", strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 20, color = "#2F4B26", strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9L12 15L18 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronUpIcon({ size = 20, color = "#2F4B26", strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M18 15L12 9L6 15" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function HomeIcon({ size = 22, color = "#FFFFFF", strokeWidth = 2.2, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 11L12 4L21 11V19A1 1 0 0 1 20 20H15V14H9V20H4A1 1 0 0 1 3 19V11Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={filled ? color : "none"}
        fillOpacity={filled ? 0.18 : 0}
      />
    </Svg>
  );
}

export function ChatIcon({ size = 22, color = "#FFFFFF", strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 11.5C21 16.19 16.97 20 12 20C10.79 20 9.64 19.77 8.6 19.35L4 20L5.24 16.5C4.46 15.09 4 13.36 4 11.5C4 6.81 8.03 3 12 3C16.97 3 21 6.81 21 11.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function PeopleIcon({ size = 20, color = "#FFFFFF", strokeWidth = 2.1 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="8.5" cy="8" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M2.5 19C2.5 15.5 5 13.5 8.5 13.5C12 13.5 14.5 15.5 14.5 19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M14.5 8.5C15.8807 8.5 17 7.38071 17 6C17 4.61929 15.8807 3.5 14.5 3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M15.5 13.6C18.1 14 19.9 15.7 20 19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function PersonIcon({ size = 20, color = "#FFFFFF", strokeWidth = 2.1 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="3.5" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M4.5 20C4.5 16 7.8 13.5 12 13.5C16.2 13.5 19.5 16 19.5 20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function SearchIcon({ size = 20, color = "#FFFFFF", strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="6.5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="20" y1="20" x2="15.8" y2="15.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function MoreIcon({ size = 20, color = "#FFFFFF" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="5" cy="12" r="1.6" fill={color} />
      <Circle cx="12" cy="12" r="1.6" fill={color} />
      <Circle cx="19" cy="12" r="1.6" fill={color} />
    </Svg>
  );
}

export function HeartIcon({ size = 20, color = "#1C1C1A", strokeWidth = 2, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 20.5C12 20.5 3.5 15.4 3.5 9.4C3.5 6.5 5.8 4.5 8.4 4.5C10 4.5 11.3 5.3 12 6.5C12.7 5.3 14 4.5 15.6 4.5C18.2 4.5 20.5 6.5 20.5 9.4C20.5 15.4 12 20.5 12 20.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={filled ? color : "none"}
      />
    </Svg>
  );
}

export function CommentIcon({ size = 20, color = "#1C1C1A", strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 11.5C21 16.19 16.97 20 12 20C10.79 20 9.64 19.77 8.6 19.35L4 20L5.24 16.5C4.46 15.09 4 13.36 4 11.5C4 6.81 8.03 3 12 3C16.97 3 21 6.81 21 11.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ShareIcon({ size = 20, color = "#1C1C1A", strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3V15" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Polyline points="8,7 12,3 16,7" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M5 12V19A1 1 0 0 0 6 20H18A1 1 0 0 0 19 19V12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function PlusIcon({ size = 20, color = "#FFFFFF", strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function SendIcon({ size = 22, color = "#FFFFFF", strokeWidth = 2.1 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 11L21 4L14 21L11 13L3 11Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  );
}

export function ImageIcon({ size = 20, color = "#1C1C1A", strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 5H20A1 1 0 0 1 21 6V18A1 1 0 0 1 20 19H4A1 1 0 0 1 3 18V6A1 1 0 0 1 4 5Z" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="9" cy="10" r="1.6" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M3 16L8.5 11.5L12 14.5L16 10.5L21 15.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CheckBadgeIcon({ size = 18, color = "#2F4B26" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2L14.4 3.8L17.3 3.4L18.2 6.2L20.8 7.7L20 10.5L21.3 13L19.2 15L19.5 17.9L16.7 18.6L15.1 21.1L12.3 20L9.8 21.4L7.9 19.1L5 18.7L4.9 15.8L2.7 13.9L4 11.3L2.9 8.6L5.4 6.9L6.1 4L9 4.2L12 2Z"
        fill={color}
      />
      <Path d="M8.5 12.3L11 14.7L15.7 9.5" stroke="#FFFFFF" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CameraShutterIcon({ size = 32, color = "#FFFFFF" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2.4} />
      <Circle cx="12" cy="12" r="3.2" fill={color} />
    </Svg>
  );
}
