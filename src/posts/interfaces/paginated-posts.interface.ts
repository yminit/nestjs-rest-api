import type { Post } from "./post.interface.js";

export interface PostSummary extends Pick<
  Post,
  "id" | "title" | "isSeed" | "createdAt" | "updatedAt"
> {
  preview: string;
}

export interface PaginatedPosts {
  items: PostSummary[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
