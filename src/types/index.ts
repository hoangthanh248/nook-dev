/**
 * Domain types.
 *
 * Shaped the way they'd actually arrive from the real services this app
 * will eventually use: Firestore documents (string ids, Timestamp-ish
 * millis, snake-free camelCase) and Cloudinary upload results (secure_url,
 * public_id). Keeping the mock data honest to these shapes means swapping
 * `src/data/mockApi.ts` for real `firebase/firestore` + `cloudinary` calls
 * later shouldn't require touching any screen or component.
 */

export interface CloudinaryAsset {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  /** Approximate dominant color, used as a placeholder background while the image loads. */
  placeholderColor: string;
}

export type VerificationTier = "none" | "verified" | "admin";

export interface NookUser {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: CloudinaryAsset | null;
  verification: VerificationTier;
  friendIds: string[];
  createdAt: number; // epoch millis, mirrors a Firestore Timestamp.toMillis()
}

export interface Post {
  id: string;
  authorId: string;
  image: CloudinaryAsset;
  caption?: string;
  createdAt: number;
  likeUserIds: string[];
  commentCount: number;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  parentCommentId: string | null;
  text: string;
  createdAt: number;
  likeCount: number;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  text?: string;
  image?: CloudinaryAsset;
  createdAt: number;
  status: "sent" | "delivered" | "read";
}

export interface ChatThread {
  id: string;
  participantIds: string[];
  lastMessage: ChatMessage | null;
  updatedAt: number;
}

export interface Session {
  user: NookUser;
  token: string;
}

/** Result shape for a mock async call, mirroring how a real API layer would report failures. */
export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
