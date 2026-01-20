import PostList from "@/app/components/posts/PostList";
import { getAllPosts } from "@/queries/bolg-data";
import Link from "next/link";

const PostByTagPage = async ({ params: { id } }) => {
  const posts = await getAllPosts(id);
  const tags = posts[0].node.tags;
  const foundTag = tags.find((tag) => tag.id === id);
  return (
    <div className="flex flex-col">
      <div className="flex mb-8 pt-4 pl-4 text-2xl">
        <p className="mr-2">
          Total {posts.length} posts found for the tag: {foundTag?.name}{" "}
        </p>
        <span className="mr-2">|</span>
        <Link href={"/blog"} className="underline">
          See All Posts
        </Link>
      </div>
      <PostList posts={posts} />
    </div>
  );
};

export default PostByTagPage;
