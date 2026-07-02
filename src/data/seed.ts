/**
 * Seed data for the mock backend.
 *
 * Names and threads mirror the reference screens (Thazh, Sếp Tổng, Đức Nam,
 * Hoang Thanh) so the app demos with content that matches the mockups
 * rather than generic Lorem Ipsum users. Avatars and post images use
 * solid-color CloudinaryAsset placeholders — same shape a real Cloudinary
 * upload would return, just pointing at a generated color swatch instead
 * of hitting the network, since this container has no internet egress.
 */
import { ChatMessage, ChatThread, Comment, NookUser, Post } from "@/types";

// A palette of placeholder tile colors pulled straight from the sage/moss
// family so mock photo tiles look at home next to the real UI chrome.
const swatches = [
  "#8FAE6C",
  "#7C9A5B",
  "#A3BE82",
  "#6B8F4E",
  "#9BB577",
  "#5F7F45",
];

function asset(seedId: string, i = 0): { publicId: string; secureUrl: string; width: number; height: number; placeholderColor: string } {
  const color = swatches[i % swatches.length];
  return {
    publicId: `nook/${seedId}`,
    // Placeholder generator URL — same field a real Cloudinary secure_url
    // would populate; swap for an actual Cloudinary domain in production.
    secureUrl: `https://placehold.co/800x800/${color.replace("#", "")}/${color.replace("#", "")}`,
    width: 800,
    height: 800,
    placeholderColor: color,
  };
}

const now = Date.now();
const hours = (n: number) => n * 60 * 60 * 1000;
const days = (n: number) => n * 24 * 60 * 60 * 1000;

export const CURRENT_USER_ID = "u_hoangthanh";

export const users: NookUser[] = [
  {
    id: "u_hoangthanh",
    username: "hoangthanh",
    displayName: "Hoang Thanh",
    bio: 'Xin chào! Tôi là quản trị viên. Nếu có bất kì câu hỏi nào, vui lòng liên hệ qua: thazh@duck.com',
    avatar: asset("avatar_hoangthanh", 0),
    verification: "admin",
    friendIds: ["u_thazh", "u_sieptong", "u_ducnam"],
    createdAt: now - days(240),
  },
  {
    id: "u_thazh",
    username: "thazh",
    displayName: "Thazh",
    bio: "building things",
    avatar: asset("avatar_thazh", 1),
    verification: "none",
    friendIds: ["u_hoangthanh", "u_ducnam"],
    createdAt: now - days(300),
  },
  {
    id: "u_sieptong",
    username: "septong",
    displayName: "Sếp Tổng",
    bio: "Làm việc chăm chỉ, chơi hết mình",
    avatar: asset("avatar_septong", 2),
    verification: "verified",
    friendIds: ["u_hoangthanh"],
    createdAt: now - days(180),
  },
  {
    id: "u_ducnam",
    username: "namduc",
    displayName: "Đức Nam",
    bio: "Tôi là Đức Nam, hãy cùng tôi khám phá cuộc sống nhé!",
    avatar: asset("avatar_ducnam", 3),
    verification: "none",
    friendIds: ["u_hoangthanh", "u_thazh"],
    createdAt: now - days(150),
  },
];

export const posts: Post[] = [
  {
    id: "p1",
    authorId: "u_hoangthanh",
    image: asset("post_hoangthanh_1", 0),
    caption: "Chuẩn bị cho bản cập nhật phiên bản Nook Widget trên Android!!",
    createdAt: now - hours(2),
    likeUserIds: ["u_thazh", "u_ducnam"],
    commentCount: 2,
  },
  {
    id: "p2",
    authorId: "u_ducnam",
    image: asset("post_ducnam_1", 3),
    caption: "Chiều tà đẹp quá",
    createdAt: now - hours(6),
    likeUserIds: ["u_hoangthanh"],
    commentCount: 4,
  },
  {
    id: "p3",
    authorId: "u_sieptong",
    image: asset("post_septong_1", 2),
    caption: "Deadline dí sml",
    createdAt: now - hours(20),
    likeUserIds: ["u_thazh", "u_hoangthanh", "u_ducnam"],
    commentCount: 1,
  },
  {
    id: "p4",
    authorId: "u_thazh",
    image: asset("post_thazh_1", 1),
    caption: "Cuối tuần chill",
    createdAt: now - days(1),
    likeUserIds: ["u_hoangthanh"],
    commentCount: 0,
  },
  {
    id: "p5",
    authorId: "u_hoangthanh",
    image: asset("post_hoangthanh_2", 4),
    caption: "",
    createdAt: now - days(2),
    likeUserIds: [],
    commentCount: 0,
  },
  {
    id: "p6",
    authorId: "u_ducnam",
    image: asset("post_ducnam_2", 5),
    caption: "",
    createdAt: now - days(3),
    likeUserIds: ["u_thazh"],
    commentCount: 0,
  },
];

export const comments: Comment[] = [
  {
    id: "c1",
    postId: "p1",
    authorId: "u_hoangthanh",
    parentCommentId: null,
    text: "Cảnh đẹp quá 😍",
    createdAt: now - hours(1) - 60000 * 8,
    likeCount: 2,
  },
  {
    id: "c2",
    postId: "p1",
    authorId: "u_ducnam",
    parentCommentId: null,
    text: "Ở đâu thế? Sao mà đẹp quá vậy 🥰",
    createdAt: now - hours(1) - 60000 * 20,
    likeCount: 4,
  },
];

const threadId = "t_thazh_hoangthanh";

export const chatMessages: ChatMessage[] = [
  {
    id: "m1",
    threadId,
    senderId: "u_thazh",
    text: "Nhìn vui thế, nào đi rủ tui nhé!",
    createdAt: now - days(2) - hours(3),
    status: "read",
  },
  {
    id: "m2",
    threadId,
    senderId: "u_thazh",
    text: "Hihi:)",
    createdAt: now - days(2) - hours(3) + 30000,
    status: "read",
  },
  {
    id: "m3",
    threadId,
    senderId: "u_hoangthanh",
    text: "Okii",
    createdAt: now - days(2) - hours(2),
    status: "read",
  },
  {
    id: "m4",
    threadId,
    senderId: "u_thazh",
    text: "Ngày mai đi chơi chứ?",
    createdAt: now - hours(9) - 24 * 0,
    status: "delivered",
  },
];

export const chatThreads: ChatThread[] = [
  {
    id: threadId,
    participantIds: ["u_thazh", "u_hoangthanh"],
    lastMessage: chatMessages[chatMessages.length - 1],
    updatedAt: chatMessages[chatMessages.length - 1].createdAt,
  },
  {
    id: "t_septong_hoangthanh",
    participantIds: ["u_sieptong", "u_hoangthanh"],
    lastMessage: {
      id: "m5",
      threadId: "t_septong_hoangthanh",
      senderId: "u_sieptong",
      text: "Chơi ở đâu vui thế, làm xong việc chưa?",
      createdAt: now - hours(5),
      status: "delivered",
    },
    updatedAt: now - hours(5),
  },
  {
    id: "t_ducnam_hoangthanh",
    participantIds: ["u_ducnam", "u_hoangthanh"],
    lastMessage: {
      id: "m6",
      threadId: "t_ducnam_hoangthanh",
      senderId: "u_ducnam",
      text: "Đẹp nha trời!!",
      createdAt: now - hours(11),
      status: "delivered",
    },
    updatedAt: now - hours(11),
  },
  {
    id: "t_hoangthanh_hoangthanh_new",
    participantIds: ["u_hoangthanh"],
    lastMessage: null,
    updatedAt: now - days(4),
  },
];
