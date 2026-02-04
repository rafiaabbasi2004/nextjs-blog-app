export interface FormData {
  title: string;
  content: string;
}

export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  authorEmail: string | null;
  createdAt: Date;
  author?: User | null;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  text: string;
  authorEmail: string | null;
  postId: string | null;
  createdAt: Date;
  author?: User | null;
}