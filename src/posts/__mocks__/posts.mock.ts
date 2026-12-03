import type { Post } from "../../generated/prisma/client.js";

export const mockPost: Post = {
  id: "747186ad-5010-4e00-b588-77d616103e61",
  title: "테스트 게시글",
  content: "테스트 게시글 내용입니다.",
  isSeed: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const mockPosts: Post[] = [mockPost];
