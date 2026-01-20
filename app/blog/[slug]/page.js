import PostDetails from "@/app/components/posts/PostDetails";
import { getPost } from "@/queries/bolg-data";

const BlogDetailsPage = async ({ params: { slug } }) => {
  const post = await getPost(slug);
  return <PostDetails post={post} />;
};

export default BlogDetailsPage;
