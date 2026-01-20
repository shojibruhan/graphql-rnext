import { getAllPosts } from "@/queries/bolg-data";
import LatestPost from "./LatestPost";
import PostCard from "./PostCard";

const PostList = async () => {
  const posts = await getAllPosts();
  console.log(posts[0].node);
  const latestPost = posts[0].node;
  const restPosts = posts.slice(1);

  return (
    <>
      <div className="px-8 py-8 bg-gray-100">
        <LatestPost post={latestPost} />
      </div>
      {restPosts.length > 0 && (
        <div className="px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {restPosts.map((post) => (
              <PostCard key={post?.node?.slug} post={post?.node} />
            ))}
          </div>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 bg-black text-white">
            Show more . . .
          </button>
        </div>
      )}
    </>
  );
};

export default PostList;
