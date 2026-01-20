import { getAllPosts } from "@/queries/bolg-data";
import PostList from "../components/posts/PostList";

const page = async () => {
  const posts = await getAllPosts();
  return <PostList posts={posts} />;
};

export default page;
