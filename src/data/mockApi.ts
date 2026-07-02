/**
 * Mock backend.
 *
 * Stands in for three real services this app would use in production:
 *
 *   - Firebase Auth      → login/register/OTP/session functions below
 *   - Firestore          → users/posts/comments/chat CRUD + "live" listeners
 *   - Cloudinary upload  → uploadImage()
 *
 * Every exported function returns a Promise and is awaited by callers
 * exactly as the real SDKs would be, with an artificial delay so loading
 * states are visible. Swapping this file for real `firebase/auth`,
 * `firebase/firestore`, and a Cloudinary upload widget should not require
 * changing any call site — only this file's internals.
 *
 * Data lives in a module-level mutable store seeded from `./seed`, so
 * writes (new posts, new messages, likes) persist for the lifetime of the
 * app session, same as an in-memory Firestore cache would.
 */
import {
  ApiResult,
  ChatMessage,
  ChatThread,
  Comment,
  CloudinaryAsset,
  NookUser,
  Post,
  Session,
} from "@/types";
import {
  CURRENT_USER_ID,
  chatMessages as seedMessages,
  chatThreads as seedThreads,
  comments as seedComments,
  posts as seedPosts,
  users as seedUsers,
} from "./seed";

// ---------------------------------------------------------------------------
// In-memory store
// ---------------------------------------------------------------------------

const store = {
  users: [...seedUsers] as NookUser[],
  posts: [...seedPosts] as Post[],
  comments: [...seedComments] as Comment[],
  threads: [...seedThreads] as ChatThread[],
  messages: [...seedMessages] as ChatMessage[],
  currentUserId: null as string | null, // null until "login" succeeds
};

const LATENCY = { fast: 250, normal: 500, slow: 900 };
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const uid = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

// The fixed demo OTP. Any 6-digit code is accepted in this mock so the
// happy path is never blocked, but this constant is what's shown when a
// screen wants to display "the code that was emailed."
export const DEMO_OTP = "482913";

// ---------------------------------------------------------------------------
// Auth  (mirrors firebase/auth)
// ---------------------------------------------------------------------------

export async function registerUser(input: {
  username: string;
  email: string;
  password: string;
}): Promise<ApiResult<{ userId: string; email: string }>> {
  await delay(LATENCY.normal);

  if (input.username.trim().length < 3) {
    return { ok: false, error: "Username phải có ít nhất 3 ký tự." };
  }
  if (!/^\S+@\S+\.\S+$/.test(input.email)) {
    return { ok: false, error: "Email không hợp lệ." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." };
  }
  if (store.users.some((u) => u.username === input.username)) {
    return { ok: false, error: "Username đã tồn tại." };
  }

  // Real Firebase Auth would create the account now but leave it unverified
  // until the OTP is confirmed; we mirror that by staging the user only
  // after verifyOtp() succeeds (see pendingRegistration below).
  pendingRegistration = { ...input, userId: uid("u") };
  return { ok: true, data: { userId: pendingRegistration.userId, email: input.email } };
}

let pendingRegistration: { userId: string; username: string; email: string; password: string } | null = null;
let pendingPasswordReset: { email: string } | null = null;

export async function verifyOtp(code: string, purpose: "register" | "reset"): Promise<ApiResult<null>> {
  await delay(LATENCY.fast);

  if (!/^\d{6}$/.test(code)) {
    return { ok: false, error: "Mã xác nhận phải gồm 6 chữ số." };
  }

  if (purpose === "register") {
    if (!pendingRegistration) {
      return { ok: false, error: "Không tìm thấy yêu cầu đăng ký." };
    }
    const newUser: NookUser = {
      id: pendingRegistration.userId,
      username: pendingRegistration.username,
      displayName: pendingRegistration.username,
      bio: "",
      avatar: null,
      verification: "none",
      friendIds: [],
      createdAt: Date.now(),
    };
    store.users.push(newUser);
    store.currentUserId = newUser.id;
    pendingRegistration = null;
  }

  return { ok: true, data: null };
}

export async function resendOtp(): Promise<ApiResult<null>> {
  await delay(LATENCY.fast);
  return { ok: true, data: null };
}

export async function loginUser(username: string, password: string): Promise<ApiResult<Session>> {
  await delay(LATENCY.normal);

  // Demo shortcut: the seeded admin account signs in with any password so
  // reviewers can reach every screen without needing real credentials.
  const user = store.users.find((u) => u.username === username.trim());
  if (!user) {
    return { ok: false, error: "Tài khoản không tồn tại." };
  }
  if (password.length < 4) {
    return { ok: false, error: "Sai mật khẩu." };
  }

  store.currentUserId = user.id;
  return { ok: true, data: { user, token: uid("token") } };
}

export async function requestPasswordReset(email: string): Promise<ApiResult<null>> {
  await delay(LATENCY.normal);
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, error: "Email không hợp lệ." };
  }
  pendingPasswordReset = { email };
  return { ok: true, data: null };
}

export async function resetPassword(_newPassword: string): Promise<ApiResult<null>> {
  await delay(LATENCY.normal);
  if (!pendingPasswordReset) {
    return { ok: false, error: "Không tìm thấy yêu cầu đặt lại mật khẩu." };
  }
  pendingPasswordReset = null;
  return { ok: true, data: null };
}

export async function restoreSession(): Promise<Session | null> {
  await delay(LATENCY.fast);
  // Auto-restore the seeded admin so the app has something to show the
  // first time it launches, mirroring onAuthStateChanged firing with a
  // cached session.
  const user = store.users.find((u) => u.id === CURRENT_USER_ID) ?? null;
  if (!user) return null;
  store.currentUserId = user.id;
  return { user, token: uid("token") };
}

export async function signOut(): Promise<void> {
  await delay(LATENCY.fast);
  store.currentUserId = null;
}

// ---------------------------------------------------------------------------
// Cloudinary  (mirrors an unsigned upload preset request)
// ---------------------------------------------------------------------------

export async function uploadImage(localUri: string): Promise<ApiResult<CloudinaryAsset>> {
  await delay(LATENCY.slow);
  // A real integration POSTs `localUri`'s file bytes to
  // https://api.cloudinary.com/v1_1/<cloud>/image/upload and reads back
  // secure_url/public_id. Here we just echo the local URI straight through
  // as secureUrl so a freshly picked photo renders immediately.
  return {
    ok: true,
    data: {
      publicId: uid("nook/upload"),
      secureUrl: localUri,
      width: 1080,
      height: 1080,
      placeholderColor: "#8FAE6C",
    },
  };
}

// ---------------------------------------------------------------------------
// Firestore: users
// ---------------------------------------------------------------------------

export async function getCurrentUser(): Promise<NookUser | null> {
  await delay(LATENCY.fast);
  return store.users.find((u) => u.id === store.currentUserId) ?? null;
}

export async function getUserById(id: string): Promise<NookUser | null> {
  await delay(LATENCY.fast);
  return store.users.find((u) => u.id === id) ?? null;
}

export async function getFriends(userId: string): Promise<NookUser[]> {
  await delay(LATENCY.fast);
  const user = store.users.find((u) => u.id === userId);
  if (!user) return [];
  return store.users.filter((u) => user.friendIds.includes(u.id));
}

export async function searchUsers(query: string): Promise<NookUser[]> {
  await delay(LATENCY.fast);
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return store.users.filter(
    (u) => u.username.toLowerCase().includes(q) || u.displayName.toLowerCase().includes(q)
  );
}

export async function updateProfile(
  userId: string,
  patch: Partial<Pick<NookUser, "displayName" | "username" | "bio" | "avatar" | "verification">>
): Promise<ApiResult<NookUser>> {
  await delay(LATENCY.normal);
  const idx = store.users.findIndex((u) => u.id === userId);
  if (idx === -1) return { ok: false, error: "Không tìm thấy người dùng." };

  if (patch.username && patch.username !== store.users[idx].username) {
    const taken = store.users.some((u, i) => i !== idx && u.username === patch.username);
    if (taken) return { ok: false, error: "Username đã được sử dụng." };
  }

  store.users[idx] = { ...store.users[idx], ...patch };
  return { ok: true, data: store.users[idx] };
}

export async function addFriend(userId: string, targetId: string): Promise<ApiResult<null>> {
  await delay(LATENCY.normal);
  const idx = store.users.findIndex((u) => u.id === userId);
  if (idx === -1) return { ok: false, error: "Không tìm thấy người dùng." };
  if (!store.users[idx].friendIds.includes(targetId)) {
    store.users[idx] = { ...store.users[idx], friendIds: [...store.users[idx].friendIds, targetId] };
  }
  return { ok: true, data: null };
}

// ---------------------------------------------------------------------------
// Firestore: posts + feed
// ---------------------------------------------------------------------------

export async function getFeed(forUserId: string): Promise<(Post & { author: NookUser })[]> {
  await delay(LATENCY.normal);
  const user = store.users.find((u) => u.id === forUserId);
  const visibleAuthorIds = new Set([forUserId, ...(user?.friendIds ?? [])]);

  return store.posts
    .filter((p) => visibleAuthorIds.has(p.authorId))
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((p) => ({ ...p, author: store.users.find((u) => u.id === p.authorId)! }))
    .filter((p) => p.author);
}

export async function getUserPosts(userId: string): Promise<Post[]> {
  await delay(LATENCY.fast);
  return store.posts.filter((p) => p.authorId === userId).sort((a, b) => b.createdAt - a.createdAt);
}

export async function createPost(input: {
  authorId: string;
  image: CloudinaryAsset;
  caption?: string;
}): Promise<ApiResult<Post>> {
  await delay(LATENCY.normal);
  const post: Post = {
    id: uid("p"),
    authorId: input.authorId,
    image: input.image,
    caption: input.caption,
    createdAt: Date.now(),
    likeUserIds: [],
    commentCount: 0,
  };
  store.posts.unshift(post);
  return { ok: true, data: post };
}

export async function toggleLike(postId: string, userId: string): Promise<ApiResult<Post>> {
  await delay(LATENCY.fast);
  const idx = store.posts.findIndex((p) => p.id === postId);
  if (idx === -1) return { ok: false, error: "Không tìm thấy bài viết." };

  const post = store.posts[idx];
  const hasLiked = post.likeUserIds.includes(userId);
  const likeUserIds = hasLiked ? post.likeUserIds.filter((id) => id !== userId) : [...post.likeUserIds, userId];
  store.posts[idx] = { ...post, likeUserIds };
  return { ok: true, data: store.posts[idx] };
}

// ---------------------------------------------------------------------------
// Firestore: comments
// ---------------------------------------------------------------------------

export async function getComments(postId: string): Promise<(Comment & { author: NookUser })[]> {
  await delay(LATENCY.fast);
  return store.comments
    .filter((c) => c.postId === postId)
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((c) => ({ ...c, author: store.users.find((u) => u.id === c.authorId)! }))
    .filter((c) => c.author);
}

export async function addComment(input: {
  postId: string;
  authorId: string;
  text: string;
  parentCommentId?: string | null;
}): Promise<ApiResult<Comment>> {
  await delay(LATENCY.fast);
  if (!input.text.trim()) {
    return { ok: false, error: "Bình luận không được để trống." };
  }
  const comment: Comment = {
    id: uid("c"),
    postId: input.postId,
    authorId: input.authorId,
    parentCommentId: input.parentCommentId ?? null,
    text: input.text.trim(),
    createdAt: Date.now(),
    likeCount: 0,
  };
  store.comments.push(comment);

  const postIdx = store.posts.findIndex((p) => p.id === input.postId);
  if (postIdx !== -1) {
    store.posts[postIdx] = { ...store.posts[postIdx], commentCount: store.posts[postIdx].commentCount + 1 };
  }
  return { ok: true, data: comment };
}

// ---------------------------------------------------------------------------
// Firestore: chat
// ---------------------------------------------------------------------------

export async function getThreads(userId: string): Promise<(ChatThread & { peer: NookUser | null })[]> {
  await delay(LATENCY.normal);
  return store.threads
    .filter((t) => t.participantIds.includes(userId))
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map((t) => {
      const peerId = t.participantIds.find((id) => id !== userId);
      return { ...t, peer: store.users.find((u) => u.id === peerId) ?? null };
    });
}

export async function getMessages(threadId: string): Promise<ChatMessage[]> {
  await delay(LATENCY.fast);
  return store.messages.filter((m) => m.threadId === threadId).sort((a, b) => a.createdAt - b.createdAt);
}

export async function sendMessage(input: {
  threadId: string;
  senderId: string;
  text?: string;
  image?: CloudinaryAsset;
}): Promise<ApiResult<ChatMessage>> {
  await delay(LATENCY.fast);
  const message: ChatMessage = {
    id: uid("m"),
    threadId: input.threadId,
    senderId: input.senderId,
    text: input.text,
    image: input.image,
    createdAt: Date.now(),
    status: "sent",
  };
  store.messages.push(message);

  const threadIdx = store.threads.findIndex((t) => t.id === input.threadId);
  if (threadIdx !== -1) {
    store.threads[threadIdx] = { ...store.threads[threadIdx], lastMessage: message, updatedAt: message.createdAt };
  }
  return { ok: true, data: message };
}
